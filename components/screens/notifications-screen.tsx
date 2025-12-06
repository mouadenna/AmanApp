import HeaderWithBack from "@/components/ui/header-with-back"

interface NotificationsScreenProps {
  onNavigate: (screen: string) => void
}

const notifications = [
  {
    type: "low",
    title: "Sara - État positif",
    time: "Il y a 2h",
    message: "Sara a partagé qu'elle se sent heureuse aujourd'hui après avoir joué avec AMAN.",
  },
  {
    type: "medium",
    title: "Ahmed - État neutre",
    time: "Hier",
    message: "Ahmed semble avoir des émotions mitigées. AMAN recommande une discussion.",
  },
  {
    type: "high",
    title: "Sara - Alerte important",
    time: "Il y a 3 jours",
    message: "Sara a exprimé un malaise lors d'une conversation. Attention recommandée.",
  },
]

export default function NotificationsScreen({ onNavigate }: NotificationsScreenProps) {
  const getNotificationStyles = (type: string) => {
    switch (type) {
      case "low":
        return "border-l-4 border-green-500 bg-green-50"
      case "medium":
        return "border-l-4 border-yellow-500 bg-yellow-50"
      case "high":
        return "border-l-4 border-red-500 bg-red-50"
      default:
        return ""
    }
  }

  return (
    <div className="min-h-screen flex flex-col">
      <HeaderWithBack
        title="Notifications"
        subtitle="Alertes et états émotionnels"
        onBack={() => onNavigate("parent-dashboard")}
      />

      <div className="flex-1 p-5 pb-6 overflow-y-auto space-y-4">
        {notifications.map((notif, idx) => (
          <div key={idx} className={`bg-white rounded-lg p-4 ${getNotificationStyles(notif.type)}`}>
            <div className="flex justify-between items-start mb-2">
              <h3 className="font-bold text-gray-800">{notif.title}</h3>
              <span className="text-xs text-gray-600">{notif.time}</span>
            </div>
            <p className="text-sm text-gray-700 mb-3">{notif.message}</p>
            <button className="bg-white border-2 border-indigo-500 text-indigo-500 px-4 py-2 rounded-lg text-sm font-semibold hover:bg-indigo-50 transition-colors">
              {notif.type === "high" ? "Ressources d'aide" : "Voir détails"}
            </button>
          </div>
        ))}

        <div className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-lg p-4 border-l-4 border-indigo-500">
          <h3 className="font-bold text-indigo-700 mb-2">💡 Conseil du jour</h3>
          <p className="text-sm text-indigo-600">
            Prenez 10 minutes chaque jour pour discuter avec votre enfant de ses émotions et expériences en ligne.
          </p>
        </div>
      </div>
    </div>
  )
}
