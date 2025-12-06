interface HeaderProps {
  title: string
  subtitle: string
}

export default function Header({ title, subtitle }: HeaderProps) {
  return (
    <div className="bg-gradient-to-r from-indigo-500 to-purple-600 text-white px-5 py-6 rounded-b-3xl shadow-lg">
      <h1 className="text-2xl font-bold mb-1">{title}</h1>
      <p className="text-sm opacity-90">{subtitle}</p>
    </div>
  )
}
