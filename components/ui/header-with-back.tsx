"use client"

interface HeaderWithBackProps {
  title: string
  subtitle: string
  onBack: () => void
}

export default function HeaderWithBack({ title, subtitle, onBack }: HeaderWithBackProps) {
  return (
    <div className="bg-gradient-to-r from-indigo-500 to-purple-600 text-white px-5 py-6 rounded-b-3xl shadow-lg">
      <button
        onClick={onBack}
        className="mb-3 bg-white/20 hover:bg-white/30 text-white px-4 py-2 rounded-full text-sm font-medium transition-colors"
      >
        ← Retour
      </button>
      <h1 className="text-2xl font-bold mb-1">{title}</h1>
      <p className="text-sm opacity-90">{subtitle}</p>
    </div>
  )
}
