/**
 * LLM client factory - creates the appropriate client based on provider.
 * This is the entry point for hot-swapping LLM providers.
 * 
 * @module llm/index
 */

import type { LLMProvider } from '../types';
import type { LLMClient, GeminiConfig, OllamaConfig, OpenRouterConfig, LiteLLMConfig } from './types';
import { GeminiClient } from './gemini';
import { OllamaClient } from './ollama';
import { OpenRouterClient } from './openrouter';
import { LiteLLMClient } from './litellm';
import { LLMError } from './types';

/**
 * Create an LLM client based on the provider configuration.
 * 
 * @param provider - The LLM provider to use
 * @param config - Provider-specific configuration
 * @returns An LLM client instance
 * @throws LLMError if the provider is not supported
 */
export function createLLMClient(
  provider: LLMProvider,
  config: GeminiConfig | OllamaConfig | OpenRouterConfig | LiteLLMConfig
): LLMClient {
  switch (provider) {
    case 'gemini': {
      if (!('apiKey' in config) || !config.apiKey) {
        throw new LLMError('Gemini provider requires an API key', undefined, false);
      }
      return new GeminiClient(config as GeminiConfig);
    }
    case 'ollama': {
      return new OllamaClient(config as OllamaConfig);
    }
    case 'openrouter': {
      if (!('apiKey' in config) || !config.apiKey) {
        throw new LLMError('OpenRouter provider requires an API key', undefined, false);
      }
      return new OpenRouterClient(config as OpenRouterConfig);
    }
    case 'litellm': {
      if (!('apiKey' in config) || !config.apiKey) {
        throw new LLMError('LiteLLM provider requires an API key', undefined, false);
      }
      return new LiteLLMClient(config as LiteLLMConfig);
    }
    default: {
      // TypeScript exhaustiveness check
      const _exhaustiveCheck: never = provider;
      throw new LLMError(
        `Unknown LLM provider: ${String(_exhaustiveCheck)}. Supported providers: gemini, ollama, openrouter, litellm`,
        undefined,
        false
      );
    }
  }
}

/**
 * Get default model for a provider.
 */
export function getDefaultModel(provider: LLMProvider): string {
  switch (provider) {
    case 'gemini':
      return 'gemini-3.7-flash';
    case 'ollama':
      return 'minimax-m2.7:cloud';
    case 'openrouter':
      return 'google/gemini-3.7-flash';
    case 'litellm':
      return 'openrouter/google/gemini-3.7-flash';
    default:
      return 'gemini-3.7-flash';
  }
}

/**
 * Build configuration for a provider from action inputs.
 */
export function buildLLMConfig(
  provider: LLMProvider,
  apiKey: string | undefined,
  model: string | undefined,
  ollamaUrl: string
): GeminiConfig | OllamaConfig | OpenRouterConfig | LiteLLMConfig {
  switch (provider) {
    case 'gemini': {
      return {
        apiKey: apiKey ?? '', // Validation happens in parseInputs
        model: model ?? getDefaultModel(provider),
      };
    }
    case 'ollama': {
      const normalizedOllamaUrl = ollamaUrl.replace(/\/+$/, '').toLowerCase();
      if (!apiKey && normalizedOllamaUrl === 'https://ollama.com') {
        throw new LLMError(
          'Ollama Cloud requires an API key. Get your key from https://ollama.com/settings/keys',
          undefined,
          false
        );
      }
      return {
        baseUrl: ollamaUrl,
        model: model ?? getDefaultModel(provider),
        ...(apiKey ? { apiKey } : {}),
      };
    }
    case 'openrouter': {
      if (!apiKey) {
        throw new LLMError(
          'OpenRouter requires an API key. Get your key from https://openrouter.ai/keys',
          undefined,
          false
        );
      }
      return {
        apiKey,
        model: model ?? getDefaultModel(provider),
      };
    }
    case 'litellm': {
      if (!apiKey) {
        throw new LLMError(
          'LiteLLM requires an API key. Set the master key or a virtual key from your LiteLLM proxy.',
          undefined,
          false
        );
      }
      return {
        apiKey,
        model: model ?? getDefaultModel(provider),
      };
    }
    default:
      // This should never happen due to TypeScript narrowing
      throw new LLMError(`Unknown provider: ${provider}`, undefined, false);
  }
}
