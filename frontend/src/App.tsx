import { useChatStore } from './store/useChatStore';
import { Login } from './components/Login';
import { Sidebar } from './components/Sidebar';
import { ChatWindow } from './components/ChatWindow';
import { useWebSocket } from './hooks/useWebSocket';
import { getChatId } from './utils/chatUtils';
import { ChatBotService } from './utils/ChatBotService';

function App() {
  const { currentUser, setCurrentUser, activeChat, addMessage } = useChatStore();
  const { sendMessage } = useWebSocket();

  // Load user from session if available (optional, skipping for now)

  const handleSendMessage = async (content: string) => {
    if (activeChat && currentUser) {
      if (activeChat === 'AI_BOT') {
        const chatId = getChatId(currentUser.nickName, 'AI_BOT');
        // Add user message
        addMessage(chatId, {
          sender: currentUser.nickName,
          recipientId: 'AI_BOT',
          content,
          chatId,
          username: currentUser.fullName,
          timestamp: new Date().toISOString()
        });

        // Get Bot Response
        const response = await ChatBotService.sendMessage(content);

        // Add Bot message
        addMessage(chatId, {
          sender: 'AI_BOT',
          recipientId: currentUser.nickName,
          content: response,
          chatId,
          username: 'AI Assistant',
          timestamp: new Date().toISOString()
        });
        return;
      }

      sendMessage(activeChat, content);

      const chatId = getChatId(currentUser.nickName, activeChat);

      // Manually add to UI because backend only notifies RECIPIENT, not sender (usually).
      addMessage(chatId, {
        sender: currentUser.nickName,
        recipientId: activeChat,
        content,
        chatId: chatId,
        username: currentUser.fullName,
        timestamp: new Date().toISOString()
      });
    }
  };

  return (
    <div className="bg-slate-950 min-h-screen text-slate-200 font-sans selection:bg-purple-500 selection:text-white">
      {!currentUser ? (
        <Login onLogin={setCurrentUser} />
      ) : (
        <div className="flex h-screen overflow-hidden bg-slate-950">
          <Sidebar />
          <ChatWindow onSendMessage={handleSendMessage} />
        </div>
      )}
    </div>
  );
}

export default App;
