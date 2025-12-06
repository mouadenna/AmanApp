"use client"

import type React from "react"

import { useState } from "react"
import HeaderWithBack from "@/components/ui/header-with-back"

interface ParentSignupScreenProps {
  onNavigate: (screen: string) => void
}

export default function ParentSignupScreen({ onNavigate }: ParentSignupScreenProps) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  return (
    <div className="min-h-screen flex flex-col">
      <HeaderWithBack
        title="Créer un Compte"
        subtitle="Rejoignez AMAN pour protéger vos enfants"
        onBack={() => onNavigate("parent-login")}
      />

      <div className="flex-1 p-5 space-y-4 overflow-y-auto">
        <div>
          <label className="block text-gray-700 font-medium text-sm mb-2">Nom complet</label>
          <input
            type="text"
            name="name"
            placeholder="Ex: chaymae EL-OUAL"
            value={formData.name}
            onChange={handleChange}
            className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-indigo-500"
          />
        </div>

        <div>
          <label className="block text-gray-700 font-medium text-sm mb-2">Email</label>
          <input
            type="email"
            name="email"
            placeholder="votre.email@exemple.com"
            value={formData.email}
            onChange={handleChange}
            className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-indigo-500"
          />
        </div>

        <div>
          <label className="block text-gray-700 font-medium text-sm mb-2">Téléphone (optionnel)</label>
          <input
            type="tel"
            name="phone"
            placeholder="+212 6123456"
            value={formData.phone}
            onChange={handleChange}
            className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-indigo-500"
          />
        </div>

        <div>
          <label className="block text-gray-700 font-medium text-sm mb-2">Mot de passe</label>
          <input
            type="password"
            name="password"
            placeholder="Minimum 8 caractères"
            value={formData.password}
            onChange={handleChange}
            className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-indigo-500"
          />
        </div>

        <div>
          <label className="block text-gray-700 font-medium text-sm mb-2">Confirmer le mot de passe</label>
          <input
            type="password"
            name="confirmPassword"
            placeholder="Retapez votre mot de passe"
            value={formData.confirmPassword}
            onChange={handleChange}
            className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-indigo-500"
          />
        </div>

        <div className="bg-green-50 border-l-4 border-green-500 p-4 rounded">
          <p className="text-green-800 text-sm">✅ Vos données sont sécurisées</p>
        </div>

        <button
          onClick={() => onNavigate("parent-dashboard")}
          className="w-full bg-gradient-to-r from-indigo-500 to-purple-600 text-white py-4 rounded-lg font-semibold hover:shadow-lg transition-shadow"
        >
          Créer mon compte
        </button>

        <p className="text-center text-gray-600 text-sm">
          Vous avez déjà un compte ?{" "}
          <button onClick={() => onNavigate("parent-login")} className="text-indigo-500 font-semibold hover:underline">
            Se connecter
          </button>
        </p>
      </div>
    </div>
  )
}
