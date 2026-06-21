import { openrouter } from "@openrouter/ai-sdk-provider";
import { customProvider, gateway } from "ai";
import type { SharedV3ProviderOptions } from "@ai-sdk/provider";
import { isTestEnvironment } from "../constants";
import { titleModel } from "./models";

type ProviderConfig = {
  gatewayOrder?: string[];
  reasoningEffort?: "none" | "minimal" | "low" | "medium" | "high";
};

type OpenRouterProviderOptions = {
  provider?: {
    order: string[];
  };
  reasoning?: {
    effort: NonNullable<ProviderConfig["reasoningEffort"]>;
  };
};

function shouldUseOpenRouter() {
  return !isTestEnvironment && !process.env.AI_GATEWAY_API_KEY && Boolean(process.env.OPENROUTER_API_KEY);
}

function shouldUseGemini() {
  return (
    !isTestEnvironment &&
    Boolean(process.env.GEMINI_API_KEY || process.env.GOOGLE_GENERATIVE_AI_API_KEY)
  );
}

function normalizeGeminiModelId(modelId: string) {
  return modelId.replace(/^google\//, "");
}

export const myProvider = isTestEnvironment
  ? (() => {
      const { chatModel, titleModel } = require("./models.mock");
      return customProvider({
        languageModels: {
          "chat-model": chatModel,
          "title-model": titleModel,
        },
      });
    })()
  : null;

export function getLanguageModel(modelId: string) {
  if (isTestEnvironment && myProvider) {
    return myProvider.languageModel(modelId);
  }

  if (shouldUseGemini()) {
    try {
      const { google } = require("@ai-sdk/google");
      return google(normalizeGeminiModelId(modelId));
    } catch (_) {
      if (shouldUseOpenRouter()) {
        return openrouter.languageModel(modelId);
      }
      throw _;
    }
  }

  if (shouldUseOpenRouter()) {
    return openrouter.languageModel(modelId);
  }

  return gateway.languageModel(modelId);
}

export function getTitleModel() {
  if (isTestEnvironment && myProvider) {
    return myProvider.languageModel("title-model");
  }

  if (shouldUseGemini()) {
    try {
      const { google } = require("@ai-sdk/google");
      return google(normalizeGeminiModelId(titleModel.id));
    } catch (_) {
      if (shouldUseOpenRouter()) {
        return openrouter.languageModel(titleModel.id);
      }
      throw _;
    }
  }

  if (shouldUseOpenRouter()) {
    return openrouter.languageModel(titleModel.id);
  }

  return gateway.languageModel(titleModel.id);
}

export function getProviderOptions({
  gatewayOrder,
  reasoningEffort,
}: ProviderConfig): SharedV3ProviderOptions {
  if (shouldUseGemini()) {
    return {};
  }

  if (shouldUseOpenRouter()) {
    const openRouterOptions: OpenRouterProviderOptions = {};

    if (gatewayOrder?.length) {
      openRouterOptions.provider = { order: gatewayOrder };
    }

    if (reasoningEffort) {
      openRouterOptions.reasoning = { effort: reasoningEffort };
    }

    return Object.keys(openRouterOptions).length > 0
      ? ({ openrouter: openRouterOptions } as SharedV3ProviderOptions)
      : {};
  }

  const providerOptions: SharedV3ProviderOptions = {};

  if (gatewayOrder) {
    providerOptions.gateway = { order: gatewayOrder };
  }

  if (reasoningEffort) {
    providerOptions.openai = { reasoningEffort };
  }

  return providerOptions;
}
