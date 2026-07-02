import React from 'react'
import ThisMonthHeader from './ThisMonthHeader'
import { Link } from 'react-router-dom'
import ThisMonthProduct from './ThisMonthProduct'
const ThisMonth = () => {
  return (
    <div>
        <ThisMonthHeader/>
        <div className='flex items-center justify-between w-full'>
            <h1 className='text-2xl font-semibold my-6'>Best Selling Products</h1>
            <Link to='/products' className='text-[#fff] font-medium  flex items-center justify-center w-32 h-10 bg-[#DB4444]'>View All</Link>
        </div>
        <ThisMonthProduct/>
    </div>
  )
}

export default ThisMonth
