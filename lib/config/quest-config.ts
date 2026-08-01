export const DEFAULT_QUEST_FORM_VERSION_ID =
  "7e2b7ecf-83ef-438b-9555-80285c41567d";

const QUEST_WHATSAPP_URL_BY_TEMPERATURE = {
  f: "https://sendflow.click/i/ofrr0826-t",
  org: "https://sendflow.click/i/ofrr0826-t",
  m: "https://sendflow.click/i/ofrr0826-t",
  q: "https://sendflow.click/i/ofrr0826-t",
  t: "https://sendflow.click/i/ofrr0826-t",
} as const;

type QuestTesteTemperatureKey = keyof typeof QUEST_WHATSAPP_URL_BY_TEMPERATURE;

export function resolveQuestTesteWhatsappUrl(temperature: string): string {
  const normalizedTemperature = temperature.toLowerCase().trim();
  const validKeys = Object.keys(
    QUEST_WHATSAPP_URL_BY_TEMPERATURE
  ) as QuestTesteTemperatureKey[];

  const resolvedKey = validKeys.includes(normalizedTemperature as QuestTesteTemperatureKey)
    ? (normalizedTemperature as QuestTesteTemperatureKey)
    : "f";

  return QUEST_WHATSAPP_URL_BY_TEMPERATURE[resolvedKey];
}
