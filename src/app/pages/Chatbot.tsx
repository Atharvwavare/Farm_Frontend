import { useState, useRef, useEffect } from 'react';
import { Send, Bot, User, Trash2 } from 'lucide-react';
import { Button } from '../components/Button';
import { Card } from '../components/Card';

interface Message {
  id: number;
  text: string;
  sender: 'user' | 'bot';
  timestamp: Date;
}

interface ChatSession {
  id: number;
  title: string;
  preview: string;
  timestamp: Date;
}

export function Chatbot() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      text: "Hello! I'm your FarmaSuit AI assistant. I can help you with crop recommendations, fertilizer advice, pest control, soil management, and more. What would you like to know?",
      sender: 'bot',
      timestamp: new Date()
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const [chatSessions] = useState<ChatSession[]>([
    {
      id: 1,
      title: 'Wheat cultivation advice',
      preview: 'Best practices for wheat farming...',
      timestamp: new Date(Date.now() - 86400000)
    },
    {
      id: 2,
      title: 'Soil pH management',
      preview: 'How to adjust soil pH for crops...',
      timestamp: new Date(Date.now() - 172800000)
    },
    {
      id: 3,
      title: 'Pest control methods',
      preview: 'Organic pest control solutions...',
      timestamp: new Date(Date.now() - 259200000)
    }
  ]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const getBotResponse = (userMessage: string): string => {
    const lowerMessage = userMessage.toLowerCase();

    if (lowerMessage.includes('wheat') || lowerMessage.includes('crop')) {
      return "For wheat cultivation, ensure well-drained loamy soil with pH 6.0-7.5. Plant during October-November (Rabi season). The ideal temperature is 10-25°C. Apply NPK fertilizer at 120:60:40 kg/ha. Ensure proper irrigation at critical stages like crown root initiation, tillering, and grain filling.";
    } else if (lowerMessage.includes('fertilizer') || lowerMessage.includes('npk')) {
      return "The NPK ratio depends on your crop and soil test. Generally: Nitrogen (N) promotes leaf growth, Phosphorus (P) aids root development and flowering, and Potassium (K) improves disease resistance. I recommend getting a soil test first. Would you like specific recommendations for a particular crop?";
    } else if (lowerMessage.includes('soil') || lowerMessage.includes('ph')) {
      return "Soil pH is crucial for nutrient availability. Most crops prefer 6.0-7.0 pH. To lower pH (make acidic), add sulfur or organic matter. To raise pH (make alkaline), add lime. Always test your soil before amendments. Would you like to know about a specific crop's soil requirements?";
    } else if (lowerMessage.includes('pest') || lowerMessage.includes('disease')) {
      return "For integrated pest management: 1) Use resistant crop varieties, 2) Practice crop rotation, 3) Maintain field hygiene, 4) Use biological controls like neem oil or beneficial insects, 5) Apply chemical pesticides only as last resort. What specific pest are you dealing with?";
    } else if (lowerMessage.includes('rain') || lowerMessage.includes('water') || lowerMessage.includes('irrigation')) {
      return "Water management is key to good yields. Most crops need consistent moisture during flowering and grain filling. Use drip irrigation for water efficiency. During monsoon, ensure proper drainage to prevent waterlogging. Would you like irrigation schedules for a specific crop?";
    } else if (lowerMessage.includes('thank') || lowerMessage.includes('thanks')) {
      return "You're welcome! I'm here to help anytime. Feel free to ask more questions about farming, crops, or agriculture. Happy farming! 🌱";
    } else {
      return "That's an interesting question! I can provide detailed information about crop selection, soil management, fertilizer recommendations, pest control, irrigation, and general farming practices. Could you please be more specific about what you'd like to know?";
    }
  };

  const handleSend = async () => {
    if (!inputValue.trim()) return;

    const userMessage: Message = {
      id: messages.length + 1,
      text: inputValue,
      sender: 'user',
      timestamp: new Date()
    };

    setMessages([...messages, userMessage]);
    setInputValue('');
    setIsTyping(true);

    await new Promise(resolve => setTimeout(resolve, 1500));

    const botResponse: Message = {
      id: messages.length + 2,
      text: getBotResponse(inputValue),
      sender: 'bot',
      timestamp: new Date()
    };

    setMessages(prev => [...prev, botResponse]);
    setIsTyping(false);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleClearChat = () => {
    if (window.confirm('Are you sure you want to clear this chat?')) {
      setMessages([
        {
          id: 1,
          text: "Hello! I'm your FarmaSuit AI assistant. How can I help you today?",
          sender: 'bot',
          timestamp: new Date()
        }
      ]);
    }
  };

  return (
    <div className="h-[calc(100vh-4rem)] bg-gray-50">
      <div className="max-w-7xl mx-auto h-full flex">
        <div className="hidden md:block w-64 bg-white border-r border-gray-200 p-4">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-gray-900">Chat History</h3>
            <Button variant="ghost" size="sm" onClick={handleClearChat}>
              <Trash2 size={16} />
            </Button>
          </div>
          <div className="space-y-2">
            {chatSessions.map((session) => (
              <div
                key={session.id}
                className="p-3 rounded-lg hover:bg-gray-50 cursor-pointer transition-colors"
              >
                <p className="text-sm font-medium text-gray-900 truncate">
                  {session.title}
                </p>
                <p className="text-xs text-gray-600 truncate mt-1">
                  {session.preview}
                </p>
                <p className="text-xs text-gray-400 mt-1">
                  {session.timestamp.toLocaleDateString()}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="flex-1 flex flex-col">
          <div className="bg-white border-b border-gray-200 px-6 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="bg-green-100 p-2 rounded-lg">
                  <Bot className="text-green-600" size={24} />
                </div>
                <div>
                  <h2 className="text-lg font-semibold text-gray-900">FarmaSuit AI Assistant</h2>
                  <p className="text-sm text-green-600">Online</p>
                </div>
              </div>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div className={`flex items-start space-x-2 max-w-2xl ${message.sender === 'user' ? 'flex-row-reverse space-x-reverse' : ''}`}>
                  <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${
                    message.sender === 'bot' ? 'bg-green-100' : 'bg-blue-100'
                  }`}>
                    {message.sender === 'bot' ? (
                      <Bot className="text-green-600" size={18} />
                    ) : (
                      <User className="text-blue-600" size={18} />
                    )}
                  </div>
                  <div>
                    <div className={`rounded-2xl px-4 py-3 ${
                      message.sender === 'bot'
                        ? 'bg-white shadow-sm border border-gray-200'
                        : 'bg-green-600 text-white'
                    }`}>
                      <p className={`text-sm ${message.sender === 'bot' ? 'text-gray-900' : 'text-white'}`}>
                        {message.text}
                      </p>
                    </div>
                    <p className={`text-xs text-gray-500 mt-1 ${message.sender === 'user' ? 'text-right' : ''}`}>
                      {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </p>
                  </div>
                </div>
              </div>
            ))}

            {isTyping && (
              <div className="flex justify-start">
                <div className="flex items-start space-x-2 max-w-2xl">
                  <div className="flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center bg-green-100">
                    <Bot className="text-green-600" size={18} />
                  </div>
                  <div className="bg-white shadow-sm border border-gray-200 rounded-2xl px-4 py-3">
                    <div className="flex space-x-2">
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          <div className="bg-white border-t border-gray-200 p-4">
            <div className="max-w-4xl mx-auto flex items-end space-x-3">
              <textarea
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Ask me anything about agriculture..."
                rows={1}
                className="flex-1 px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500 resize-none"
              />
              <Button onClick={handleSend} disabled={!inputValue.trim()} className="px-4">
                <Send size={20} />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
