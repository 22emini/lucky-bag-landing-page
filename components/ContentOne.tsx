import { Ticket, Gamepad2, Trophy } from "lucide-react"

export default function ContentOne() {
  return (
    <div className="min-h-screen  bg-sky-100 flex items-center justify-center">
      <div className="w-full max-w-6xl px-4 py-20">
        {/* Header Section */}
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold text-blue-600 mb-4 text-balance">One App. Endless Wins.</h1>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto text-balance">
            LuckyBag offers both in-house games (raffle, predict & win, lottery) and integrated 3rd-party mini games -
            all accessible via the mobile app.
          </p>
        </div>

        {/* Cards Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* LuckyBag Draws Card */}
          <div className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-center gap-3 mb-4">
              <Trophy className="w-6 h-6 text-blue-600" />
              <h2 className="text-2xl font-bold text-gray-900">LuckyBag Draws</h2>
            </div>
            <p className="text-gray-700 leading-relaxed">
              Exclusive in-house games with transparent draws, instant wins, and weekly jackpots designed for maximum
              excitement.
            </p>
          </div>

          {/* Partner Games Card */}
          <div className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-center gap-3 mb-4">
              <Gamepad2 className="w-6 h-6 text-blue-600" />
              <h2 className="text-2xl font-bold text-gray-900">Partner Games</h2>
            </div>
            <p className="text-gray-700 leading-relaxed">
              Integrated mini-games from trusted gaming partners, all playable within LuckyBag for an all-in-one
              experience
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
