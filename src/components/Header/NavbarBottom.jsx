import React from 'react'
import Logo from './Logo'
import MenuLink from './MenuLink'
import BoxIcon from './BoxIcon'
const NavbarBottom = () => {
  return (
    <div className='w-full h-18 border-b border-gray-200 flex items-center justify-between px-5 sm:px-2 lg:px-30'>
        <Logo />
        <MenuLink/>
        <BoxIcon/>
    </div>
  )
}

export default NavbarBottom