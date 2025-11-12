import { Gamepad2, Trophy, Wallet } from 'lucide-react'
import Image from 'next/image'
import React from 'react'

const ContentTwo = () => {
  return (
<div className="mb-20 mx-60 mt-28">
          <h2 className="text-4xl font-bold mb-12">
            <span className="text-blue-600">3 Easy Steps</span> <span className="text-gray-900">to Play & Win</span>
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Steps Column */}
            <div className="space-y-8">
              {/* Step 1 */}
              <div className="flex gap-6">
                <div className="flex flex-col items-center">
                  <div className="w-10 h-10 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold text-lg mb-4">
                    1
                  </div>
                  <div className="w-1 h-20 bg-blue-600"></div>
                </div>
                <div className="pt-1">
                  <div className="flex items-center gap-2 mb-2">
                    <Gamepad2 className="w-5 h-5 text-[#0050B3]" />
                    <h3 className="text-xl font-bold text-gray-900">Choose a Game</h3>
                  </div>
                  <p className="text-gray-600">Browse LuckyBag games or partner games and pick your favorite.</p>
                </div>
              </div>

              {/* Step 2 */}
              <div className="flex gap-6">
                <div className="flex flex-col items-center">
                  <div className="w-10 h-10 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold text-lg mb-4">
                    2
                  </div>
                  <div className="w-1 h-20 bg-blue-600"></div>
                </div>
                <div className="pt-1">
                  <div className="flex items-center gap-2 mb-2">
                    <Wallet className="w-5 h-5 text-[#0050B3]" />
                    <h3 className="text-xl font-bold text-gray-900">Make a Deposit</h3>
                  </div>
                  <p className="text-gray-600">Simple payment options via Paystack.</p>
                </div>
              </div>

              {/* Step 3 */}
              <div className="flex gap-6">
                <div className="flex flex-col items-center">
                  <div className="w-10 h-10 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold text-lg mb-4">
                    3
                  </div>
                </div>
                <div className="pt-1">
                  <div className="flex items-center gap-2 mb-2">
                    <Trophy className="w-5 h-5 text-[#0050B3]" />
                    <h3 className="text-xl font-bold text-gray-900">Win Cash or Prizes</h3>
                  </div>
                  <p className="text-gray-600">Instant wins paid directly to your wallet.</p>
                </div>
              </div>
            </div>

            {/* Image Column */}
            <div className="flex items-center justify-center lg:justify-end">
              <div className="relative w-full max-w-sm aspect-square  flex items-center justify-center">
                <Image
                  src="/images/Man.png"
                  alt="Excited man celebrating with phone"
                  fill
                  className="object-cover rounded-3xl"
                />
              </div>
            </div>
          </div>
          </div>
  )
}

export default ContentTwo
