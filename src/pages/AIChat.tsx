import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Send, Sparkles, User, Bot, Loader2, Zap } from "lucide-react";
import { cn } from "../lib/utils";
import Markdown from "react-markdown";

interface Message {
  id: string;
  role: "user" | "assistant";
  text: string;
}

export default function AIChat({ userData }: { userData: any }) {
  const [messages, setMessages] = useState<Message[]>([
    { id: "1", role: "assistant", text: "Greetings, sync pilot. I am your AI Career Mentor. I've analyzed your neural profile—how can I refine your trajectory today?" }
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isTyping) return;

    const userMsg: Message = { id: Date.now().toString(), role: "user", text: input };
    const currMessages = [...messages, userMsg];
    setMessages(currMessages);
    setInput("");
    setIsTyping(true);

    const assistantMsgId = (Date.now() + 1).toString();
    // Pre-allocate the assistant response container
    setMessages(prev => [...prev, { id: assistantMsgId, role: "assistant", text: "" }]);

    try {
      const response = await fetch("/api/gemini/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ 
          messages: currMessages,
          context: { recommendations: userData?.recommendations }
        })
      });

      if (!response.ok) {
        throw new Error("Neural link failed to respond");
      }

      const reader = response.body?.getReader();
      const decoder = new TextDecoder("utf-8");
      if (!reader) {
        throw new Error("Stream reader not available");
      }

      let partial = "";
      while (true) {
        const { value, done } = await reader.read();
        if (done) break;

        const decoded = decoder.decode(value, { stream: true });
        partial += decoded;

        const lines = partial.split("\n");
        partial = lines.pop() || "";

        for (const line of lines) {
          const trimmed = line.trim();
          if (!trimmed) continue;

          if (trimmed.startsWith("data: ")) {
            const dataStr = trimmed.slice(6);
            if (dataStr === "[DONE]") {
              continue;
            }

            try {
              const parsed = JSON.parse(dataStr);
              if (parsed.text) {
                // progressive typing effect
                setMessages(prev => prev.map(msg => 
                  msg.id === assistantMsgId 
                    ? { ...msg, text: msg.text + parsed.text }
                    : msg
                ));
              } else if (parsed.error) {
                setMessages(prev => prev.map(msg => 
                  msg.id === assistantMsgId 
                    ? { ...msg, text: msg.text + "\n\n[Error: " + parsed.error + "]" }
                    : msg
                ));
              }
            } catch (err) {
              console.warn("Could not parse packet:", trimmed, err);
            }
          }
        }
      }
    } catch (err) {
      console.error("Stream error:", err);
      setMessages(prev => prev.map(msg => 
        msg.id === assistantMsgId 
          ? { ...msg, text: msg.text || "Neural link interrupted. Please retry." }
          : msg
      ));
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <div className="flex flex-col h-[65vh] lg:h-[72vh] min-h-[480px] max-w-5xl mx-auto glass-card border-none bg-white shadow-xl overflow-hidden">
      {/* Chat Header */}
      <div className="p-6 border-b border-gray-100 bg-white flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gray-100 flex items-center justify-center">
            <Bot className="w-6 h-6 text-black" />
          </div>
          <div>
            <h2 className="font-bold text-gray-900">Pathely Mentor</h2>
            <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest flex items-center gap-1">
              <Zap className="w-3 h-3 fill-current" />
              Neural Link Active
            </p>
          </div>
        </div>
      </div>

      {/* Messages */}
      <div ref={scrollRef} className="flex-1 overflow-y-auto p-6 space-y-6 scroll-smooth bg-gray-50/30">
        <AnimatePresence mode="popLayout">
          {messages.map((msg) => (
            <motion.div
              key={msg.id}
              initial={{ opacity: 0, y: 10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              className={cn(
                "flex gap-4 max-w-[85%]",
                msg.role === "user" ? "ml-auto flex-row-reverse" : "mr-auto"
              )}
            >
              <div className={cn(
                "w-8 h-8 rounded-lg flex items-center justify-center shrink-0 mt-1",
                msg.role === "user" ? "bg-black" : "bg-gray-100"
              )}>
                {msg.role === "user" ? <User className="w-5 h-5 text-white" /> : <Bot className="w-5 h-5 text-black" />}
              </div>
              <div className={cn(
                "p-4 rounded-2xl text-sm leading-relaxed",
                msg.role === "user" 
                  ? "bg-black text-white rounded-tr-none shadow-md" 
                  : "bg-white text-gray-800 border border-gray-100 rounded-tl-none shadow-sm w-full"
              )}>
                {msg.role === "user" ? (
                  msg.text
                ) : (
                  <div className="markdown-body">
                    <Markdown>{msg.text}</Markdown>
                  </div>
                )}
              </div>
            </motion.div>
          ))}
          {isTyping && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex gap-4">
               <div className="w-8 h-8 rounded-lg bg-gray-100 flex items-center justify-center">
                 <Bot className="w-5 h-5 text-black" />
               </div>
               <div className="p-4 rounded-2xl bg-white border border-gray-100">
                 <Loader2 className="w-4 h-4 animate-spin text-gray-400" />
               </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Input */}
      <div className="p-6 bg-white border-t border-gray-100">
        <div className="relative group">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSend()}
            placeholder="Query the mentor..."
            className="w-full bg-gray-50 border border-gray-100 rounded-2xl pl-6 pr-24 py-5 focus:outline-none focus:bg-white focus:border-gray-300 transition-all text-sm text-gray-900"
          />
          <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-2">
            <button
               onClick={handleSend}
               disabled={!input.trim() || isTyping}
               className="p-3 bg-black rounded-xl text-white hover:scale-110 active:scale-95 transition-all disabled:opacity-50 disabled:scale-100 cursor-pointer shadow-lg"
            >
              <Send className="w-4 h-4" />
            </button>
          </div>
        </div>
        <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest mt-4 text-center">AI Mentor is an experimental career intelligence.</p>
      </div>
    </div>
  );
}
