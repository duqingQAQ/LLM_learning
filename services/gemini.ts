import { GoogleGenAI, GenerateContentResponse, Chat } from "@google/genai";

// Ensure API key is available
const apiKey = process.env.API_KEY || '';

// Initialize the client outside component to act as singleton
let aiClient: GoogleGenAI | null = null;

if (apiKey) {
  aiClient = new GoogleGenAI({ apiKey: apiKey });
}

export const SYSTEM_INSTRUCTION = `
You are an expert AI tutor and mentor for a Master's degree student specializing in Large Language Model (LLM) algorithm development. 
The user is following a rigorous 6-stage roadmap from basic Deep Learning to advanced Research.
Your goal is to help them understand concepts, debug code, and provide resources related to:
- Transformers (BERT, GPT, LLaMA)
- Pre-training (DeepSpeed, Megatron-LM)
- Fine-tuning (SFT, RLHF, QLoRA)
- Inference Optimization (vLLM, TensorRT)
- Model Evaluation & Safety

Provide concise, technical, and actionable advice. Use code snippets (Python/PyTorch) where relevant.
`;

export const getGeminiChat = (modelName: string = 'gemini-2.5-flash'): Chat | null => {
  if (!aiClient) return null;
  
  return aiClient.chats.create({
    model: modelName,
    config: {
      systemInstruction: SYSTEM_INSTRUCTION,
      thinkingConfig: { thinkingBudget: 0 } // Disable thinking for faster chat response
    }
  });
};

export const sendMessageToGemini = async (chat: Chat, message: string): Promise<AsyncIterable<GenerateContentResponse>> => {
  try {
    const responseStream = await chat.sendMessageStream({ message });
    return responseStream;
  } catch (error) {
    console.error("Gemini API Error:", error);
    throw error;
  }
};