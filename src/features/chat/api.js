// Axios instance for making API requests
import { axiosInstance } from '../../api/axios';

// Initial chat data for UI preview
let mockChatHistory = [
  { id: '1', role: 'ai', text: 'Hello! I am a fast AI assistant powered by Mistral. How can I help you today?', timestamp: Date.now() - 100000 },
];

export const fetchChatHistory = async () => {
  // Simulate a network delay when fetching chat history
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve([...mockChatHistory]);
    }, 500);
  });
};

export const sendMessage = async ({ text }) => {
  const userMessage = { id: Date.now().toString() + '-user', role: 'user', text, timestamp: Date.now() };
  mockChatHistory = [...mockChatHistory, userMessage];

  try {
    const response = await axiosInstance.post('/chat', { text });

    const aiResponse = response.data;
    if (!aiResponse.timestamp) {
      aiResponse.timestamp = Date.now();
    }

    mockChatHistory = [...mockChatHistory, aiResponse];
    return aiResponse;
  } catch (error) {
    console.error("Error communicating with backend:", error);
    throw error;
  }
};
