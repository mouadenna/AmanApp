"use client"

import { useState } from "react"
import HeaderWithBack from "@/components/ui/header-with-back"

interface ChildSettingsScreenProps {
  onNavigate: (screen: string) => void
}

const avatarEmojis = ["👧", "👦", "🧒", "🦁", "🐼", "🦊"]

export default function ChildSettingsScreen({ onNavigate }: ChildSettingsScreenProps) {
  const [selectedAvatar, setSelectedAvatar] = useState("👧")
  const [selectedLanguage, setSelectedLanguage] = useState("fr")

  return (
    <div className="min-h-screen flex flex-col">
      <HeaderWithBack
        title="Paramètres ⚙️"
        subtitle="Personnalise ton expérience"
        onBack={() => onNavigate("child-home")}
      />

      <div className="flex-1 p-5 overflow-y-auto space-y-6">
        <div>
          <h2 className="text-lg font-bold text-gray-800 mb-4">Mon Avatar</h2>
          <div className="bg-white rounded-2xl p-6 text-center shadow-sm">
            <div className="w-24 h-24 rounded-full bg-gradient-to-br from-yellow-300 to-yellow-500 flex items-center justify-center text-5xl mx-auto mb-6 border-4 border-white shadow-md">
              {selectedAvatar}
            </div>
            <div className="flex justify-center gap-2 flex-wrap">
              {avatarEmojis.map((emoji) => (
                <button
                  key={emoji}
                  onClick={() => setSelectedAvatar(emoji)}
                  className={`text-3xl p-3 rounded-lg transition-all ${
                    selectedAvatar === emoji ? "bg-indigo-100 scale-125" : "bg-gray-100 hover:scale-110"
                  }`}
                >
                  {emoji}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div>
          <h2 className="text-lg font-bold text-gray-800 mb-4">Langue</h2>
          <div className="space-y-2">
            <div className="flex items-center justify-between bg-white p-4 rounded-lg border-2 border-gray-200">
              <span className="font-semibold text-gray-800">Français</span>
              <button
                onClick={() => setSelectedLanguage("fr")}
                className={`w-12 h-7 rounded-full transition-colors ${
                  selectedLanguage === "fr" ? "bg-indigo-500" : "bg-gray-300"
                }`}
              >
                <div
                  className={`w-6 h-6 bg-white rounded-full transition-transform ${
                    selectedLanguage === "fr" ? "translate-x-5" : "translate-x-0"
                  }`}
                />
              </button>
            </div>
            <div className="flex items-center justify-between bg-white p-4 rounded-lg border-2 border-gray-200">
              <span className="font-semibold text-gray-800">العربية</span>
              <button
                onClick={() => setSelectedLanguage("ar")}
                className={`w-12 h-7 rounded-full transition-colors ${
                  selectedLanguage === "ar" ? "bg-indigo-500" : "bg-gray-300"
                }`}
              >
                <div
                  className={`w-6 h-6 bg-white rounded-full transition-transform ${
                    selectedLanguage === "ar" ? "translate-x-5" : "translate-x-0"
                  }`}
                />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
