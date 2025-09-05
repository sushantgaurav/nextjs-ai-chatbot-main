import {
  customProvider,
  extractReasoningMiddleware,
  wrapLanguageModel,
} from 'ai';
import { gateway } from '@ai-sdk/gateway';
import { azure } from '@ai-sdk/azure';
import {
  artifactModel,
  chatModel,
  reasoningModel,
  titleModel,
} from './models.test';
import { isTestEnvironment } from '../constants';

// Azure OpenAI configuration
const azureEndpoint = process.env.AZURE_OPENAI_ENDPOINT;
const azureApiKey = process.env.AZURE_OPENAI_API_KEY;
const azureDeploymentName = process.env.AZURE_OPENAI_DEPLOYMENT_NAME;

// Check if Azure OpenAI is configured
const useAzureOpenAI = azureEndpoint && azureApiKey && azureDeploymentName;

export const myProvider = isTestEnvironment
  ? customProvider({
      languageModels: {
        'chat-model': chatModel,
        'chat-model-reasoning': reasoningModel,
        'title-model': titleModel,
        'artifact-model': artifactModel,
      },
    })
  : useAzureOpenAI
  ? customProvider({
      languageModels: {
        'chat-model': azure({
          endpoint: azureEndpoint!,
          apiKey: azureApiKey!,
        }).languageModel(azureDeploymentName!),
        'chat-model-reasoning': wrapLanguageModel({
          model: azure({
            endpoint: azureEndpoint!,
            apiKey: azureApiKey!,
          }).languageModel(azureDeploymentName!),
          middleware: extractReasoningMiddleware({ tagName: 'think' }),
        }),
        'title-model': azure({
          endpoint: azureEndpoint!,
          apiKey: azureApiKey!,
        }).languageModel(azureDeploymentName!),
        'artifact-model': azure({
          endpoint: azureEndpoint!,
          apiKey: azureApiKey!,
        }).languageModel(azureDeploymentName!),
      },
    })
  : customProvider({
      languageModels: {
        'chat-model': gateway.languageModel('xai/grok-2-vision-1212'),
        'chat-model-reasoning': wrapLanguageModel({
          model: gateway.languageModel('xai/grok-3-mini-beta'),
          middleware: extractReasoningMiddleware({ tagName: 'think' }),
        }),
        'title-model': gateway.languageModel('xai/grok-2-1212'),
        'artifact-model': gateway.languageModel('xai/grok-2-1212'),
      },
    });
