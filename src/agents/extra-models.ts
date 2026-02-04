import type { ModelApi, ModelDefinitionConfig } from "../config/types.models.js";

export type ExtraModelDefinition = ModelDefinitionConfig & {
  provider: string;
  baseUrl: string;
  api: ModelApi;
};

const XAI_BASE_URL = "https://api.x.ai/v1";

// Supplements for models that land after bundled catalogs are published.
export const EXTRA_MODEL_DEFINITIONS: ExtraModelDefinition[] = [
  {
    provider: "xai",
    id: "grok-4-1-fast-reasoning",
    name: "Grok 4.1 Fast Reasoning",
    api: "openai-completions",
    baseUrl: XAI_BASE_URL,
    reasoning: true,
    input: ["text", "image"],
    cost: {
      input: 0.2,
      output: 0.5,
      cacheRead: 0.05,
      cacheWrite: 0,
    },
    contextWindow: 2_000_000,
    maxTokens: 30_000,
  },
];

export function findExtraModelDefinition(
  provider: string,
  modelId: string,
): ExtraModelDefinition | undefined {
  const normalizedProvider = provider.trim().toLowerCase();
  const normalizedModelId = modelId.trim();
  return EXTRA_MODEL_DEFINITIONS.find(
    (entry) => entry.provider === normalizedProvider && entry.id === normalizedModelId,
  );
}
