import React from 'react'
import Navbar from '../components/website/Navbar'


type Props ={
    params: Promise<{
        slug : string
    }>
}
export const instant = false

export async function BusinessPage({params}:Props) {
    const {slug} = await params
  return (
    <main className='text-black'>
       <Navbar />
    </main>
  )
}

export default BusinessPage
