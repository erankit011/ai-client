import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { fetchChatHistory, sendMessage } from './api';

export const useChat = () => {
  const queryClient = useQueryClient();

  // Fetch initial chat history
  const query = useQuery({
    queryKey: ['chatHistory'],
    queryFn: fetchChatHistory,
  });

  // Handle sending new messages with optimistic updates
  const mutation = useMutation({
    mutationFn: sendMessage,
    onMutate: async (newMessage) => {
      // Cancel outgoing refetches so they don't overwrite our optimistic update
      await queryClient.cancelQueries({ queryKey: ['chatHistory'] });
      
      // Snapshot the previous state to rollback on error
      const previousChat = queryClient.getQueryData(['chatHistory']);
      
      const optimisticMessage = {
        id: Date.now().toString() + '-optimistic',
        role: 'user',
        text: newMessage.text,
        timestamp: Date.now(),
      };

      // Optimistically update the UI before the API responds
      queryClient.setQueryData(['chatHistory'], (old) => {
        if (!old) return [optimisticMessage];
        return [...old, optimisticMessage];
      });

      return { previousChat };
    },
    onError: (err, newMessage, context) => {
      if (context?.previousChat) {
        queryClient.setQueryData(['chatHistory'], context.previousChat);
      }
    },
    onSuccess: (data) => {
      queryClient.setQueryData(['chatHistory'], (old) => {
        if (!old) return [data];
        return [...old, data];
      });
    },
  });

  return {
    chatHistory: query.data || [],
    isLoading: query.isLoading,
    isTyping: mutation.isPending,
    sendMessage: mutation.mutate,
  };
};
