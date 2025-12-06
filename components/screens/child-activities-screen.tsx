"use client"

import { useState } from "react"
import HeaderWithBack from "@/components/ui/header-with-back"
import Navigation from "@/components/ui/navigation"
import { PenTool, BookOpen, BookMarked, SmileIcon } from "lucide-react"

interface ChildActivitiesScreenProps {
  onNavigate: (screen: string) => void
}

const activities = [
  { icon: PenTool, title: "Dessine tes émotions" },
  { icon: BookOpen, title: "Écris une histoire" },
  { icon: SmileIcon, title: "Choisis tes émotions" },
  { icon: BookMarked, title: "Journal d'humeur" },
]

const emotionButtons = [
  { icon: "😊", label: "Heureux", color: "text-green-500" },
  { icon: "😃", label: "Très heureux", color: "text-green-500" },
  { icon: "😐", label: "Neutre", color: "text-yellow-500" },
  { icon: "😢", label: "Triste", color: "text-blue-500" },
  { icon: "😠", label: "Fâché", color: "text-red-500" },
  { icon: "😰", label: "Anxieux", color: "text-purple-500" },
]

export default function ChildActivitiesScreen({ onNavigate }: ChildActivitiesScreenProps) {
  const [selectedEmotion, setSelectedEmotion] = useState<string | null>(null)

  return (
    <div className="min-h-screen flex flex-col">
      <HeaderWithBack
        title="Activités Créatives"
        subtitle="Exprime-toi à ta façon!"
        onBack={() => onNavigate("child-home")}
      />

      <div className="flex-1 p-5 pb-20 overflow-y-auto space-y-6">
        <div className="grid grid-cols-2 gap-4">
          {activities.map((activity, idx) => {
            const ActivityIcon = activity.icon
            return (
              <div
                key={idx}
                className="bg-white border-2 border-gray-200 rounded-2xl p-6 text-center cursor-pointer hover:border-indigo-500 hover:-translate-y-1 transition-all"
              >
                <div className="flex justify-center mb-3">
                  <ActivityIcon size={32} className="text-indigo-600" />
                </div>
                <p className="font-semibold text-gray-800 text-sm">{activity.title}</p>
              </div>
            )
          })}
        </div>

        <div className="bg-white rounded-2xl p-6 shadow-sm">
          <h3 className="font-bold text-indigo-600 mb-4">Comment te sens-tu aujourd'hui?</h3>
          <div className="flex flex-wrap gap-3 justify-center mb-6">
            {emotionButtons.map((btn) => (
              <button
                key={btn.label}
                onClick={() => setSelectedEmotion(btn.label)}
                title={btn.label}
                className={`text-3xl p-2 rounded-lg transition-all ${
                  selectedEmotion === btn.label ? "bg-indigo-100 scale-125" : "bg-gray-100 hover:scale-110"
                }`}
              >
                {btn.icon}
              </button>
            ))}
          </div>
          <button className="w-full bg-gradient-to-r from-indigo-500 to-purple-600 text-white py-3 rounded-lg font-semibold hover:shadow-lg transition-shadow">
            Enregistrer mon humeur
          </button>
        </div>

        <div className="bg-gradient-to-br from-yellow-300 to-yellow-500 rounded-2xl p-6">
          <h3 className="font-bold text-gray-800 mb-2">Tes créations</h3>
          <p className="text-gray-800 text-sm">Tu as créé 5 dessins et écrit 3 histoires cette semaine! Continue!</p>
        </div>
      </div>

      <Navigation currentScreen="child-activities" onNavigate={onNavigate} isParent={false} />
    </div>
  )
}
