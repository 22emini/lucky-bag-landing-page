import { Check, CheckCircle, Shield } from 'lucide-react'
import Image from 'next/image'
import React from 'react'

const Footer = () => {
  return (
    <div>
      <div className="w-full bg-sky-100 py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <Shield className="w-16 h-16 text-blue-600 mx-auto mb-6" strokeWidth={1.5} />
          <h2 className="text-4xl font-bold text-blue-600 mb-4">Fairness You Can Trust</h2>
          <p className="text-gray-700 text-lg mb-8 leading-relaxed max-w-2xl mx-auto">
            Every draw uses a certified Random Number Generator (RNG) for complete transparency. Your wallet is
            BVN-verified and fully protected. We're committed to responsible gaming and player safety.
          </p>
          <div className="flex flex-wrap justify-center gap-8">
            <div className="flex items-center gap-2">
              <Check className="w-5 h-5 text-[#34C759]" />
              <span className="text-blue-600 font-semibold">RNG Certified</span>
            </div>
            <div className="flex items-center gap-2">
              <Check  className="w-5 h-5 text-[#34C759]" />
              <span className="text-blue-600 font-semibold">BVN Verified</span>
            </div>
            <div className="flex items-center gap-2">
              <Check className="w-5 h-5 text-[#34C759]" />
              <span className="text-blue-600 font-semibold">Instant Payouts</span>
            </div>
          </div>
        </div>
      </div>

      <footer className="w-full bg-blue-900 text-white py-12 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8 mb-8">
            <div className="text-2xl font-bold">
              <Image src="/images/Frame 2 (3).png" alt="LuckyBag Logo" width={150} height={50} />
            </div>
            <nav className="flex gap-6">
              <a href="#" className="hover:text-blue-300 transition-colors">
                Home
              </a>
              <a href="#" className="hover:text-blue-300 transition-colors">
                About
              </a>
              <a href="#" className="hover:text-blue-300 transition-colors">
                How it Works
              </a>
            </nav>
            <button className="bg-sky-300 text-blue-900 px-6 py-2 rounded-lg font-semibold hover:bg-sky-200 transition-colors">
              Download
            </button>
          </div>

          <div className="border-t border-blue-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-blue-200 text-sm">© 2025 Ruby Prospect. All rights reserved.</p>
            <div className="flex gap-4">
              <a href="#" className="text-blue-200 hover:text-white transition-colors" aria-label="Twitter">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2s9 5 20 5a9.5 9.5 0 00-9-5.5c4.75 2.25 7-7 7-7z"></path>
                </svg>
              </a>
              <a href="#" className="text-blue-200 hover:text-white transition-colors" aria-label="Instagram">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" fill="rgb(30, 41, 82)"></path>
                  <circle cx="17.5" cy="6.5" r="1.5" fill="rgb(30, 41, 82)"></circle>
                </svg>
              </a>
              <a href="#" className="text-blue-200 hover:text-white transition-colors" aria-label="Facebook">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M18 2h-3a6 6 0 0 0-6 6v3H2v4h7v8h4v-8h3l1-4h-4V8a2 2 0 0 1 2-2h3z"></path>
                </svg>
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default Footer
