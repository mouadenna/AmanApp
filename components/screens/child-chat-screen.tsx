"use client"

import { useState } from "react"
import HeaderWithBack from "@/components/ui/header-with-back"
import Navigation from "@/components/ui/navigation"
import { Mic, Send } from "lucide-react"

interface ChildChatScreenProps {
  onNavigate: (screen: string) => void
}

interface Message {
  id: number
  type: "user" | "aman"
  text: string
}

export default function ChildChatScreen({ onNavigate }: ChildChatScreenProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      type: "aman",
      text: "Coucou! Je suis AMAN, ton ami virtuel. Tu peux me parler de tout ce que tu veux. Comment vas-tu aujourd'hui?",
    },
  ])
  const [input, setInput] = useState("")

  const handleSendMessage = () => {
    if (!input.trim()) return

    const newMessage: Message = {
      id: messages.length + 1,
      type: "user",
      text: input,
    }

    setMessages([...messages, newMessage])
    setInput("")

    setTimeout(() => {
      const amanResponse: Message = {
        id: messages.length + 2,
        type: "aman",
        text: "Merci de me partager ça! Je comprends ce que tu ressens. N'oublie pas que tu peux toujours parler à un adulte de confiance si quelque chose te tracasse.",
      }
      setMessages((prev) => [...prev, amanResponse])
    }, 1000)
  }

  return (
    <div className="min-h-screen flex flex-col">
      <HeaderWithBack
        title="Parle avec AMAN"
        subtitle="Je suis là pour t'écouter"
        onBack={() => onNavigate("child-home")}
      />

      <div className="flex-1 p-5 pb-24 overflow-y-auto">
        <div className="bg-gray-100 rounded-2xl p-5 min-h-96 flex flex-col space-y-4">
          {messages.map((msg) => (
            <div key={msg.id} className={`flex ${msg.type === "user" ? "justify-end" : "justify-start"}`}>
              <div
                className={`max-w-xs px-4 py-3 rounded-2xl ${
                  msg.type === "user"
                    ? "bg-gray-300 text-gray-800 rounded-br-none"
                    : "bg-gradient-to-r from-indigo-500 to-purple-600 text-white rounded-bl-none"
                }`}
              >
                {msg.text}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="fixed bottom-24 left-0 right-0 px-4 py-3 bg-white border-t border-gray-200 max-w-[420px] mx-auto">
        <div className="flex gap-2">
          <button className="bg-gradient-to-r from-green-500 to-green-600 text-white p-3 rounded-full hover:shadow-lg transition-shadow">
            <Mic size={20} />
          </button>
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={(e) => e.key === "Enter" && handleSendMessage()}
            placeholder="Écris ton message..."
            className="flex-1 px-4 py-2 border-2 border-gray-200 rounded-full focus:outline-none focus:border-indigo-500"
          />
          <button
            onClick={handleSendMessage}
            className="bg-gradient-to-r from-indigo-500 to-purple-600 text-white p-3 rounded-full hover:shadow-lg transition-shadow"
          >
            <Send size={20} />
          </button>
        </div>
      </div>

      <Navigation currentScreen="child-chat" onNavigate={onNavigate} isParent={false} />
    </div>
  )
}
