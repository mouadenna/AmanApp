// Central icon component library for the AMAN app
import {
  Home,
  Gamepad2,
  MessageCircle,
  Settings,
  Bell,
  Users,
  Shield,
  Scale,
  ClipboardList,
  Smile,
  Meh,
  Frown,
  AlertCircle,
  Heart,
  Sparkles,
  TrendingUp,
  Lightbulb,
  Bookmark,
  PenTool,
  BookOpen,
  Palette,
  Brain,
  HandshakeIcon,
  Trophy,
  Star,
  Zap,
} from "lucide-react"

export const IconLibrary = {
  // Navigation icons
  home: Home,
  games: Gamepad2,
  chat: MessageCircle,
  settings: Settings,
  notifications: Bell,
  users: Users,

  // Emotion icons
  happy: Smile,
  neutral: Meh,
  sad: Frown,
  anxious: AlertCircle,

  // Activity icons
  shield: Shield,
  scale: Scale,
  clipboard: ClipboardList,
  heart: Heart,
  sparkles: Sparkles,
  trending: TrendingUp,
  lightbulb: Lightbulb,

  // Content icons
  book: BookOpen,
  palette: Palette,
  brain: Brain,
  handshake: HandshakeIcon,
  trophy: Trophy,
  star: Star,
  zap: Zap,
  pen: PenTool,
  bookmark: Bookmark,
}

export type IconName = keyof typeof IconLibrary

interface IconProps {
  name: IconName
  size?: number
  className?: string
}

export function Icon({ name, size = 24, className = "" }: IconProps) {
  const IconComponent = IconLibrary[name]
  return <IconComponent size={size} className={className} />
}
