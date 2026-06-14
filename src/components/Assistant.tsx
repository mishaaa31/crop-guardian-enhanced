import { useState, useRef, useEffect } from "react";
import { Send, Trash2, HelpCircle } from "lucide-react";
import { presetAssistantQuestions, assistantAnswers } from "../data/cropData";

interface Message {
  id: string;
  sender: string;
  text: string;
  time: string;
}

let messageIdCounter = 0;
const generateMessageId = () => `msg-${Date.now()}-${messageIdCounter++}`;

export default function Assistant() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "welcome",
      sender: "assistant",
      text: "Hello! I am your AI Botanical Assistant. I can help you with crop planting schedules, watering needs, pest identification, plant disease treatments, or soil testing methods. Ask me anything or select a topic below!",
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);
  const [inputText, setInputText] = useState<string>("");
  const [isTyping, setIsTyping] = useState<boolean>(false);
  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const handleSend = (text: string) => {
    if (!text.trim()) return;

    // Add User Message
    const userMsg = {
      id: generateMessageId(),
      sender: "user",
      text: text,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
    setMessages((prev) => [...prev, userMsg]);
    setInputText("");
    setIsTyping(true);

    // Simulate Assistant Reply after 1.2 seconds
    setTimeout(() => {
      setIsTyping(false);
      
      const cleanQuery = text.toLowerCase().trim();
      let responseText;
      const answers = assistantAnswers as Record<string, string>;

      // Check if query matches a preset answer
      if (answers[cleanQuery]) {
        responseText = answers[cleanQuery];
      } else {
        // Simple keyword fallback matching
        if (cleanQuery.includes("water") || cleanQuery.includes("irrigation")) {
          responseText = "Crops generally require consistent watering based on soil moisture:\n- Tomatoes & Corn: High water needs (1-1.5 inches/week).\n- Wheat & Grapes: Drought-tolerant, low water targets.\n- Optimal Method: Water early in the morning directly at the root base to avoid leaf blights.";
        } else if (cleanQuery.includes("blight") || cleanQuery.includes("spots")) {
          responseText = "Blight is a common fungal disease. Follow these steps:\n1. Crop Rotation: Rotate crops annually to clear soil pathogens.\n2. Pruning: Clip infected stems immediately and destroy them.\n3. Foliage Care: Avoid overhead watering to prevent spore dispersal.\n4. Fungicides: Apply copper-based or mancozeb treatments preventatively.";
        } else if (cleanQuery.includes("mildew") || cleanQuery.includes("white")) {
          responseText = "Powdery mildew thrives in humid, warm spots. Control it via:\n- Organic Cure: Baking soda spray (1 tbsp baking soda + 1 tsp horticultural oil in 1 gallon water).\n- Sulfur Dust: Use sulfur-based fungicides during humider weather.\n- Airflow: Prune lower leaves to maximize canopy ventilation.";
        } else if (cleanQuery.includes("ph") || cleanQuery.includes("soil")) {
          responseText = "Optimal vegetable pH levels typically sit between 6.0 and 7.0:\n- Tomatoes & Leafy Greens: Target 6.0 to 6.8 pH.\n- Potatoes: Prefer slightly acidic soil (5.0 to 6.0) to prevent potato scab.\n- Adjusting pH: Add agricultural lime to raise pH, or sulfur/organic compost to lower it.";
        } else if (cleanQuery.includes("harvest") || cleanQuery.includes("ripe")) {
          responseText = "Harvest timing guidelines:\n- Sweet Corn: Harvest when silks turn dark brown and kernels release milky sap.\n- Potatoes: Let foliage die back completely before digging, allowing skins to cure.\n- Tomatoes: Pick when firm and fully colored; they can continue ripening indoors.";
        } else {
          responseText = "That is a great gardening question! To give you the best advice, please specify which crop you are planting. In general, ensure your soil is well-draining, rotate crops every season to prevent soil-borne pathogens, and monitor leaves weekly for early signs of spots.";
        }
      }

      const botMsg = {
        id: generateMessageId(),
        sender: "assistant",
        text: responseText,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages((prev) => [...prev, botMsg]);
    }, 1200);
  };

  const handlePresetClick = (question: string) => {
    if (isTyping) return;
    handleSend(question);
  };

  const clearChat = () => {
    setMessages([
      {
        id: "welcome",
        sender: "assistant",
        text: "Chat history cleared. How can I help you with your crop health or soil management today?",
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }
    ]);
  };

  // Helper to parse message text into beautiful visual components
  const renderMessageText = (text: string, sender: string) => {
    if (sender === "user") {
      return <p className="message-line">{text}</p>;
    }

    const lines = text.split("\n");
    return lines.map((line, idx) => {
      // Check list items
      if (line.trim().startsWith("- ") || line.trim().startsWith("* ") || line.trim().match(/^\d+\./)) {
        const cleanLine = line.replace(/^([-*•]|\d+\.)\s*/, "");
        return (
          <div key={idx} className="chat-parsed-list-item">
            <span className="chat-list-bullet">✦</span>
            <span className="chat-list-txt">{cleanLine}</span>
          </div>
        );
      }

      // Check section labels
      if (line.includes(":") && !line.startsWith("http")) {
        const parts = line.split(":");
        const title = parts[0];
        const desc = parts.slice(1).join(":");
        if (title.length < 25 && desc.trim().length > 3) {
          return (
            <div key={idx} className="chat-parsed-section-card">
              <span className="chat-section-label">{title}</span>
              <span className="chat-section-body">{desc}</span>
            </div>
          );
        }
      }

      return <p key={idx} className="message-line">{line}</p>;
    });
  };

  return (
    <div className="assistant-container">
      <div className="assistant-header animate-fade-in">
        <h1>Botanical Chat Assistant</h1>
        <p className="subtitle">Consulting GreenGuardAi botanical database for organic solutions, schedules, and soil care</p>
      </div>

      <div className="assistant-content animate-slide-up">
        {/* Chat window */}
        <div className="chat-window-card">
          <div className="chat-card-header">
            <div className="chat-status">
              <div className="online-indicator"></div>
              <span>GreenGuardAi Botanist</span>
            </div>
            <button className="clear-chat-btn" onClick={clearChat} title="Reset Chat History">
              <Trash2 size={16} />
              <span>Reset Chat</span>
            </button>
          </div>

          <div className="messages-container">
            {messages.map((msg) => (
              <div key={msg.id} className={`message-row ${msg.sender}`}>
                <div className="message-avatar">
                  {msg.sender === "assistant" ? "🌱" : "👤"}
                </div>
                <div className="message-bubble-wrapper">
                  <div className="message-bubble">
                    {renderMessageText(msg.text, msg.sender)}
                  </div>
                  <span className="message-time">{msg.time}</span>
                </div>
              </div>
            ))}

            {isTyping && (
              <div className="message-row assistant">
                <div className="message-avatar">🌱</div>
                <div className="message-bubble-wrapper">
                  <div className="message-bubble typing-bubble">
                    <span className="typing-dot"></span>
                    <span className="typing-dot"></span>
                    <span className="typing-dot"></span>
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Preset Questions Chips inside Chat */}
          <div className="preset-topics">
            <div className="preset-header">
              <HelpCircle size={14} />
              <span>Suggested Advisory Topics</span>
            </div>
            <div className="preset-chips">
              {presetAssistantQuestions.map((q, idx) => (
                <button 
                  key={idx} 
                  className="preset-chip-btn"
                  onClick={() => handlePresetClick(q)}
                  disabled={isTyping}
                >
                  {q}
                </button>
              ))}
            </div>
          </div>

          {/* Form input */}
          <form 
            className="chat-input-form"
            onSubmit={(e) => {
              e.preventDefault();
              handleSend(inputText);
            }}
          >
            <input 
              type="text" 
              placeholder="Ask anything about farming, diseases, or crop care..."
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              disabled={isTyping}
            />
            <button type="submit" className="send-msg-btn" disabled={!inputText.trim() || isTyping}>
              <Send size={18} />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
