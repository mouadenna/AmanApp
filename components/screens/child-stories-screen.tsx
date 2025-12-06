import HeaderWithBack from "@/components/ui/header-with-back"
import Navigation from "@/components/ui/navigation"
import { BookOpen, Heart, Shield, Brain, HandshakeIcon, Sparkles } from "lucide-react"

interface ChildStoriesScreenProps {
  onNavigate: (screen: string) => void
}

const stories = [
  {
    icon: Heart,
    title: "Le courage de Léa",
    desc: "Une histoire sur comment dire non quand on se sent mal à l'aise.",
    bgGradient: "from-cyan-300 to-pink-300",
  },
  {
    icon: BookOpen,
    title: "L'ami de confiance",
    desc: "Apprends à reconnaître les personnes en qui tu peux avoir confiance.",
    bgGradient: "from-yellow-300 to-yellow-500",
  },
  {
    icon: Shield,
    title: "Mon corps m'appartient",
    desc: "Une histoire importante sur le respect et les limites personnelles.",
    bgGradient: "from-purple-300 to-purple-600",
  },
  {
    icon: Brain,
    title: "Les super-émotions",
    desc: "Découvre que toutes les émotions sont normales et importantes.",
    bgGradient: "from-blue-300 to-purple-400",
  },
  {
    icon: HandshakeIcon,
    title: "Demander de l'aide",
    desc: "Pourquoi c'est toujours bien de parler à un adulte de confiance.",
    bgGradient: "from-red-300 to-pink-500",
  },
]

export default function ChildStoriesScreen({ onNavigate }: ChildStoriesScreenProps) {
  return (
    <div className="min-h-screen flex flex-col">
      <HeaderWithBack
        title="Histoires d'AMAN"
        subtitle="Des histoires qui font du bien"
        onBack={() => onNavigate("child-home")}
      />

      <div className="flex-1 p-5 pb-20 overflow-y-auto space-y-4">
        {stories.map((story, idx) => {
          const StoryIcon = story.icon
          return (
            <div
              key={idx}
              className={`bg-gradient-to-br ${story.bgGradient} rounded-2xl p-5 cursor-pointer hover:translate-x-1 transition-transform`}
            >
              <div className="flex gap-3 items-start">
                <div className="flex-shrink-0">
                  <StoryIcon size={28} className="text-gray-800" />
                </div>
                <div className="flex-1">
                  <p className="font-bold text-gray-800 mb-2">{story.title}</p>
                  <p className="text-sm text-gray-700">{story.desc}</p>
                </div>
              </div>
            </div>
          )
        })}

        <div className="bg-green-50 border-l-4 border-green-500 rounded-lg p-4 mt-4">
          <div className="flex gap-2 items-start mb-2">
            <Sparkles size={20} className="text-green-600 flex-shrink-0 mt-0.5" />
            <p className="text-green-800 text-sm font-semibold">Nouvelle histoire!</p>
          </div>
          <p className="text-green-700 text-sm">Une nouvelle histoire arrive bientôt: "Le secret qui fait peur"</p>
        </div>
      </div>

      <Navigation currentScreen="child-stories" onNavigate={onNavigate} isParent={false} />
    </div>
  )
}
