import 'react'
import type React from 'react'
import 'react-markdown'
import type { Message } from '../../../../shared/types/broker';
import { APP_CONSTANTS } from '../../../../shared/constants/app';
import { ChatMessageView } from './ChatMessageView'

interface ChatMessageProps {
  message: Message;
  onVerify?: (chatId: string) => void;
  onAcknowledge?: (chatId: string) => void;
  onDispute?: (chatId: string) => void;
  onWithdrawFee?: (chatId: string) => void;
}

export const ChatMessage: React.FC<ChatMessageProps> = ({
  message,
  onVerify,
  onAcknowledge,
  onDispute,
  onWithdrawFee,
}) => {
  const isVerificationExpired = (timestamp: number): boolean => {
    const now = Date.now();
    const expiryTime = timestamp + (APP_CONSTANTS.UI.VERIFICATION_EXPIRY_MINUTES * 60 * 1000);
    return now > expiryTime;
  };

  const shouldShowVerificationButton = (message: Message): boolean => {
    return (
      message.role === "assistant" &&
      message.chatId !== undefined &&
      !message.isVerified &&
      !message.isVerifying &&
      message.timestamp !== undefined &&
      !isVerificationExpired(message.timestamp)
    );
  };

  const shouldShowAcknowledgeButton = (message: Message): boolean => {
    return (
      message.role === "assistant" &&
      message.chatId !== undefined &&
      message.isVerified === true &&
      !message.isVerifying
    );
  };

  const shouldShowDisputeButton = (message: Message): boolean => {
    return (
      message.role === "assistant" &&
      message.chatId !== undefined &&
      message.isVerified === false &&
      !message.isVerifying
    );
  };

  const getVerificationStatus = (message: Message) => {
    if (message.isVerifying) {
      return { text: "Verifying...", className: "text-yellow-600" };
    }
    if (message.isVerified === true) {
      return { text: "✓ Verified", className: "text-green-600" };
    }
    if (message.isVerified === false) {
      return { text: "✗ Verification Failed", className: "text-red-600" };
    }
    if (message.timestamp && isVerificationExpired(message.timestamp)) {
      return { text: "⏰ Verification Expired", className: "text-gray-500" };
    }
    return null;
  };

  const content2: (string) | undefined = (message.role === "assistant") ? (new Date(message.timestamp || Date.now()).toLocaleTimeString()) : undefined
  const content3: (import('react').JSX.Element | null) | undefined = (message.role === "assistant") ? ((() => {
                const status = getVerificationStatus(message);
                return status ? (
                  <span className={status.className}>{status.text}</span>
                ) : null;
              })()) : undefined
  const condition: (boolean) | undefined = (message.role === "assistant") ? (shouldShowVerificationButton(message)) : undefined
  const onClick2: (() => undefined | void) | undefined = (message.role === "assistant") && (condition) ? (() => onVerify?.(message.chatId!)) : undefined
  const condition2: (boolean) | undefined = (message.role === "assistant") ? (shouldShowAcknowledgeButton(message)) : undefined
  const onClick3: (() => undefined | void) | undefined = (message.role === "assistant") && (condition2) ? (() => onAcknowledge?.(message.chatId!)) : undefined
  const condition3: (boolean) | undefined = (message.role === "assistant") ? (shouldShowDisputeButton(message)) : undefined
  const onClick4: (() => undefined | void) | undefined = (message.role === "assistant") && (condition3) ? (() => onDispute?.(message.chatId!)) : undefined
  const onClick5: (() => undefined | void) | undefined = (message.role === "assistant") && (condition3) ? (() => onWithdrawFee?.(message.chatId!)) : undefined
  return <ChatMessageView message={message} content2={content2} content3={content3} condition={condition} onClick2={onClick2} condition2={condition2} onClick3={onClick3} condition3={condition3} onClick4={onClick4} onClick5={onClick5} />
};