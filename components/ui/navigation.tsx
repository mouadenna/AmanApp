"use client"

import { Home, Gamepad2, MessageCircle, Settings, Bell, Users } from "lucide-react"

interface NavigationProps {
  currentScreen: string
  onNavigate: (screen: string) => void
  isParent: boolean
}

export default function Navigation({ currentScreen, onNavigate, isParent }: NavigationProps) {
  if (isParent) {
    return (
      <div className="fixed bottom-0 left-0 right-0 max-w-[420px] mx-auto bg-white border-t border-gray-200 flex justify-around py-3 px-4">
        <button
          onClick={() => onNavigate("parent-dashboard")}
          className={`p-3 rounded-xl transition-all ${
            currentScreen === "parent-dashboard"
              ? "bg-gradient-to-r from-indigo-500 to-purple-600 scale-110"
              : "hover:bg-gray-100"
          }`}
        >
          <Home size={24} className={currentScreen === "parent-dashboard" ? "text-white" : "text-gray-600"} />
        </button>
        <button
          onClick={() => onNavigate("notifications")}
          className={`p-3 rounded-xl transition-all ${
            currentScreen === "notifications"
              ? "bg-gradient-to-r from-indigo-500 to-purple-600 scale-110"
              : "hover:bg-gray-100"
          }`}
        >
          <Bell size={24} className={currentScreen === "notifications" ? "text-white" : "text-gray-600"} />
        </button>
        <button
          onClick={() => onNavigate("create-child")}
          className={`p-3 rounded-xl transition-all ${
            currentScreen === "create-child"
              ? "bg-gradient-to-r from-indigo-500 to-purple-600 scale-110"
              : "hover:bg-gray-100"
          }`}
        >
          <Users size={24} className={currentScreen === "create-child" ? "text-white" : "text-gray-600"} />
        </button>
      </div>
    )
  }

  return (
    <div className="fixed bottom-0 left-0 right-0 max-w-[420px] mx-auto bg-white border-t border-gray-200 flex justify-around py-3 px-4">
      <button
        onClick={() => onNavigate("child-home")}
        className={`p-3 rounded-xl transition-all ${
          currentScreen === "child-home"
            ? "bg-gradient-to-r from-indigo-500 to-purple-600 scale-110"
            : "hover:bg-gray-100"
        }`}
      >
        <Home size={24} className={currentScreen === "child-home" ? "text-white" : "text-gray-600"} />
      </button>
      <button
        onClick={() => onNavigate("child-games")}
        className={`p-3 rounded-xl transition-all ${
          currentScreen === "child-games"
            ? "bg-gradient-to-r from-indigo-500 to-purple-600 scale-110"
            : "hover:bg-gray-100"
        }`}
      >
        <Gamepad2 size={24} className={currentScreen === "child-games" ? "text-white" : "text-gray-600"} />
      </button>
      <button
        onClick={() => onNavigate("child-chat")}
        className={`p-3 rounded-xl transition-all ${
          currentScreen === "child-chat"
            ? "bg-gradient-to-r from-indigo-500 to-purple-600 scale-110"
            : "hover:bg-gray-100"
        }`}
      >
        <MessageCircle size={24} className={currentScreen === "child-chat" ? "text-white" : "text-gray-600"} />
      </button>
      <button
        onClick={() => onNavigate("child-settings")}
        className={`p-3 rounded-xl transition-all ${
          currentScreen === "child-settings"
            ? "bg-gradient-to-r from-indigo-500 to-purple-600 scale-110"
            : "hover:bg-gray-100"
        }`}
      >
        <Settings size={24} className={currentScreen === "child-settings" ? "text-white" : "text-gray-600"} />
      </button>
    </div>
  )
}
