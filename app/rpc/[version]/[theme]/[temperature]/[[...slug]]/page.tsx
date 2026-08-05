"use client";

import { Suspense, useCallback, useEffect, useMemo, useState } from "react";
import { useParams, useSearchParams } from "next/navigation";
import { formatRequestErrorMessage } from "@/app/modules/format-request-error-message";
import {
	isMultipleInputType,
	isOpenInputType,
} from "@/app/modules/lead-score/lead-score-input-type";
import {
	buildLeadScoreAnswerItems,
	readQuestTesteUrlContext,
} from "@/app/modules/lead-score/lead-score-transformers";
import {
	calculateTotalScore,
	formatAnswersForTracking,
	resolveFaixaByTotalScore,
} from "@/app/modules/lead-score/lead-score-tracking-helpers";
import type { AnswerValue } from "@/app/modules/lead-score/lead-score.types";
import { useGetLeadScoreQuestions } from "@/app/modules/lead-score/hook/use-get-lead-score-questions";
import { useCreateLeadScoreStart } from "@/app/modules/lead-score/hook/use-create-lead-score-start";
import { DEFAULT_QUEST_FORM_VERSION_ID } from "@/lib/config/quest-config";
import ContainerQuest from "./container";

function RepescagemContent() {
	const params = useParams();
	const searchParams = useSearchParams();
	const [answers, setAnswers] = useState<Record<string, AnswerValue>>({});
	const [currentQuestion, setCurrentQuestion] = useState(0);
	const [submitError, setSubmitError] = useState<string | null>(null);
	const [submitSuccess, setSubmitSuccess] = useState(false);
	const [formVersionId, setFormVersionId] = useState("");
	const [leadRegistrationRequestId, setLeadRegistrationRequestId] =
		useState("");
	const [email, setEmail] = useState("");
	const [phone, setPhone] = useState("");
	const [temperature, setTemperature] = useState("f");
	const [theme, setTheme] = useState("1");

	const mutationCreateLeadScoreStart = useCreateLeadScoreStart();

	useEffect(() => {
		if (typeof window === "undefined") return;

		const routeTemperature = Array.isArray(params.temperature)
			? params.temperature[0]
			: params.temperature;

		const routeTheme = Array.isArray(params.theme)
			? params.theme[0]
			: params.theme;

		const urlParams = new URLSearchParams(window.location.search);

		if (!urlParams.get("temperature") && routeTemperature) {
			urlParams.set("temperature", routeTemperature);
		}

		if (!urlParams.get("theme") && routeTheme) {
			urlParams.set("theme", routeTheme);
		}

		const {
			formVersionId,
			leadRegistrationRequestId,
			temperature,
			theme,
		} = readQuestTesteUrlContext(
			`?${urlParams.toString()}`,
			DEFAULT_QUEST_FORM_VERSION_ID
		);

		if (!leadRegistrationRequestId) {
			setSubmitError("Não foi possível identificar o cadastro desta inscrição.");
			return;
		}

		setFormVersionId(formVersionId);
		setLeadRegistrationRequestId(leadRegistrationRequestId);
		setTemperature(temperature);
		setTheme(theme);
		setEmail(urlParams.get("email") || "");
		setPhone(urlParams.get("phone") || urlParams.get("telefone") || "");
	}, [params.temperature, params.theme, searchParams]);

	const {
		data: questions = [],
		isPending: isQuestionsPending,
		isFetching: isQuestionsFetching,
		error: questionsError,
		refetch: refetchQuestions,
		dataUpdatedAt: questionsDataUpdatedAt,
	} = useGetLeadScoreQuestions(formVersionId);

	const isFetchingQuestions =
		!formVersionId || isQuestionsPending || isQuestionsFetching;

	const isSubmittingAnswers = mutationCreateLeadScoreStart.isPending;

	const fetchError = useMemo(() => {
		if (!questionsError) return null;
		return formatRequestErrorMessage(questionsError);
	}, [questionsError]);

	useEffect(() => {
		if (!questionsDataUpdatedAt) return;

		setAnswers({});
		setCurrentQuestion(0);
		setSubmitError(null);
		setSubmitSuccess(false);
	}, [questionsDataUpdatedAt]);

	const fetchQuestions = useCallback(async () => {
		await refetchQuestions();
	}, [refetchQuestions]);

	const currentQuestionData = questions[currentQuestion];

	const selectedValue = currentQuestionData
		? answers[currentQuestionData.id]
		: "";

	const selectedSingleValue =
		typeof selectedValue === "string" ? selectedValue : "";

	const selectedMultipleValue = Array.isArray(selectedValue)
		? selectedValue
		: [];

	const isCurrentQuestionAnswered = useMemo(() => {
		if (!currentQuestionData) return false;
		if (!currentQuestionData.required) return true;

		if (isMultipleInputType(currentQuestionData.inputType)) {
			return selectedMultipleValue.length > 0;
		}

		return selectedSingleValue.trim().length > 0;
	}, [
		currentQuestionData,
		selectedMultipleValue.length,
		selectedSingleValue,
	]);

	const handleAnswer = (value: string) => {
		if (!currentQuestionData) return;

		setAnswers((previous) => ({
			...previous,
			[currentQuestionData.id]: value,
		}));
	};

	const handleMultipleAnswer = (value: string) => {
		if (!currentQuestionData) return;

		setAnswers((previous) => {
			const previousValue = previous[currentQuestionData.id];
			const selectedItems = Array.isArray(previousValue)
				? previousValue
				: [];

			const nextItems = selectedItems.includes(value)
				? selectedItems.filter((item) => item !== value)
				: [...selectedItems, value];

			return {
				...previous,
				[currentQuestionData.id]: nextItems,
			};
		});
	};

	const handleBack = () => {
		if (currentQuestion > 0) {
			setCurrentQuestion((previous) => previous - 1);
		}
	};

	const submitLeadScore = async () => {
		if (!leadRegistrationRequestId) {
			throw new Error("requestId não encontrado na URL.");
		}

		const totalScore = calculateTotalScore(questions, answers);
		const faixa = resolveFaixaByTotalScore(totalScore);
		const formattedAnswers = formatAnswersForTracking(questions, answers);

		const payload = {
			lead_registration_request_id: leadRegistrationRequestId,
			form_version_id: formVersionId,
			submitted_at: new Date().toISOString(),
			answers: buildLeadScoreAnswerItems(questions, answers),
			raw_payload: {
				source: "frontend",
				step: "quiz-repescagem",
				email,
				phone,
				temperature,
				totalScore,
				faixa,
				answers: formattedAnswers,
			},
		};

		await mutationCreateLeadScoreStart.mutateAsync(payload);
	};

	const handleNext = async () => {
		if (!currentQuestionData || submitSuccess) return;

		if (currentQuestion < questions.length - 1) {
			setCurrentQuestion((previous) => previous + 1);
			return;
		}

		try {
			setSubmitError(null);
			setSubmitSuccess(false);
			await submitLeadScore();
			setSubmitSuccess(true);
		} catch (error) {
			console.error("Erro ao enviar respostas da repescagem:", error);
			setSubmitError(formatRequestErrorMessage(error));
		}
	};

	return (
		<ContainerQuest
			isFetchingQuestions={isFetchingQuestions}
			fetchError={fetchError}
			fetchQuestions={fetchQuestions}
			currentQuestionData={currentQuestionData}
			submitError={submitError}
			submitSuccess={submitSuccess}
			totalQuestions={questions.length}
			selectedSingleValue={selectedSingleValue}
			selectedMultipleValue={selectedMultipleValue}
			handleAnswer={handleAnswer}
			handleMultipleAnswer={handleMultipleAnswer}
			currentQuestion={currentQuestion}
			handleBack={handleBack}
			handleNext={handleNext}
			isCurrentQuestionAnswered={isCurrentQuestionAnswered}
			isSubmittingAnswers={isSubmittingAnswers}
			theme={theme}
		/>
	);
}

export default function RepescagemPage() {
	return (
		<Suspense fallback={null}>
			<RepescagemContent />
		</Suspense>
	);
}