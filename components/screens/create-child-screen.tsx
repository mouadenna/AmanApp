"use client"

import { useState } from "react"
import HeaderWithBack from "@/components/ui/header-with-back"

interface CreateChildScreenProps {
  onNavigate: (screen: string) => void
}

export default function CreateChildScreen({ onNavigate }: CreateChildScreenProps) {
  const [formData, setFormData] = useState({ name: "", age: "" })
  const [showCode, setShowCode] = useState(false)
  const [selectedAvatar, setSelectedAvatar] = useState("👧")

  const avatarEmojis = ["👧", "👦", "🧒", "👶"]
  const existingChildren = [
    { name: "Sara", age: 12, emoji: "👧", code: "AM2847" },
    { name: "Ahmed", age: 9, emoji: "👦", code: "AM1523" },
  ]

  return (
    <div className="min-h-screen flex flex-col">
      <HeaderWithBack
        title="Ajouter un Enfant"
        subtitle="Créez un profil pour votre enfant"
        onBack={() => onNavigate("parent-dashboard")}
      />

      <div className="flex-1 p-5 pb-6 overflow-y-auto space-y-5">
        <div>
          <label className="block text-gray-700 font-medium text-sm mb-2">Nom de l'enfant</label>
          <input
            type="text"
            placeholder="Ex: Sara"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-indigo-500"
          />
        </div>

        <div>
          <label className="block text-gray-700 font-medium text-sm mb-2">Âge</label>
          <input
            type="number"
            placeholder="Ex: 12"
            value={formData.age}
            onChange={(e) => setFormData({ ...formData, age: e.target.value })}
            min="8"
            max="16"
            className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-indigo-500"
          />
        </div>

        <div>
          <label className="block text-gray-700 font-medium text-sm mb-3">Choisissez un avatar</label>
          <div className="flex gap-3 justify-center">
            {avatarEmojis.map((emoji) => (
              <button
                key={emoji}
                onClick={() => setSelectedAvatar(emoji)}
                className={`text-4xl p-3 rounded-lg transition-all ${
                  selectedAvatar === emoji ? "bg-indigo-100 scale-125" : "bg-gray-100 hover:scale-110"
                }`}
              >
                {emoji}
              </button>
            ))}
          </div>
        </div>

        <button
          onClick={() => setShowCode(!showCode)}
          className="w-full bg-gradient-to-r from-indigo-500 to-purple-600 text-white py-4 rounded-lg font-semibold hover:shadow-lg transition-shadow"
        >
          Créer le profil
        </button>

        {showCode && (
          <div className="bg-gradient-to-r from-indigo-500 to-purple-600 text-white rounded-2xl p-8 text-center">
            <p className="text-sm opacity-90 mb-2">Code unique de connexion</p>
            <div className="text-4xl font-bold tracking-widest mb-2">AM2847</div>
            <p className="text-xs opacity-80">Votre enfant utilisera ce code pour se connecter</p>
          </div>
        )}

        <div>
          <h2 className="text-lg font-bold text-gray-800 mb-4">Enfants existants</h2>
          <div className="space-y-3">
            {existingChildren.map((child, idx) => (
              <div key={idx} className="bg-white rounded-2xl p-4 shadow-sm flex items-center gap-4">
                <div
                  className={`w-14 h-14 rounded-full bg-gradient-to-br ${idx === 0 ? "from-yellow-300 to-yellow-500" : "from-blue-300 to-blue-600"} flex items-center justify-center text-2xl`}
                >
                  {child.emoji}
                </div>
                <div className="flex-1">
                  <p className="font-bold text-gray-800">{child.name}</p>
                  <p className="text-sm text-gray-600">
                    {child.age} ans • Code: {child.code}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
