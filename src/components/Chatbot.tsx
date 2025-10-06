import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { MessageCircle, Send, X } from 'lucide-react';

interface Message {
  id: string;
  text: string;
  isBot: boolean;
  timestamp: Date;
}

const Chatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: "Hi! I'm VidyaX Assistant. How can I help you today?",
      isBot: true,
      timestamp: new Date(),
    },
  ]);
  const [inputValue, setInputValue] = useState('');

  const getBotResponse = (userMessage: string): string => {
    const lowerMsg = userMessage.toLowerCase();

    if (lowerMsg.includes('hello') || lowerMsg.includes('hi') || lowerMsg.includes('hey')) {
      return "Hello! Welcome to VidyaX. I can help you with skill exchange, learning resources, or finding opportunities. What would you like to know?";
    }
    if (lowerMsg.includes('skill exchange') || lowerMsg.includes('exchange')) {
      return "Skill Exchange lets you connect with other users to share knowledge. You can send requests, accept connections, and have video calls via Jitsi to exchange skills!";
    }
    if (lowerMsg.includes('learn') || lowerMsg.includes('learning')) {
      return "VidyaX offers curated learning resources across various domains including programming, design, languages, and more. Check out the Learning section with roadmaps and free resources!";
    }
    if (lowerMsg.includes('startup') || lowerMsg.includes('job') || lowerMsg.includes('hire')) {
      return "Startups can post jobs, view skill exchange user profiles, shortlist candidates, and conduct video interviews. It's a complete hiring solution!";
    }
    if (lowerMsg.includes('video') || lowerMsg.includes('call') || lowerMsg.includes('jitsi')) {
      return "Video calls are powered by Jitsi. Once you connect with another user or schedule an interview, you can start a secure video session directly from the platform.";
    }
    if (lowerMsg.includes('profile') || lowerMsg.includes('resume')) {
      return "You can manage your profile from the Profile page. Add your bio, skills, upload your resume, and keep your information up to date!";
    }
    if (lowerMsg.includes('feedback') || lowerMsg.includes('report')) {
      return "You can submit feedback or report users from their profile page. This helps us maintain a safe and quality community.";
    }
    if (lowerMsg.includes('help') || lowerMsg.includes('support')) {
      return "I'm here to help! You can ask me about skill exchange, learning resources, job opportunities, video calls, profiles, or any other VidyaX features.";
    }

    return "I'm not sure about that. Could you ask about skill exchange, learning resources, job opportunities, or other VidyaX features?";
  };

  const handleSend = () => {
    if (!inputValue.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      text: inputValue,
      isBot: false,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputValue('');

    setTimeout(() => {
      const botResponse: Message = {
        id: (Date.now() + 1).toString(),
        text: getBotResponse(inputValue),
        isBot: true,
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, botResponse]);
    }, 500);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <>
      {/* Chatbot Toggle Button */}
      {!isOpen && (
        <Button
          onClick={() => setIsOpen(true)}
          className="fixed bottom-6 right-6 h-14 w-14 rounded-full shadow-glow bg-gradient-primary hover:opacity-90 z-50"
          size="icon"
        >
          <MessageCircle className="h-6 w-6" />
        </Button>
      )}

      {/* Chatbot Window */}
      {isOpen && (
        <Card className="fixed bottom-6 right-6 w-96 h-[500px] shadow-3d z-50 glass-card flex flex-col">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4 border-b border-glass-border">
            <CardTitle className="text-lg font-bold gradient-text">
              VidyaX Assistant
            </CardTitle>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsOpen(false)}
              className="h-8 w-8"
            >
              <X className="h-4 w-4" />
            </Button>
          </CardHeader>

          <CardContent className="flex-1 flex flex-col p-4 gap-4">
            <ScrollArea className="flex-1 pr-4">
              <div className="space-y-4">
                {messages.map((message) => (
                  <div
                    key={message.id}
                    className={`flex ${message.isBot ? 'justify-start' : 'justify-end'}`}
                  >
                    <div
                      className={`max-w-[80%] rounded-lg px-4 py-2 smooth-transition ${
                        message.isBot
                          ? 'bg-muted text-foreground'
                          : 'bg-gradient-primary text-primary-foreground'
                      }`}
                    >
                      <p className="text-sm">{message.text}</p>
                      <p className="text-xs opacity-70 mt-1">
                        {message.timestamp.toLocaleTimeString([], {
                          hour: '2-digit',
                          minute: '2-digit',
                        })}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </ScrollArea>

            <div className="flex gap-2">
              <Input
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Type your message..."
                className="flex-1"
              />
              <Button
                onClick={handleSend}
                size="icon"
                className="bg-gradient-primary hover:opacity-90"
              >
                <Send className="h-4 w-4" />
              </Button>
            </div>
          </CardContent>
        </Card>
      )}
    </>
  );
};

export default Chatbot;
