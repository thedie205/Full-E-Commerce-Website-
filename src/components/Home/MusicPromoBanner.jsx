import React from 'react'
import Music from '../../../public/assets/Music.png'
import { Link } from 'react-router-dom'
const MusicPromoBanner = () => {
  return (
    <div className='w-full h-110 bg-black my-8 flex justify-between items-center px-20'>
        <div className=' flex-1 flex justify-around  flex-col gap-5 px-10 py-6 h-full'>
            <p className='text-[#00FF66] font-semibold' >Categories</p>
            <h2 className='text-white font-semibold text-5xl' >Enhance Your <br/> Music Experience</h2>
            <button className='w-40 h-10 bg-[#00FF66]'>
                <Link to='/products' className='text-white font-semibold'>Buy Now!</Link>
            </button>
        </div>
        <div className='flex-1 flex justify-center items-center w-full h-full bg-black bg-[radial-gradient(circle,rgba(255,255,255,0.25)_30%,rgba(0,0,0,1)_70%)] p-4'>
            <img src={Music} alt='Music' className='w-full h-full object-contain'/>
        </div>
    </div>
  )
}

export default MusicPromoBanner