import React from 'react'
import HeroMenu from './Home//HeroMenu'
import FlashSale from './Home/FlashSale'
import Categories from './Home/Categories'
import ThisMonth from './Home/ThisMonth'
import ServiceHighlights from './Home/ServiceHighlights'
const Hero = () => {
  return (
    <div className='w-full px-5 sm:px-2 lg:px-30'>
      <HeroMenu/>
      <FlashSale/>
      <div className='w-full border-b border-gray-200 my-8 '></div>
      <Categories/>
      <div className='w-full border-b border-gray-200 my-8 '></div>
      <ThisMonth/>
      <ServiceHighlights/>
    </div>
  )
}

export default Hero
