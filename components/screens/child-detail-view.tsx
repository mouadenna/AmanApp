"use client"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  RadarChart,
  Radar,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Cell,
} from "recharts"
import {
  Heart,
  TrendingUp,
  MessageSquare,
  AlertCircle,
  Lightbulb,
  Settings,
  Calendar,
  Clock,
  ArrowLeft,
} from "lucide-react"

interface ChildDetailViewProps {
  childName: string
  childAge: number
  onBack: () => void
}

export default function ChildDetailView({ childName, childAge, onBack }: ChildDetailViewProps) {
  // Mock data for the child
  const emotionalTrend = [
    { day: "Mon", happy: 8, sad: 2, anxious: 1 },
    { day: "Tue", happy: 9, sad: 1, anxious: 1 },
    { day: "Wed", happy: 7, sad: 2, anxious: 2 },
    { day: "Thu", happy: 10, sad: 1, anxious: 1 },
    { day: "Fri", happy: 11, sad: 1, anxious: 1 },
    { day: "Sat", happy: 12, sad: 1, anxious: 1 },
    { day: "Sun", happy: 10, sad: 1, anxious: 1 },
  ]

  const recentInsights = [
    {
      date: "Today",
      insight: "Your child shared positive feelings about their school day.",
      mood: "happy",
    },
    {
      date: "Yesterday",
      insight: "Noticed some concern around social interactions. Consider gentle check-in.",
      mood: "anxious",
    },
    {
      date: "2 days ago",
      insight: "Expressed excitement about upcoming weekend plans.",
      mood: "happy",
    },
  ]

  const suggestions = [
    {
      title: "Have a regular check-in",
      description: "Schedule a weekly conversation about their week and feelings.",
      icon: MessageSquare,
    },
    {
      title: "Validate their emotions",
      description: "Let them know their feelings are important and valid.",
      icon: Heart,
    },
    {
      title: "Active listening",
      description: "Listen without judgment and ask clarifying questions.",
      icon: Lightbulb,
    },
  ]

  const engagementData = [
    { time: "Morning", engagement: 65 },
    { time: "Afternoon", engagement: 85 },
    { time: "Evening", engagement: 75 },
    { time: "Night", engagement: 45 },
  ]

  const emotionalPatterns = [
    { emotion: "Happy", value: 85 },
    { emotion: "Calm", value: 70 },
    { emotion: "Excited", value: 60 },
    { emotion: "Anxious", value: 30 },
    { emotion: "Sad", value: 20 },
  ]

  const monthlyProgress = [
    { week: "Week 1", progress: 65 },
    { week: "Week 2", progress: 72 },
    { week: "Week 3", progress: 78 },
    { week: "Week 4", progress: 85 },
  ]

  const activityTimeline = [
    { time: "9:00 AM", activity: "Morning check-in", type: "chat" },
    { time: "2:30 PM", activity: "After school conversation", type: "chat" },
    { time: "6:00 PM", activity: "Evening reflection", type: "insight" },
    { time: "8:00 PM", activity: "Bedtime thoughts", type: "chat" },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-secondary/5">
      {/* Header */}
      <header className="border-b border-border/40 bg-background/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <Button variant="ghost" size="icon" onClick={onBack}>
              <ArrowLeft className="w-5 h-5" />
            </Button>
            <div>
              <h1 className="font-bold text-foreground">{childName}'s Insights</h1>
              <p className="text-xs text-muted-foreground">Age {childAge} • Weekly Overview</p>
            </div>
          </div>
          <Button variant="ghost" size="icon">
            <Settings className="w-4 h-4" />
          </Button>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-4 py-8 space-y-8">
        {/* Welcome Section */}
        <div className="space-y-2">
          <h2 className="text-3xl font-bold text-foreground">Overview</h2>
          <p className="text-muted-foreground">
            Here's how {childName} has been feeling this week. These insights help you support them better.
          </p>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card className="p-6 border border-border/40">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Overall Mood</p>
                <p className="text-3xl font-bold text-primary mt-1">Positive</p>
              </div>
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                <Heart className="w-6 h-6 text-primary" />
              </div>
            </div>
          </Card>
          <Card className="p-6 border border-border/40">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-muted-foreground">This Week</p>
                <p className="text-3xl font-bold text-accent mt-1">
                  {activityTimeline.filter((item) => item.type === "chat").length * 5} interactions
                </p>
              </div>
              <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center">
                <MessageSquare className="w-6 h-6 text-accent" />
              </div>
            </div>
          </Card>
          <Card className="p-6 border border-border/40">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Trend</p>
                <p className="text-3xl font-bold text-secondary mt-1">Improving</p>
              </div>
              <div className="w-12 h-12 rounded-full bg-secondary/10 flex items-center justify-center">
                <TrendingUp className="w-6 h-6 text-secondary" />
              </div>
            </div>
          </Card>
        </div>

        {/* Graphical Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Engagement by Time */}
          <Card className="p-6 border border-border/40">
            <div className="flex items-center gap-2 mb-4">
              <Clock className="w-5 h-5 text-primary" />
              <h3 className="font-semibold text-foreground">Engagement by Time</h3>
            </div>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={engagementData}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                <XAxis dataKey="time" stroke="var(--color-muted-foreground)" style={{ fontSize: "12px" }} />
                <YAxis stroke="var(--color-muted-foreground)" style={{ fontSize: "12px" }} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "var(--color-card)",
                    border: "1px solid var(--color-border)",
                    borderRadius: "8px",
                  }}
                />
                <Bar dataKey="engagement" fill="#f97316" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </Card>

          {/* Emotional Patterns */}
          <Card className="p-6 border border-border/40">
            <div className="flex items-center gap-2 mb-4">
              <Heart className="w-5 h-5 text-primary" />
              <h3 className="font-semibold text-foreground">Emotional Patterns</h3>
            </div>
            <ResponsiveContainer width="100%" height={250}>
              <RadarChart data={emotionalPatterns}>
                <PolarGrid stroke="var(--color-border)" />
                <PolarAngleAxis dataKey="emotion" stroke="var(--color-muted-foreground)" style={{ fontSize: "12px" }} />
                <PolarRadiusAxis angle={90} domain={[0, 100]} stroke="var(--color-muted-foreground)" />
                <Radar name="Emotions" dataKey="value" stroke="#f97316" fill="#f97316" fillOpacity={0.6} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "var(--color-card)",
                    border: "1px solid var(--color-border)",
                    borderRadius: "8px",
                  }}
                />
              </RadarChart>
            </ResponsiveContainer>
          </Card>
        </div>

        {/* Monthly Progress */}
        <Card className="p-6 border border-border/40">
          <div className="flex items-center gap-2 mb-4">
            <Calendar className="w-5 h-5 text-primary" />
            <h3 className="font-semibold text-foreground">Monthly Progress</h3>
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={monthlyProgress}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
              <XAxis dataKey="week" stroke="var(--color-muted-foreground)" style={{ fontSize: "12px" }} />
              <YAxis domain={[0, 100]} stroke="var(--color-muted-foreground)" style={{ fontSize: "12px" }} />
              <Tooltip
                contentStyle={{
                  backgroundColor: "var(--color-card)",
                  border: "1px solid var(--color-border)",
                  borderRadius: "8px",
                }}
                formatter={(value) => `${value}%`}
              />
              <Bar dataKey="progress" fill="#10b981" radius={[8, 8, 0, 0]}>
                {monthlyProgress.map((entry, index) => (
                  <Cell
                    key={`cell-${index}`}
                    fill={entry.progress >= 80 ? "#10b981" : entry.progress >= 70 ? "#f59e0b" : "#f97316"}
                  />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </Card>

        {/* Activity Timeline */}
        <Card className="p-6 border border-border/40">
          <div className="flex items-center gap-2 mb-4">
            <Clock className="w-5 h-5 text-primary" />
            <h3 className="font-semibold text-foreground">Today's Activity Timeline</h3>
          </div>
          <div className="space-y-4">
            {activityTimeline.map((item, idx) => (
              <div key={idx} className="flex gap-4">
                <div className="flex flex-col items-center">
                  <div className={`w-3 h-3 rounded-full ${item.type === "chat" ? "bg-primary" : "bg-accent"}`} />
                  {idx < activityTimeline.length - 1 && <div className="w-0.5 h-full bg-border mt-1" />}
                </div>
                <div className="flex-1 pb-4">
                  <div className="flex justify-between items-start">
                    <div>
                      <p className="font-medium text-foreground">{item.activity}</p>
                      <p className="text-xs text-muted-foreground mt-1 capitalize">{item.type}</p>
                    </div>
                    <span className="text-xs text-muted-foreground">{item.time}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Recent Insights */}
        <Card className="p-6 border border-border/40">
          <h3 className="font-semibold text-foreground mb-4">Recent Emotional Insights</h3>
          <div className="space-y-3">
            {recentInsights.map((item, idx) => (
              <div key={idx} className="p-4 bg-card/50 rounded-lg border border-border/20 space-y-2">
                <div className="flex justify-between items-start">
                  <p className="text-sm font-medium text-foreground">{item.insight}</p>
                  <span className="text-xs text-muted-foreground">{item.date}</span>
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Emotional Trend */}
        <Card className="p-6 border border-border/40">
          <h3 className="font-semibold text-foreground mb-4">Emotional Trend (This Week)</h3>
          <ResponsiveContainer width="100%" height={350}>
            <LineChart data={emotionalTrend} margin={{ top: 5, right: 30, left: 0, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
              <XAxis dataKey="day" stroke="var(--color-muted-foreground)" style={{ fontSize: "12px" }} />
              <YAxis
                stroke="var(--color-muted-foreground)"
                style={{ fontSize: "12px" }}
                label={{ value: "Interactions", angle: -90, position: "insideLeft" }}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: "var(--color-card)",
                  border: "1px solid var(--color-border)",
                  borderRadius: "8px",
                  padding: "12px",
                }}
                formatter={(value) => value}
                labelStyle={{ color: "var(--color-foreground)" }}
              />
              <Line
                type="monotone"
                dataKey="happy"
                stroke="#f97316"
                strokeWidth={3}
                dot={{ fill: "#f97316", r: 4 }}
                activeDot={{ r: 6 }}
                name="Happy"
              />
              <Line
                type="monotone"
                dataKey="sad"
                stroke="#6366f1"
                strokeWidth={3}
                dot={{ fill: "#6366f1", r: 4 }}
                activeDot={{ r: 6 }}
                name="Sad"
              />
              <Line
                type="monotone"
                dataKey="anxious"
                stroke="#f59e0b"
                strokeWidth={3}
                dot={{ fill: "#f59e0b", r: 4 }}
                activeDot={{ r: 6 }}
                name="Anxious"
              />
            </LineChart>
          </ResponsiveContainer>
          <div className="flex gap-6 justify-center mt-4 text-sm">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-[#f97316]" />
              <span className="text-muted-foreground">Happy</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-[#6366f1]" />
              <span className="text-muted-foreground">Sad</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-[#f59e0b]" />
              <span className="text-muted-foreground">Anxious</span>
            </div>
          </div>
        </Card>

        {/* Recommendations */}
        <Card className="p-6 border border-border/40 bg-gradient-to-br from-primary/5 to-accent/5">
          <div className="flex items-start gap-3 mb-4">
            <Lightbulb className="w-5 h-5 text-primary flex-shrink-0 mt-1" />
            <h3 className="font-semibold text-foreground">Ways to Support {childName}</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {suggestions.map((suggestion, idx) => {
              const Icon = suggestion.icon
              return (
                <div key={idx} className="space-y-2">
                  <div className="flex items-center gap-2">
                    <Icon className="w-4 h-4 text-primary" />
                    <p className="font-medium text-foreground">{suggestion.title}</p>
                  </div>
                  <p className="text-sm text-muted-foreground">{suggestion.description}</p>
                </div>
              )
            })}
          </div>
        </Card>

        {/* Privacy Notice */}
        <div className="bg-accent/10 border border-accent/30 rounded-lg px-4 py-3 flex gap-3 items-start">
          <AlertCircle className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
          <div className="text-sm text-foreground space-y-1">
            <p className="font-medium">Privacy & Trust</p>
            <p className="text-muted-foreground">
              We respect {childName}'s privacy. Conversations are used only to generate insights. Your child knows you
              have access to this dashboard.
            </p>
          </div>
        </div>
      </main>
    </div>
  )
}
