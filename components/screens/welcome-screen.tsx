"use client"

import Image from "next/image"
import { Users, Shield as Child } from "lucide-react"

interface WelcomeScreenProps {
  onNavigate: (screen: string) => void
}

export default function WelcomeScreen({ onNavigate }: WelcomeScreenProps) {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center text-center p-5">
      <div className="mb-5">
        <Image
          src="/logo.png"
          alt="AMANE Logo"
          width={120}
          height={120}
          className="mx-auto"
          priority
        />
      </div>
      <h1 className="text-3xl font-bold text-gray-800 mb-2">AMAN</h1>
      <p className="text-gray-600 mb-10">L'Ami qui rassure et accompagne</p>

      <div className="space-y-4 w-full">
        <div
          onClick={() => onNavigate("parent-login")}
          className="bg-white border-3 border-gray-200 rounded-2xl p-8 cursor-pointer transition-all hover:border-indigo-500 hover:scale-105 hover:shadow-lg"
        >
          <Users className="w-16 h-16 mb-4 mx-auto text-indigo-500" />
          <h2 className="text-2xl font-bold text-gray-800 mb-2">Espace Parent</h2>
          <p className="text-gray-600">Suivez le bien-être de vos enfants</p>
        </div>

        <div
          onClick={() => onNavigate("child-home")}
          className="bg-white border-3 border-gray-200 rounded-2xl p-8 cursor-pointer transition-all hover:border-indigo-500 hover:scale-105 hover:shadow-lg"
        >
          <Child className="w-16 h-16 mb-4 mx-auto text-indigo-500" />
          <h2 className="text-2xl font-bold text-gray-800 mb-2">Espace Enfant</h2>
          <p className="text-gray-600">Joue et discute avec AMAN</p>
        </div>
      </div>
    </div>
  )
}
