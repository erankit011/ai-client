// Axios instance for making API requests
import { axiosInstance } from '../../api/axios';

// Initial chat data for UI preview
let mockChatHistory = [];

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
