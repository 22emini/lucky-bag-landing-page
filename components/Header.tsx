"use client"
import { Button } from "@/components/ui/button"
import Image from "next/image"
import Link from "next/link"
import { useEffect, useState } from "react"
import { Menu, X } from "lucide-react"

export default function Home() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true)
      } else {
        setIsScrolled(false)
      }
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  // Prevent background scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden"
    } else {
      document.body.style.overflow = ""
    }
  }, [mobileMenuOpen])

  return (
    <main className="min-h-screen  bg-cyan-300 relative overflow-hidden">
      {/* White gradient overlay */}
      <div className="absolute inset-0 z-0 bg-gradient-to-b from-white/70 via-white/30 to-transparent pointer-events-none" />

      {/* Page content */}
      <div className="relative z-10">
        {/* Navigation */}
        <nav 
          className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
            isScrolled 
              ? "bg-white shadow-md" 
              : "bg-transparent"
          }`}
        >
          <div className="flex items-center justify-between px-4 sm:px-6 lg:px-8 py-4 lg:py-6">
            <div className="text-2xl font-bold text-slate-900">
              <Image 
                src="/images/Frame 2.png" 
                alt="LuckyBag Logo" 
                width={120} 
                height={40}
                className="w-24 sm:w-32 lg:w-36 h-auto"
              />
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-6 lg:gap-8">
              <Link href="#" className="text-slate-900 font-medium hover:text-blue-600 transition-colors">
                Home
              </Link>
              <Link href="#" className="text-slate-900 font-medium hover:text-blue-600 transition-colors">
                About
              </Link>
              <Link href="#" className="text-slate-900 font-medium hover:text-blue-600 transition-colors">
                How It Works
              </Link>
            </div>

            {/* Desktop Download Button */}
            <Button className="hidden md:block bg-blue-600 hover:bg-blue-700 text-white px-4 lg:px-6 py-2 rounded-lg text-sm lg:text-base">
              Download
            </Button>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 text-slate-900 hover:text-blue-600 transition-colors"
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <div className="md:hidden bg-white border-t border-slate-200">
              <div className="flex flex-col px-4 py-4 space-y-4">
                <Link 
                  href="#" 
                  className="text-slate-900 font-medium hover:text-blue-600 transition-colors py-2"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Home
                </Link>
                <Link 
                  href="#" 
                  className="text-slate-900 font-medium hover:text-blue-600 transition-colors py-2"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  About
                </Link>
                <Link 
                  href="#" 
                  className="text-slate-900 font-medium hover:text-blue-600 transition-colors py-2"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  How It Works
                </Link>
                <Button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg w-full">
                  Download
                </Button>
              </div>
            </div>
          )}
        </nav>

        {/* Hero Section */}
        <div className="flex mx-16 flex-col lg:flex-row items-center justify-between px-4 sm:px-6 lg:px-16 py-24 sm:py-32 lg:py-40 gap-8 lg:gap-12">
          {/* Left Content */}
          <div className="flex-1 max-w-2xl text-center lg:text-left">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold text-slate-900 leading-tight mb-4 sm:mb-6">
              All Your Favourite Luck Games <span className="text-blue-600">- In</span>
              <br />
              <span className="text-blue-600">One Bag.</span>
            </h1>

            <p className="text-base sm:text-lg text-[#004080] mb-6 sm:mb-8 leading-relaxed px-4 lg:px-0">
              Join LuckyBag to play exciting draws, instant win challenges, and partner-powered games. Win cash, prizes,
              and bragging rights everyday.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 px-4 lg:px-0">
              <Button className="bg-blue-600 hover:bg-blue-700 text-white px-4 sm:px-6 py-3 rounded-lg font-semibold flex items-center justify-center gap-2 text-sm sm:text-base">
                <Image src="/images/vector.png" alt="Play Store" width={16} height={16} className="w-4 h-4" />
                Get It on Play Store
              </Button>
              <Button
                variant="outline"
                className="border-2 border-blue-600 text-blue-600 hover:bg-blue-50 px-5 sm:px-6 py-3 rounded-lg font-semibold bg-transparent flex items-center justify-center gap-2 text-sm sm:text-base"
              >
                <Image src="/images/vector (1).png" alt="iOS" width={16} height={16} className="w-4 h-4" />
                Coming Soon on iOS
              </Button>
            </div>
          </div>

          {/* Right Content - Phone Mockup */}
          <div className="flex-1 flex justify-center items-center w-full lg:w-auto">
            <div className="relative w-64 sm:w-80 lg:w-96">
              <Image 
                src="/images/phone.png" 
                alt="Phone Mockup" 
                width={400} 
                height={600} 
                className="relative z-10 w-full h-auto"
              />
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}