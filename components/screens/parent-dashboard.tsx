"use client"

import { useState } from "react"
import Header from "@/components/ui/header"
import Navigation from "@/components/ui/navigation"
import ChildDetailView from "./child-detail-view"
import { Shield, Scale, ClipboardList, Smile, Meh, AlertCircle } from "lucide-react"

interface ParentDashboardProps {
  onNavigate: (screen: string) => void
}

interface Child {
  id: number
  name: string
  age: number
  status: "good" | "neutral" | "alert"
  bgGradient?: string
}

const children: Child[] = [
  { id: 1, name: "Sara", age: 12, status: "good" },
  { id: 2, name: "Ahmed", age: 9, status: "neutral", bgGradient: "from-blue-300 to-blue-600" },
]

const statusBadges = {
  good: { icon: Smile, bg: "bg-green-100", textColor: "text-green-800", label: "Bien" },
  neutral: { icon: Meh, bg: "bg-yellow-100", textColor: "text-yellow-800", label: "Neutre" },
  alert: { icon: AlertCircle, bg: "bg-red-100", textColor: "text-red-800", label: "Alerte" },
}

export default function ParentDashboard({ onNavigate }: ParentDashboardProps) {
  const [selectedChild, setSelectedChild] = useState<Child | null>(null)

  if (selectedChild) {
    return (
      <ChildDetailView
        childName={selectedChild.name}
        childAge={selectedChild.age}
        onBack={() => setSelectedChild(null)}
      />
    )
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header title="Tableau de Bord" subtitle="Vue d'ensemble de vos enfants" />

      <div className="flex-1 p-5 pb-20 overflow-y-auto space-y-6">
        <div>
          <h2 className="text-lg font-bold text-gray-800 mb-4">Profils des enfants</h2>
          <div className="space-y-3">
            {children.map((child) => {
              const statusKey = child.status as keyof typeof statusBadges
              const status = statusBadges[statusKey]
              const StatusIcon = status.icon
              return (
                <div
                  key={child.id}
                  onClick={() => setSelectedChild(child)}
                  className="bg-white rounded-2xl p-4 shadow-sm hover:shadow-md transition-shadow flex items-center gap-4 cursor-pointer active:scale-95 transition-transform"
                >
                  <div
                    className={`w-16 h-16 rounded-full bg-gradient-to-br ${child.bgGradient || "from-yellow-300 to-yellow-500"} flex items-center justify-center text-3xl border-4 border-white shadow-sm`}
                  >
                    <Smile size={40} className="text-gray-800" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-bold text-gray-800">{child.name}</h3>
                    <p className="text-gray-600 text-sm">{child.age} ans</p>
                  </div>
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-semibold ${status.bg} ${status.textColor} flex items-center gap-1`}
                  >
                    <StatusIcon size={14} />
                    {status.label}
                  </span>
                </div>
              )
            })}
          </div>
          <button
            onClick={() => onNavigate("create-child")}
            className="w-full mt-4 bg-white border-2 border-indigo-500 text-indigo-500 py-3 rounded-lg font-semibold hover:bg-indigo-50 transition-colors"
          >
            + Ajouter un enfant
          </button>
        </div>

        <div>
          <h2 className="text-lg font-bold text-gray-800 mb-4">Rubrique Juridique</h2>
          <div className="grid grid-cols-3 gap-3">
            <button
              onClick={() => onNavigate("legal-tabs")}
              className="bg-white border-2 border-gray-200 p-4 rounded-lg text-center hover:border-indigo-500 transition-colors"
            >
              <div className="flex justify-center mb-2">
                <Shield size={28} className="text-indigo-600" />
              </div>
              <p className="text-xs font-semibold text-gray-700">Prévention</p>
            </button>
            <button
              onClick={() => onNavigate("legal-tabs")}
              className="bg-white border-2 border-gray-200 p-4 rounded-lg text-center hover:border-indigo-500 transition-colors"
            >
              <div className="flex justify-center mb-2">
                <Scale size={28} className="text-indigo-600" />
              </div>
              <p className="text-xs font-semibold text-gray-700">Protection</p>
            </button>
            <button
              onClick={() => onNavigate("legal-tabs")}
              className="bg-white border-2 border-gray-200 p-4 rounded-lg text-center hover:border-indigo-500 transition-colors"
            >
              <div className="flex justify-center mb-2">
                <ClipboardList size={28} className="text-indigo-600" />
              </div>
              <p className="text-xs font-semibold text-gray-700">Suivi</p>
            </button>
          </div>
        </div>
      </div>

      <Navigation currentScreen="parent-dashboard" onNavigate={onNavigate} isParent={true} />
    </div>
  )
}
