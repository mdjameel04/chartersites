import React from 'react'
import Navbar from './components/website/Navbar'
import Herosection from './components/website/Herosection'
import PopularTrips from './components/website/PopularTrips'
import TrophyGallery from './components/website/TrophyGallery'

function page() {
  return (
    <div>
      
      <Navbar/>
      <Herosection/>
      <PopularTrips/>
      <TrophyGallery/>
    </div>
  )
}

export default page
