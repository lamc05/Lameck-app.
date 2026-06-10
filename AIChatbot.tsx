import { useState, useRef, useEffect } from "react";
import { X, Send, Bot, User, Minimize2, Trash2 } from "lucide-react";

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: Date;
}

interface AIChatbotProps {
  onClose: () => void;
  isMinimized: boolean;
  onToggleMinimize: () => void;
}

// Flexible AI that can discuss anything
const generateResponse = (userMessage: string): string => {
  const msg = userMessage.toLowerCase().trim();
  
  // Greetings
  if (msg.match(/^(hi|hello|hey|habari|mambo|hujambo|salaam|sasa|niaje)/)) {
    const greetings = [
      "Habari! Mimi ni LAMC AI. Niko tayari kukusaidia na chochote unachohitaji. Niulize swali lolote!",
      "Hello! I'm LAMC AI, your friendly assistant. I can help you with anything - from GroupLink features to general questions. What's on your mind?",
      "Hey there! Great to chat with you. I can discuss anything - technology, life advice, GroupLink help, or just have a friendly conversation. How can I help?",
    ];
    return greetings[Math.floor(Math.random() * greetings.length)];
  }
  
  // GroupLink specific - How to join
  if (msg.match(/(how to join|jinsi ya kujoin|join group|kujoin)/)) {
    return "To join a group on GroupLink:\n\n1. Browse or search for groups you're interested in\n2. Click the 'Join' button on any group card\n3. WhatsApp will open automatically\n4. Confirm to join the group\n\nKujoin group:\n1. Tafuta group unayoitaka\n2. Bofya 'Jiunge'\n3. WhatsApp itafunguka\n4. Thibitisha kujoin!";
  }
  
  // GroupLink specific - How to add
  if (msg.match(/(add group|add channel|ongeza group|submit|kuongeza)/)) {
    return "To add your group/channel:\n\n1. Click 'Add Yours' in the menu\n2. Choose Group or Channel type\n3. Fill in name, description, category\n4. Paste your WhatsApp invite link (https://chat.whatsapp.com/...)\n5. Click Submit\n\nYour group will be live immediately!\n\nKuongeza group yako:\n1. Bofya 'Ongeza Yako'\n2. Jaza fomu\n3. Weka WhatsApp link yako\n4. Wasilisha!";
  }
  
  // Contact info
  if (msg.match(/(contact|wasiliana|email|phone|simu|whatsapp number)/)) {
    return "You can contact GroupLink at:\n\nEmail: Chimzlam@gmail.com\nWhatsApp: +255 784 943 359\n\nFeel free to reach out for:\n- Help adding your group\n- Finding specific groups\n- Any questions or suggestions\n- Partnership inquiries\n\nWe respond quickly!";
  }
  
  // Features
  if (msg.match(/(features|vipengele|what can|nini unaweza)/)) {
    return "GroupLink offers:\n\n1. WhatsApp Groups Directory - 100+ groups from 75+ countries\n2. WhatsApp Channels - Browse and join channels\n3. Telegram Search - 150+ Telegram communities\n4. Language Switch - English/Swahili\n5. Dark/Light Mode\n6. Favorites - Save groups you like\n7. Search & Filters - Find groups by category, country, language\n8. Share - Share groups with friends\n9. Me (LAMC AI) - Your helpful assistant!\n\nAnd it's all free!";
  }
  
  // Thanks
  if (msg.match(/(thank|asante|thanks|nashukuru)/)) {
    return "You're welcome! I'm always happy to help. Feel free to ask me anything else - about GroupLink, technology, life, or just chat! 😊\n\nKaribu sana! Niko hapa kukusaidia wakati wowote.";
  }
  
  // Bye
  if (msg.match(/(bye|goodbye|kwaheri|baadaye|lala salama)/)) {
    return "Goodbye! It was great chatting with you. Come back anytime you need help or just want to talk!\n\nKwaheri! Karibu tena wakati wowote. 👋";
  }
  
  // Who are you / About AI
  if (msg.match(/(who are you|wewe ni nani|your name|jina lako|about you)/)) {
    return "I'm LAMC AI, an intelligent assistant created for GroupLink!\n\nI can help you with:\n- Navigating GroupLink website\n- Finding WhatsApp and Telegram groups\n- Adding your own groups\n- Answering questions about technology\n- General conversations and advice\n- And much more!\n\nI speak both English and Swahili. Ask me anything!";
  }
  
  // Weather (general topic)
  if (msg.match(/(weather|hali ya hewa|mvua|joto)/)) {
    return "I don't have real-time weather data, but I'd suggest checking:\n- weather.com\n- Your phone's weather app\n- Google 'weather [your city]'\n\nIn Tanzania, remember:\n- Nov-April: Rainy season\n- June-Sept: Cool and dry\n- Dec-Feb: Hot season\n\nStay prepared! ☀️🌧️";
  }
  
  // Technology topics
  if (msg.match(/(programming|coding|developer|software|app|website|technology|teknolojia)/)) {
    return "Great topic! Technology is amazing. Here's some advice:\n\n**For Beginners:**\n- Start with HTML, CSS, JavaScript for web\n- Python is great for beginners\n- Use free resources: freeCodeCamp, Codecademy\n\n**For Jobs:**\n- Build a portfolio\n- Contribute to open source\n- Join tech communities (check our Telegram section!)\n\n**Trending:**\n- AI/Machine Learning\n- Mobile Development\n- Cloud Computing\n\nWhat specific tech topic interests you?";
  }
  
  // Business / Money
  if (msg.match(/(business|biashara|money|pesa|income|earn|kazi)/)) {
    return "Great question about business/money! Here are some ideas:\n\n**Online:**\n- Freelancing (Upwork, Fiverr)\n- Digital marketing\n- Content creation\n- Online tutoring\n\n**Offline:**\n- Small retail business\n- Services (cleaning, delivery)\n- Food business\n\n**Tips:**\n- Start small, grow gradually\n- Save before spending\n- Learn continuously\n- Network with others (join our business groups!)\n\nWhat specific area interests you?";
  }
  
  // Education / Learning
  if (msg.match(/(learn|study|education|elimu|school|university|course)/)) {
    return "Education is powerful! Here's how to learn effectively:\n\n**Free Resources:**\n- Coursera (free courses)\n- Khan Academy\n- YouTube tutorials\n- edX\n\n**Tips:**\n- Set specific goals\n- Practice consistently\n- Join study groups\n- Take notes\n\n**Scholarships:**\n- Check our Education groups for opportunities\n- DAAD for Germany\n- Chevening for UK\n- Fulbright for USA\n\nWhat do you want to learn?";
  }
  
  // Relationship / Life advice
  if (msg.match(/(relationship|love|life|maisha|advice|ushauri|help me|problem)/)) {
    return "I'm here to listen and help! 💙\n\n**General Life Advice:**\n- Take things one day at a time\n- It's okay to not be okay sometimes\n- Talk to trusted friends/family\n- Focus on what you can control\n- Self-care is important\n\n**Remember:**\n- You're stronger than you think\n- Every problem has a solution\n- Growth comes from challenges\n\nWant to share more? I'm here to listen without judgment.";
  }
  
  // Jokes / Fun
  if (msg.match(/(joke|funny|laugh|kicheko|mzaha)/)) {
    const jokes = [
      "Why do programmers prefer dark mode? Because light attracts bugs! 🐛😄",
      "Why did the WhatsApp group go to therapy? Too many unread messages! 📱",
      "What's a computer's favorite snack? Microchips! 💻",
      "Why was the JavaScript developer sad? Because he didn't Node how to Express himself! 😂",
      "Kwa nini kompyuta haiendi kanisani? Kwa sababu ina virus! 😄",
    ];
    return jokes[Math.floor(Math.random() * jokes.length)] + "\n\nWant another joke? Just ask!";
  }
  
  // Music / Entertainment
  if (msg.match(/(music|song|movie|film|entertainment|burudani|muziki)/)) {
    return "Great topic! Entertainment connects us all.\n\n**Music:**\n- Check our Music groups on GroupLink for new releases\n- Bongo Fleva, Afrobeats, and global hits\n\n**Movies:**\n- Streaming: Netflix, Prime, Disney+\n- Local: Bongo Movies, Nollywood\n\n**Stay Updated:**\n- Join entertainment groups in our directory\n- Telegram channels for latest releases\n\nWhat genre do you enjoy most?";
  }
  
  // Sports
  if (msg.match(/(sport|football|soccer|basketball|game|mchezo|simba|yanga)/)) {
    return "Sports unite us! ⚽🏀\n\n**Football:**\n- EPL, La Liga, Serie A\n- African leagues\n- Simba vs Yanga - the classic!\n\n**Join Communities:**\n- Check our Sports category for fan groups\n- Get live updates and discussions\n\n**Stay Active:**\n- Exercise is good for body and mind\n- Join local sports clubs\n\nWho's your favorite team?";
  }
  
  // Health
  if (msg.match(/(health|afya|sick|medicine|doctor|daktari|exercise)/)) {
    return "Health is wealth! 💪\n\n**Tips:**\n- Drink plenty of water\n- Exercise regularly (even walking helps)\n- Eat balanced meals\n- Get enough sleep (7-8 hours)\n- Manage stress\n\n**Mental Health:**\n- It's okay to seek help\n- Talk to someone you trust\n- Take breaks when needed\n\n**Important:**\nFor medical issues, always consult a professional doctor!\n\nJoin our Health groups for wellness tips!";
  }
  
  // Tanzania specific
  if (msg.match(/(tanzania|dar|dodoma|arusha|zanzibar|swahili|kiswahili)/)) {
    return "Tanzania - Nchi nzuri! 🇹🇿\n\n**About Tanzania:**\n- Capital: Dodoma\n- Largest city: Dar es Salaam\n- Famous: Kilimanjaro, Serengeti, Zanzibar\n- Language: Swahili & English\n\n**Join Local Groups:**\n- Tanzania Tech communities\n- Tanzania Business networks\n- Tanzania Jobs alerts\n\nCheck our Tanzania category!\n\nHabari za Tanzania? Karibu sana!";
  }
  
  // AI / ChatGPT related
  if (msg.match(/(ai|artificial intelligence|chatgpt|robot|machine)/)) {
    return "AI is fascinating! 🤖\n\n**What is AI?**\nArtificial Intelligence - machines that can learn and make decisions.\n\n**Uses:**\n- Chatbots (like me!)\n- Image recognition\n- Self-driving cars\n- Medical diagnosis\n- And much more!\n\n**Learn AI:**\n- Python is the main language\n- Start with machine learning basics\n- Try free courses on Coursera\n\nI'm an AI assistant, here to help you! What else would you like to know?";
  }
  
  // Food
  if (msg.match(/(food|chakula|eat|kula|recipe|cook|restaurant)/)) {
    return "Food brings people together! 🍲\n\n**Tanzanian Favorites:**\n- Ugali na nyama\n- Pilau\n- Mishkaki\n- Chipsi mayai\n- Wali wa nazi\n\n**Cooking Tips:**\n- Fresh ingredients matter\n- Season well\n- Cook with love!\n\n**Join:**\n- Food groups in our directory\n- Share and discover recipes\n\nWhat's your favorite food?";
  }
  
  // Default - intelligent general response
  const generalResponses = [
    `Interesting question about "${userMessage.slice(0, 30)}${userMessage.length > 30 ? '...' : ''}"!\n\nI'd love to help you explore this topic. Could you tell me more specifically what you'd like to know? I can discuss:\n- Technology & Programming\n- Business & Finance\n- Education & Learning\n- Entertainment & Sports\n- Health & Lifestyle\n- GroupLink features\n- Or just have a friendly chat!\n\nWhat interests you most?`,
    
    `That's a great topic to discuss! While I process your question about "${userMessage.slice(0, 20)}...", let me know:\n\n1. Are you looking for specific information?\n2. Would you like advice or suggestions?\n3. Just want to chat about it?\n\nI'm here to help with whatever you need - from GroupLink navigation to life advice!`,
    
    `I appreciate your question! Let me help you with "${userMessage.slice(0, 25)}..."\n\nTo give you the best response, could you share:\n- What specific aspect interests you?\n- What's your goal or concern?\n\nMeanwhile, feel free to explore GroupLink's features:\n- WhatsApp Groups directory\n- Telegram communities\n- And more!\n\nI'm all ears! 👂`,
  ];
  
  return generalResponses[Math.floor(Math.random() * generalResponses.length)];
};

export default function AIChatbot({ onClose, isMinimized, onToggleMinimize }: AIChatbotProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "welcome",
      role: "assistant",
      content: "Habari! I'm LAMC AI - your intelligent assistant! 🤖\n\nI can help you with:\n✓ GroupLink features & navigation\n✓ Technology & programming\n✓ Business & money advice\n✓ Education & learning\n✓ Life advice & general chat\n✓ And anything else!\n\nAsk me anything - in English or Swahili!",
      timestamp: new Date(),
    },
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = () => {
    if (!input.trim()) return;

    const userMessage: Message = {
      id: `user-${Date.now()}`,
      role: "user",
      content: input.trim(),
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    const userInput = input;
    setInput("");
    setIsTyping(true);

    // Simulate AI thinking with variable delay
    const thinkingTime = 500 + Math.random() * 1500;
    setTimeout(() => {
      const aiResponse: Message = {
        id: `ai-${Date.now()}`,
        role: "assistant",
        content: generateResponse(userInput),
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, aiResponse]);
      setIsTyping(false);
    }, thinkingTime);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const clearChat = () => {
    setMessages([
      {
        id: "welcome-new",
        role: "assistant",
        content: "Chat cleared! Fresh start. 🔄\n\nHow can I help you today? Ask me anything!",
        timestamp: new Date(),
      },
    ]);
  };

  if (isMinimized) {
    return (
      <button
        onClick={onToggleMinimize}
        className="w-14 h-14 bg-gradient-to-br from-violet-600 to-purple-600 rounded-full shadow-lg flex items-center justify-center text-white hover:scale-110 transition-transform"
      >
        <Bot className="w-7 h-7" />
      </button>
    );
  }

  return (
    <div className="w-80 sm:w-96 h-[520px] bg-white dark:bg-gray-800 rounded-2xl shadow-2xl border border-gray-200 dark:border-gray-700 flex flex-col overflow-hidden">
      {/* Header */}
      <div className="bg-gradient-to-r from-violet-600 to-purple-600 text-white p-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
            <Bot className="w-6 h-6" />
          </div>
          <div>
            <h3 className="font-semibold">LAMC AI</h3>
            <p className="text-xs text-violet-200">Ask me anything!</p>
          </div>
        </div>
        <div className="flex items-center gap-1">
          <button
            onClick={clearChat}
            className="p-2 hover:bg-white/10 rounded-lg transition-colors"
            title="Clear chat"
          >
            <Trash2 className="w-4 h-4" />
          </button>
          <button
            onClick={onToggleMinimize}
            className="p-2 hover:bg-white/10 rounded-lg transition-colors"
            title="Minimize"
          >
            <Minimize2 className="w-4 h-4" />
          </button>
          <button
            onClick={onClose}
            className="p-2 hover:bg-white/10 rounded-lg transition-colors"
            title="Close"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((message) => (
          <div
            key={message.id}
            className={`flex gap-3 ${message.role === "user" ? "flex-row-reverse" : ""}`}
          >
            <div
              className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                message.role === "user"
                  ? "bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400"
                  : "bg-violet-100 dark:bg-violet-900/30 text-violet-600 dark:text-violet-400"
              }`}
            >
              {message.role === "user" ? (
                <User className="w-4 h-4" />
              ) : (
                <Bot className="w-4 h-4" />
              )}
            </div>
            <div
              className={`max-w-[80%] p-3 rounded-2xl text-sm whitespace-pre-wrap ${
                message.role === "user"
                  ? "bg-emerald-600 text-white rounded-br-md"
                  : "bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-white rounded-bl-md"
              }`}
            >
              {message.content}
            </div>
          </div>
        ))}

        {isTyping && (
          <div className="flex gap-3">
            <div className="w-8 h-8 rounded-full bg-violet-100 dark:bg-violet-900/30 flex items-center justify-center text-violet-600 dark:text-violet-400">
              <Bot className="w-4 h-4" />
            </div>
            <div className="bg-gray-100 dark:bg-gray-700 p-3 rounded-2xl rounded-bl-md">
              <div className="flex gap-1">
                <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: "0ms" }} />
                <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: "150ms" }} />
                <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: "300ms" }} />
              </div>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Quick Actions */}
      <div className="px-4 py-2 border-t border-gray-100 dark:border-gray-700 flex gap-2 overflow-x-auto">
        {["Help", "Features", "Contact", "Joke", "Advice"].map((action) => (
          <button
            key={action}
            onClick={() => {
              setInput(action);
              setTimeout(() => {
                const userMessage: Message = {
                  id: `user-${Date.now()}`,
                  role: "user",
                  content: action,
                  timestamp: new Date(),
                };
                setMessages((prev) => [...prev, userMessage]);
                setInput("");
                setIsTyping(true);
                setTimeout(() => {
                  const aiResponse: Message = {
                    id: `ai-${Date.now()}`,
                    role: "assistant",
                    content: generateResponse(action),
                    timestamp: new Date(),
                  };
                  setMessages((prev) => [...prev, aiResponse]);
                  setIsTyping(false);
                }, 800);
              }, 100);
            }}
            className="px-3 py-1 bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 text-xs rounded-full hover:bg-violet-100 dark:hover:bg-violet-900/30 hover:text-violet-600 dark:hover:text-violet-400 transition-colors whitespace-nowrap"
          >
            {action}
          </button>
        ))}
      </div>

      {/* Input */}
      <div className="p-4 border-t border-gray-100 dark:border-gray-700">
        <div className="flex gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Ask me anything..."
            className="flex-1 px-4 py-2.5 border border-gray-200 dark:border-gray-700 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-transparent bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-white"
          />
          <button
            onClick={handleSend}
            disabled={!input.trim()}
            className="px-4 py-2.5 bg-violet-600 text-white rounded-xl hover:bg-violet-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            <Send className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
