import React from 'react'
import FooterContext from './FooterContext'
const Footer = () => {
  return (
    <div className='h-55 bg-black flex flex-col justify-between items-center text-white'>
      <div>
        <FooterContext/>
      </div>
      <div className='h-8 bg-amber-400 w-full flex justify-center items-center'>

      </div>
    </div>
  )
}

export default Footer