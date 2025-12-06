"use client"

import { useState } from "react"
import HeaderWithBack from "@/components/ui/header-with-back"

interface LegalTabsScreenProps {
  onNavigate: (screen: string) => void
}

export default function LegalTabsScreen({ onNavigate }: LegalTabsScreenProps) {
  const [activeTab, setActiveTab] = useState("prevention")

  return (
    <div className="min-h-screen flex flex-col">
      <HeaderWithBack
        title="Rubrique Juridique"
        subtitle="Information et ressources"
        onBack={() => onNavigate("parent-dashboard")}
      />

      <div className="flex-1 p-5 pb-6 overflow-y-auto">
        <div className="flex gap-2 mb-6 border-b-2 border-gray-200">
          <button
            onClick={() => setActiveTab("prevention")}
            className={`px-4 py-3 font-semibold text-sm transition-all border-b-4 ${
              activeTab === "prevention"
                ? "text-indigo-600 border-indigo-600"
                : "text-gray-600 border-transparent hover:text-gray-800"
            }`}
          >
            🛡️ Prévention
          </button>
          <button
            onClick={() => setActiveTab("protection")}
            className={`px-4 py-3 font-semibold text-sm transition-all border-b-4 ${
              activeTab === "protection"
                ? "text-indigo-600 border-indigo-600"
                : "text-gray-600 border-transparent hover:text-gray-800"
            }`}
          >
            ⚖️ Protection
          </button>
          <button
            onClick={() => setActiveTab("suivi")}
            className={`px-4 py-3 font-semibold text-sm transition-all border-b-4 ${
              activeTab === "suivi"
                ? "text-indigo-600 border-indigo-600"
                : "text-gray-600 border-transparent hover:text-gray-800"
            }`}
          >
            📋 Suivi
          </button>
        </div>

        <div className="space-y-4">
          {activeTab === "prevention" && (
            <>
              <div className="bg-white rounded-lg p-5 shadow-sm">
                <h3 className="text-indigo-600 font-bold mb-3 text-lg">🛡️ Prévention</h3>
                <p className="text-gray-700 text-sm mb-3 font-semibold">Connaître ses Droits!</p>
                <ul className="text-gray-700 text-sm space-y-2 list-disc pl-5">
                  <li>Établir des règles claires sur l'utilisation d'Internet</li>
                  <li>Reconnaître les violences numériques et leurs impacts</li>
                  <li>Mettre en place des mesures de protection</li>
                </ul>
              </div>
              <div className="bg-green-50 border-l-4 border-green-500 rounded-lg p-4">
                <p className="font-bold text-green-800 mb-2">💚 Ressource recommandée</p>
                <p className="text-green-700 text-sm">
                  Guide pratique: "Parler à votre enfant de la sécurité en ligne"
                </p>
              </div>
            </>
          )}

          {activeTab === "protection" && (
            <>
              <div className="bg-white rounded-lg p-5 shadow-sm">
                <h3 className="text-indigo-600 font-bold mb-3 text-lg">⚖️ Protection Légale</h3>
                <p className="text-gray-700 text-sm mb-3 font-semibold">Agir en Justice!</p>
                <ul className="text-gray-700 text-sm space-y-2 list-disc pl-5">
                  <li>Dépôt de plainte en ligne via plaintes.pmp.ma</li>
                  <li>Dépôt de plainte en présentiel auprès du Ministère Public</li>
                  <li>Contact avec les cellules de prise en charge des victimes</li>
                  <li>Signalement sur la plateforme EMC</li>
                </ul>
              </div>
              <div className="bg-red-50 border-l-4 border-red-500 rounded-lg p-4">
                <p className="font-bold text-red-800 mb-2">🚨 Urgence?</p>
                <p className="text-red-700 text-sm">Numéro d'urgence: 119</p>
              </div>
            </>
          )}

          {activeTab === "suivi" && (
            <>
              <div className="bg-white rounded-lg p-5 shadow-sm">
                <h3 className="text-indigo-600 font-bold mb-3 text-lg">📋 Suivi et Ressources</h3>
                <p className="text-gray-700 text-sm mb-3 font-semibold">Ressources locales et support:</p>
                <ul className="text-gray-700 text-sm space-y-2 list-disc pl-5">
                  <li>Associations de protection de l'enfance</li>
                  <li>Centres d'aide psychologique</li>
                  <li>Cliniques juridiques gratuites</li>
                  <li>Lignes d'écoute disponibles 24/7</li>
                </ul>
              </div>
              <div className="bg-white rounded-lg p-5 shadow-sm">
                <p className="font-bold text-indigo-600 mb-3">📞 Contacts utiles</p>
                <div className="text-sm text-gray-700 space-y-2">
                  <p>M. Amine Elouali: Avocat</p>
                  <p>Adresse: 0800 200 000</p>
                  <p>Numéro: 0800 235 236</p>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  )
}
