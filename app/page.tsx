import React from 'react'
import Navbar from './components/website/Navbar'
import Herosection from './components/website/Herosection'
import PopularTrips from './components/website/PopularTrips'
import TrophyGallery from './components/website/TrophyGallery'
import Reviews from './components/website/Reviews'
import FinalCta from './components/website/FinalCTA'
import Footer from './components/website/Footer'

function page() {
  return (
    <div>
      
      <Navbar/>
      <Herosection/>
      <PopularTrips/>
      <TrophyGallery/>
      <Reviews/>
      <FinalCta/>
      <Footer/>
    </div>
  )
}

export default page
