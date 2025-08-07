import React from 'react';
import { useTranslation } from 'react-i18next';
import { ChatWindow } from '../components/chat-window';
import styles from './chat.component.scss';

const ChatPage: React.FC = () => {
  const { t } = useTranslation();

  const handleSendMessage = async (message: string): Promise<string> => {
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // This is a mock response - in a real implementation, you would call your AI service here
    return `I received your message: "${message}"`;
  };

  return (
    <div className={styles.chatPage}>
      <h1 className={styles.pageTitle}>{t('aiReportingAssistant', 'AI Reporting Assistant')}</h1>
      <div className={styles.chatContainer}>
        <ChatWindow 
          onSendMessage={handleSendMessage}
          title={t('reportingAssistant', 'Reporting Assistant')}
          placeholder={t('typeYourQuestion', 'Type your question about reports...')}
        />
      </div>
    </div>
  );
};

export default ChatPage;
