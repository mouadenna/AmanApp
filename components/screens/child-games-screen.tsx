import HeaderWithBack from "@/components/ui/header-with-back"
import Navigation from "@/components/ui/navigation"
import { Puzzle, HelpCircle, Target, Copy, Trophy, Star } from "lucide-react"

interface ChildGamesScreenProps {
  onNavigate: (screen: string) => void
}

const games = [
  { icon: Puzzle, title: "Puzzle des émotions", bgGradient: "from-yellow-300 to-yellow-500" },
  { icon: HelpCircle, title: "Quiz amusant", bgGradient: "from-cyan-300 to-pink-300" },
  { icon: Target, title: "Trouve l'émotion", bgGradient: "from-purple-300 to-purple-600" },
  { icon: Copy, title: "Cartes mémoire", bgGradient: "from-red-300 to-pink-500" },
]

export default function ChildGamesScreen({ onNavigate }: ChildGamesScreenProps) {
  return (
    <div className="min-h-screen flex flex-col">
      <HeaderWithBack
        title="Jeux avec AMAN"
        subtitle="Apprends en t'amusant!"
        onBack={() => onNavigate("child-home")}
      />

      <div className="flex-1 p-5 pb-20 overflow-y-auto space-y-6">
        <div className="grid grid-cols-2 gap-4">
          {games.map((game, idx) => {
            const GameIcon = game.icon
            return (
              <div
                key={idx}
                className={`bg-gradient-to-br ${game.bgGradient} rounded-2xl p-6 text-center cursor-pointer hover:scale-105 transition-transform shadow-md`}
              >
                <div className="flex justify-center mb-3">
                  <GameIcon size={36} className="text-gray-800" />
                </div>
                <p className="font-semibold text-gray-800 text-sm">{game.title}</p>
              </div>
            )
          })}
        </div>

        <div className="bg-gradient-to-br from-yellow-300 to-yellow-500 rounded-2xl p-6 text-center shadow-md">
          <div className="flex justify-center gap-2 mb-3">
            <Trophy size={28} className="text-gray-800" />
            <h3 className="text-2xl font-bold text-gray-800">Ton score aujourd'hui</h3>
          </div>
          <div className="flex justify-center items-center gap-2 mb-2">
            <span className="text-5xl font-bold text-gray-800">850</span>
            <Star size={32} className="text-yellow-600 fill-yellow-600" />
          </div>
          <p className="text-gray-800">Continue comme ça!</p>
        </div>

        <div className="bg-white rounded-2xl p-6 shadow-sm">
          <div className="flex gap-2 items-start mb-2">
            <Lightbulb size={20} className="text-indigo-600 flex-shrink-0 mt-1" />
            <p className="text-sm text-indigo-600 font-semibold">Le savais-tu?</p>
          </div>
          <p className="text-gray-700 text-sm leading-relaxed">
            Parler de tes émotions avec quelqu'un en qui tu as confiance peut t'aider à te sentir mieux!
          </p>
        </div>
      </div>

      <Navigation currentScreen="child-games" onNavigate={onNavigate} isParent={false} />
    </div>
  )
}

// ... existing imports ...
import { Lightbulb } from "lucide-react"
