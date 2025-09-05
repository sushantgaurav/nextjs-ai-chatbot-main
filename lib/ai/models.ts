export const DEFAULT_CHAT_MODEL: string = 'chat-model';

export interface ChatModel {
  id: string;
  name: string;
  description: string;
}

// Check if Azure OpenAI is configured
const useAzureOpenAI = process.env.AZURE_OPENAI_ENDPOINT && 
                      process.env.AZURE_OPENAI_API_KEY && 
                      process.env.AZURE_OPENAI_DEPLOYMENT_NAME;

export const chatModels: Array<ChatModel> = useAzureOpenAI
  ? [
      {
        id: 'chat-model',
        name: 'Azure OpenAI',
        description: 'Azure OpenAI Service model with advanced capabilities',
      },
      {
        id: 'chat-model-reasoning',
        name: 'Azure OpenAI Reasoning',
        description: 'Azure OpenAI Service with advanced chain-of-thought reasoning',
      },
    ]
  : [
      {
        id: 'chat-model',
        name: 'Grok Vision',
        description: 'Advanced multimodal model with vision and text capabilities',
      },
      {
        id: 'chat-model-reasoning',
        name: 'Grok Reasoning',
        description: 'Uses advanced chain-of-thought reasoning for complex problems',
      },
    ];
