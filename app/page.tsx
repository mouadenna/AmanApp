"use client"

import { useState } from "react"
import WelcomeScreen from "@/components/screens/welcome-screen"
import ParentLoginScreen from "@/components/screens/parent-login-screen"
import ParentSignupScreen from "@/components/screens/parent-signup-screen"
import ParentDashboard from "@/components/screens/parent-dashboard"
import ChildHomeScreen from "@/components/screens/child-home-screen"
import ChildGamesScreen from "@/components/screens/child-games-screen"
import ChildStoriesScreen from "@/components/screens/child-stories-screen"
import ChildActivitiesScreen from "@/components/screens/child-activities-screen"
import ChildChatScreen from "@/components/screens/child-chat-screen"
import ChildSettingsScreen from "@/components/screens/child-settings-screen"
import CreateChildScreen from "@/components/screens/create-child-screen"
import NotificationsScreen from "@/components/screens/notifications-screen"
import LegalTabsScreen from "@/components/screens/legal-tabs-screen"

type ScreenType =
  | "welcome-screen"
  | "parent-login"
  | "parent-signup"
  | "parent-dashboard"
  | "child-home"
  | "child-games"
  | "child-stories"
  | "child-activities"
  | "child-chat"
  | "child-settings"
  | "create-child"
  | "notifications"
  | "legal-tabs"

export default function Home() {
  const [currentScreen, setCurrentScreen] = useState<ScreenType>("welcome-screen")

  const renderScreen = () => {
    switch (currentScreen) {
      case "welcome-screen":
        return <WelcomeScreen onNavigate={setCurrentScreen} />
      case "parent-login":
        return <ParentLoginScreen onNavigate={setCurrentScreen} />
      case "parent-signup":
        return <ParentSignupScreen onNavigate={setCurrentScreen} />
      case "parent-dashboard":
        return <ParentDashboard onNavigate={setCurrentScreen} />
      case "child-home":
        return <ChildHomeScreen onNavigate={setCurrentScreen} />
      case "child-games":
        return <ChildGamesScreen onNavigate={setCurrentScreen} />
      case "child-stories":
        return <ChildStoriesScreen onNavigate={setCurrentScreen} />
      case "child-activities":
        return <ChildActivitiesScreen onNavigate={setCurrentScreen} />
      case "child-chat":
        return <ChildChatScreen onNavigate={setCurrentScreen} />
      case "child-settings":
        return <ChildSettingsScreen onNavigate={setCurrentScreen} />
      case "create-child":
        return <CreateChildScreen onNavigate={setCurrentScreen} />
      case "notifications":
        return <NotificationsScreen onNavigate={setCurrentScreen} />
      case "legal-tabs":
        return <LegalTabsScreen onNavigate={setCurrentScreen} />
      default:
        return <WelcomeScreen onNavigate={setCurrentScreen} />
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-500 via-purple-600 to-purple-700 flex items-center justify-center p-4">
      <div className="w-full max-w-[420px] bg-white rounded-lg shadow-2xl overflow-hidden">{renderScreen()}</div>
    </div>
  )
}
