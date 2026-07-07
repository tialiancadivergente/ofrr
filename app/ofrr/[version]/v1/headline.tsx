import type { ReactNode } from "react";

interface IHeadline {
  id: number | string;
  isPicture: boolean;
  isLogo: boolean;
  title: ReactNode;
  text: ReactNode;
}

export const Headline: IHeadline[] = [
  {
    id: "h1",
    isPicture: false,
    isLogo: true,
    title: (
      <p
        className={`text-white lg:text-[34px] text-xl lg:leading-10 leading-7 font-semibold mb-1`}
      >
        Encontre um homem de valor até no Tinder.
      </p>
    ),
    text: (
      <p>
        O lugar influencia, mas seus padrões ocultos definem quem te nota e
        quem você aceita.
      </p>
    ),
  },
  {
    id: "h2",
    isPicture: false,
    isLogo: true,
    title: (
      <p
        className={`text-white lg:text-[34px] text-xl lg:leading-10 leading-7 font-semibold mb-1`}
      >
        Descubra o segredo das mulheres que atraem homens de valor.
      </p>
    ),
    text: (
      <p>
        Elas não são melhores que você,{" "}
        <span className="font-bold">
          mas romperam com os padrões ocultos que só atraem homens ruins.
        </span>
      </p>
    ),
  },
  {
    id: "h3",
    isPicture: false,
    isLogo: true,
    title: (
      <p
        className={`text-[#C0964B] lg:text-[34px] text-xl lg:leading-10 leading-7 font-semibold mb-1`}
      >
        Relacionamentos ruins e vida financeira travada?
      </p>
    ),
    text: (
      <p>
        Elimine os 4 padrões que você repete inconscientemente que te impedem
        de ter o relacionamento que deseja...
        <p className="font-bold">e até de ser mais próspera.</p>
      </p>
    ),
  },
  {
    id: "h4",
    isPicture: false,
    isLogo: true,
    title: (
      <p
        className={`text-[#C0964B] lg:text-[34px] text-xl lg:leading-10 leading-7 font-semibold mb-1`}
      >
        Você merece mais do que migalhas de amor.
      </p>
    ),
    text: (
      <p>
        Elimine os padrões ocultos que te fazem atrair homens ruins{" "}
        <span className="font-bold">
          e construa um amor seguro, companheiro e próspero.
        </span>
      </p>
    ),
  },
  {
    id: "h5",
    isPicture: false,
    isLogo: true,
    title: (
      <p
        className={`text-[#C0964B] lg:text-[34px] text-xl lg:leading-10 leading-7 font-semibold mb-1`}
      >
        O seu último relacionamento acabou mal?
      </p>
    ),
    text: (
      <p>
        Eu sei que não foi a primeira vez. E não será a última se você
        continuar com os padrões ocultos{" "}
        <span className="font-bold">
          que te impedem de encontrar um homem de valor.
        </span>
      </p>
    ),
  },
  {
    id: "h6",
    isPicture: false,
    isLogo: true,
    title: (
      <p
        className={`text-white lg:text-[34px] text-xl lg:leading-10 leading-7 font-semibold mb-1`}
      >
        Se você sempre escolhe o cara errado, isso vai mudar agora!
      </p>
    ),
    text: (
      <p>
        Descubra{" "}
        <span className="font-bold">
          como parar de atrair, aceitar e conviver
        </span>{" "}
        com homens ruins.
      </p>
    ),
  },
];