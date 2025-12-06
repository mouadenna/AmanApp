"use client"

import { useState } from "react"
import HeaderWithBack from "@/components/ui/header-with-back"

interface ParentLoginScreenProps {
  onNavigate: (screen: string) => void
}

export default function ParentLoginScreen({ onNavigate }: ParentLoginScreenProps) {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")

  return (
    <div className="min-h-screen flex flex-col">
      <HeaderWithBack
        title="Connexion Parent"
        subtitle="Accédez à votre tableau de bord"
        onBack={() => onNavigate("welcome-screen")}
      />

      <div className="flex-1 p-5 space-y-5">
        <div>
          <label className="block text-gray-700 font-medium text-sm mb-2">Email</label>
          <input
            type="email"
            placeholder="votre.email@exemple.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-indigo-500"
          />
        </div>

        <div>
          <label className="block text-gray-700 font-medium text-sm mb-2">Mot de passe</label>
          <input
            type="password"
            placeholder="••••••••"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-indigo-500"
          />
        </div>

        <button
          onClick={() => onNavigate("parent-dashboard")}
          className="w-full bg-gradient-to-r from-indigo-500 to-purple-600 text-white py-4 rounded-lg font-semibold hover:shadow-lg transition-shadow"
        >
          Se connecter
        </button>

        <p className="text-center text-gray-600 text-sm">
          Pas encore de compte ?{" "}
          <button onClick={() => onNavigate("parent-signup")} className="text-indigo-500 font-semibold hover:underline">
            Créer un compte
          </button>
        </p>
      </div>
    </div>
  )
}
