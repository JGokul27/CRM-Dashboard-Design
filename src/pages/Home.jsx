import React from 'react'
import Navbar from '../components/Navbar'
import Hero from '../components/Hero'
import Analytics from '../components/Analytics'
import WaitingList from '../components/WaitingList'

const Home = () => {
  return (
    <div className='bg-[#f1f4f9] min-h-screen px-4 py-6 w-full mx-auto'>
        <Navbar />
        <Hero />
        <Analytics />
        <WaitingList />
    </div>
  )
}

export default Home