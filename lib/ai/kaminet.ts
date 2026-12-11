import { createOpenAICompatible } from "@ai-sdk/openai-compatible";

export const KAMINET_MODEL_KEY = "model-kaminet-minimax-m31";
// Model ID returned by the user's successful GET /models request.
export const KAMINET_MODEL_ID = "minimax-m3-1-flash";
export const KAMINET_BASE_URL = "https://ai.kaminet.xyz/kaminet/v1";

export const isKaminetConfigured = () =>
  Boolean(process.env.KAMINET_API_KEY?.trim());

export const isKaminetModel = (model?: string) =>
  model === KAMINET_MODEL_KEY || model === KAMINET_MODEL_ID;

const kaminetProvider = createOpenAICompatible({
  name: "kaminet",
  baseURL: KAMINET_BASE_URL,
  apiKey: process.env.KAMINET_API_KEY,
  includeUsage: true,
});

/** OpenAI-compatible Kaminet model; provider options are intentionally omitted. */
export const kaminet = (modelId: string) => kaminetProvider(modelId);
