import React from 'react'
import { TbTruckDelivery } from "react-icons/tb";
import { RiCustomerServiceLine } from "react-icons/ri";
import { HiOutlineShieldCheck } from "react-icons/hi2";

const ServiceHighlights = () => {
  return (
    <div className='flex flex-col sm:flex-row gap-10 items-center justify-between my-16'>
        <div className='flex flex-col items-center justify-center gap-2 cursor-pointer '>
            <TbTruckDelivery size={35} className='w-15 h-15 p-2 text-white rounded-full bg-black border-8 border-[#aaa]' />
            <h1 className='text-sm font-semibold'>MONEY BACK GUARANTEE</h1>
            <p className='text-xs'>We reurn money within 30 days</p>
        </div>
        <div className='flex flex-col items-center justify-center gap-2 cursor-pointer '>
            <RiCustomerServiceLine size={35} className='w-15 h-15 p-2 text-white rounded-full bg-black border-8 border-[#aaa]' />
            <h1 className='text-sm font-semibold'>24/7 CUSTOMER SERVICE</h1>
            <p className='text-xs'>Friendly 24/7 customer support</p>
        </div>
        <div className='flex flex-col items-center justify-center gap-2 cursor-pointer '>
            <HiOutlineShieldCheck size={35} className='w-15 h-15 p-2 text-white rounded-full bg-black border-8 border-[#aaa]' />
            <h1 className='text-sm font-semibold'>MONEY BACK GUARANTEE</h1>
            <p className='text-xs'>We reurn money within 30 days</p>
        </div>
    </div>
  )
}

export default ServiceHighlights
