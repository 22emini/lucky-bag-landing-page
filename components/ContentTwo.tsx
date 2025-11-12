import { Gamepad2, Trophy, Wallet } from 'lucide-react'
import Image from 'next/image'
import React from 'react'

const ContentTwo = () => {
  return (
    <div className="mb-12 sm:mb-16 md:mb-20 mx-4 sm:mx-8 md:mx-16 lg:mx-32 xl:mx-60 mt-16 sm:mt-20 md:mt-24 lg:mt-28">
      <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-8 sm:mb-10 md:mb-12 text-center lg:text-left">
        <span className="text-blue-600">3 Easy Steps</span>{' '}
        <span className="text-gray-900">to Play & Win</span>
      </h2>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12">
        {/* Steps Column */}
        <div className="space-y-6 sm:space-y-8">
          {/* Step 1 */}
          <div className="flex gap-4 sm:gap-6">
            <div className="flex flex-col items-center flex-shrink-0">
              <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold text-base sm:text-lg mb-3 sm:mb-4">
                1
              </div>
              <div className="w-1 h-16 sm:h-20 bg-blue-600"></div>
            </div>
            <div className="pt-1">
              <div className="flex items-center gap-2 mb-2">
                <Gamepad2 className="w-4 h-4 sm:w-5 sm:h-5 text-[#0050B3]" />
                <h3 className="text-lg sm:text-xl font-bold text-gray-900">Choose a Game</h3>
              </div>
              <p className="text-sm sm:text-base text-gray-600">
                Browse LuckyBag games or partner games and pick your favorite.
              </p>
            </div>
          </div>

          {/* Step 2 */}
          <div className="flex gap-4 sm:gap-6">
            <div className="flex flex-col items-center flex-shrink-0">
              <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold text-base sm:text-lg mb-3 sm:mb-4">
                2
              </div>
              <div className="w-1 h-16 sm:h-20 bg-blue-600"></div>
            </div>
            <div className="pt-1">
              <div className="flex items-center gap-2 mb-2">
                <Wallet className="w-4 h-4 sm:w-5 sm:h-5 text-[#0050B3]" />
                <h3 className="text-lg sm:text-xl font-bold text-gray-900">Make a Deposit</h3>
              </div>
              <p className="text-sm sm:text-base text-gray-600">
                Simple payment options via Paystack.
              </p>
            </div>
          </div>

          {/* Step 3 */}
          <div className="flex gap-4 sm:gap-6">
            <div className="flex flex-col items-center flex-shrink-0">
              <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold text-base sm:text-lg mb-3 sm:mb-4">
                3
              </div>
            </div>
            <div className="pt-1">
              <div className="flex items-center gap-2 mb-2">
                <Trophy className="w-4 h-4 sm:w-5 sm:h-5 text-[#0050B3]" />
                <h3 className="text-lg sm:text-xl font-bold text-gray-900">Win Cash or Prizes</h3>
              </div>
              <p className="text-sm sm:text-base text-gray-600">
                Instant wins paid directly to your wallet.
              </p>
            </div>
          </div>
        </div>

        {/* Image Column */}
        <div className="flex items-center justify-center lg:justify-end mt-8 lg:mt-0">
          <div className="relative w-full max-w-xs sm:max-w-sm aspect-square flex items-center justify-center">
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