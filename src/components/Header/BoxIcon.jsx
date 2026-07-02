import React from 'react'
import BoxSearch from './BoxSearch'
import HeartIcon from './HeartIcon'
import CartIcon from './CartIcon'
const BoxIcon = () => {
  return (
    <div className='flex items-center gap-3'>
        <BoxSearch/>
        <HeartIcon/>
        <CartIcon/>
    </div>
  )
}

export default BoxIcon
