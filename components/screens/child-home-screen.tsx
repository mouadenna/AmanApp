"use client"
import HeaderWithBack from "@/components/ui/header-with-back"
import Navigation from "@/components/ui/navigation"
import { useState } from "react"
import { Smile, Meh, Frown, Gamepad2, BookOpen, Palette, MessageCircle } from "lucide-react"

interface ChildHomeScreenProps {
  onNavigate: (screen: string) => void
}

export default function ChildHomeScreen({ onNavigate }: ChildHomeScreenProps) {
  const [selectedMood, setSelectedMood] = useState<string | null>(null)

  return (
    <div className="min-h-screen flex flex-col">
      <HeaderWithBack
        title="Bonjour!"
        subtitle="Je suis AMAN, ton ami virtuel"
        onBack={() => onNavigate("welcome-screen")}
      />

      <div className="flex-1 p-5 pb-20 overflow-y-auto space-y-6">
        <div className="bg-gradient-to-br from-yellow-300 to-yellow-500 rounded-2xl p-8 text-center">
          <div className="flex justify-center mb-4">
            <div className="w-20 h-20 rounded-full bg-white shadow-lg flex items-center justify-center">
              <Smile size={48} className="text-yellow-500" />
            </div>
          </div>
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Comment te sens-tu aujourd'hui?</h2>
          <div className="flex justify-center gap-4">
            <button
              onClick={() => setSelectedMood("happy")}
              className={`p-3 rounded-full transition-all ${
                selectedMood === "happy" ? "bg-white shadow-lg scale-110" : "bg-white/50 hover:bg-white hover:scale-105"
              }`}
            >
              <Smile size={36} className="text-green-500" />
            </button>
            <button
              onClick={() => setSelectedMood("neutral")}
              className={`p-3 rounded-full transition-all ${
                selectedMood === "neutral"
                  ? "bg-white shadow-lg scale-110"
                  : "bg-white/50 hover:bg-white hover:scale-105"
              }`}
            >
              <Meh size={36} className="text-yellow-500" />
            </button>
            <button
              onClick={() => setSelectedMood("sad")}
              className={`p-3 rounded-full transition-all ${
                selectedMood === "sad" ? "bg-white shadow-lg scale-110" : "bg-white/50 hover:bg-white hover:scale-105"
              }`}
            >
              <Frown size={36} className="text-blue-500" />
            </button>
          </div>
        </div>

        <div>
          <h2 className="text-lg font-bold text-gray-800 mb-4">Que veux-tu faire?</h2>
          <div className="grid grid-cols-2 gap-4">
            <div
              onClick={() => onNavigate("child-games")}
              className="bg-gradient-to-br from-yellow-300 to-yellow-500 rounded-2xl p-6 text-center cursor-pointer hover:scale-105 transition-transform"
            >
              <div className="flex justify-center mb-3">
                <Gamepad2 size={40} className="text-gray-800" />
              </div>
              <p className="font-semibold text-gray-800">Jouer avec AMAN</p>
            </div>
            <div
              onClick={() => onNavigate("child-stories")}
              className="bg-gradient-to-br from-cyan-300 to-pink-300 rounded-2xl p-6 text-center cursor-pointer hover:scale-105 transition-transform"
            >
              <div className="flex justify-center mb-3">
                <BookOpen size={40} className="text-gray-800" />
              </div>
              <p className="font-semibold text-gray-800">Lire des histoires</p>
            </div>
            <div
              onClick={() => onNavigate("child-activities")}
              className="bg-gradient-to-br from-yellow-300 to-yellow-500 rounded-2xl p-6 text-center cursor-pointer hover:scale-105 transition-transform"
            >
              <div className="flex justify-center mb-3">
                <Palette size={40} className="text-gray-800" />
              </div>
              <p className="font-semibold text-gray-800">Activités</p>
            </div>
            <div
              onClick={() => onNavigate("child-chat")}
              className="bg-gradient-to-br from-purple-300 to-purple-600 rounded-2xl p-6 text-center cursor-pointer hover:scale-105 transition-transform"
            >
              <div className="flex justify-center mb-3">
                <MessageCircle size={40} className="text-white" />
              </div>
              <p className="font-semibold text-gray-800">Parler avec AMAN</p>
            </div>
          </div>
        </div>
      </div>

      <Navigation currentScreen="child-home" onNavigate={onNavigate} isParent={false} />
    </div>
  )
}
