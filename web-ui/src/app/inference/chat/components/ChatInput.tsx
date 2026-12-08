"use client";

import React, { useCallback, useState, useEffect, useMemo } from 'react';
import 'lucide-react'
import { estimateMessageCost, formatCost, estimateTokens } from '../../../../shared/utils/tokenEstimation';
import { ChatInputView2 } from './ChatInputView2'
import { ChatInputView } from './ChatInputView'

interface ChatInputProps {
  inputMessage: string;
  setInputMessage: (message: string) => void;
  isProcessing: boolean;
  isStreaming?: boolean;
  onSendMessage: () => void;
  onStopGeneration?: () => void;
  // Optional pricing info for cost estimation
  inputPrice?: number;
  outputPrice?: number;
}

export function ChatInput({
  inputMessage,
  setInputMessage,
  isProcessing,
  isStreaming = false,
  onSendMessage,
  onStopGeneration,
  inputPrice,
  outputPrice,
}: ChatInputProps) {
  // Force client-side rendering to prevent hydration issues
  const [isClient, setIsClient] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    setIsClient(true);
    // Check if mobile for placeholder text
    const checkMobile = () => setIsMobile(window.innerWidth < 640);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // Estimate cost based on current input
  const estimatedCost = useMemo(() => {
    if (!inputMessage.trim() || (inputPrice === undefined && outputPrice === undefined)) {
      return null;
    }
    return estimateMessageCost(inputMessage, inputPrice, outputPrice);
  }, [inputMessage, inputPrice, outputPrice]);

  const tokenCount = useMemo(() => {
    return estimateTokens(inputMessage);
  }, [inputMessage]);

  // Memoize the textarea change handler with debouncing for resize
  const handleTextareaChange = useCallback((e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const value = e.target.value;
    setInputMessage(value);

    // Debounce the resize operation using requestAnimationFrame
    requestAnimationFrame(() => {
      const textarea = e.target as HTMLTextAreaElement;
      textarea.style.height = 'auto';
      textarea.style.height = Math.min(textarea.scrollHeight, 120) + 'px';
    });
  }, [setInputMessage]);

  const handleKeyDown = useCallback((e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      if (inputMessage.trim() && !isProcessing) {
        onSendMessage();
      }
    }
  }, [inputMessage, isProcessing, onSendMessage]);

  const handleButtonClick = useCallback(() => {
    if (isStreaming && onStopGeneration) {
      onStopGeneration();
    } else if (inputMessage.trim() && !isProcessing) {
      onSendMessage();
    }
  }, [isStreaming, onStopGeneration, inputMessage, isProcessing, onSendMessage]);

  // Show loading state until client-side hydration
  if (!isClient) {
    return <ChatInputView2 />
  }

  const content: (string) | undefined = (estimatedCost !== null && inputMessage.trim().length > 0 && !isProcessing) ? (formatCost(estimatedCost)) : undefined
  return <ChatInputView estimatedCost={estimatedCost} inputMessage={inputMessage} isProcessing={isProcessing} tokenCount={tokenCount} handleTextareaChange={handleTextareaChange} handleKeyDown={handleKeyDown} isMobile={isMobile} isStreaming={isStreaming} handleButtonClick={handleButtonClick} content={content} />
}
