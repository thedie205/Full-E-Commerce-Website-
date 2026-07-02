import React from 'react'
import Qrcode from '../../public/assets/Qrcode.png'
import googlepaly from '../../public/assets/googlepaly.png'
import apple from '../../public/assets/apple.png'
const DownloadApp = () => {
  return (
    <div className='flex flex-col gap-2'>
      <h3 className='text-md font-medium'>Download App</h3>
      <p className='text-xs text-[#FAFAFA]/70'>Save $3 with App New User Only</p>
      <div className='flex gap-2'>
        <img src={Qrcode} alt='Qrcode' className='w-20 h-20'/>
        <div className='flex flex-col items-center justify-center gap-3'>
          <img src={googlepaly} alt='googlepaly' className='w-20 h-8 cursor-pointer'/>
          <img src={apple} alt='apple' className='w-20 h-8 cursor-pointer'/>
        </div>
      </div>
    </div>
  )
}

export default DownloadApp
