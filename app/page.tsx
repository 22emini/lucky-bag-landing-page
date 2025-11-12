import ContentOne from '@/components/ContentOne'
import ContentTwo from '@/components/ContentTwo'
import Footer from '@/components/Footer'
import Home from '@/components/Header'
import { Content } from 'next/font/google'
import React from 'react'

const page = () => {
  return (
    <div className="">
      <Home />
      <ContentOne />
      <ContentTwo />
      <Footer />
      
    </div>
  )
}

export default page