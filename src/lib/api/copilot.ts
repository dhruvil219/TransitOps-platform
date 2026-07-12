import { apiPost } from './client';

export interface CopilotResponse {
  reply: string;
}

export const sendCopilotMessage = (message: string) =>
  apiPost<CopilotResponse>('/api/copilot/chat', { message });
