import { TbTruckDelivery } from 'react-icons/tb'
import { GiReturnArrow } from 'react-icons/gi'

const DeliveryInfo = () => {
  return (
    <div className="flex flex-col gap-3 my-6">
      <div className="w-full max-w-sm min-h-[64px] px-3 flex items-center gap-4 border border-gray-300 rounded-sm">
        <TbTruckDelivery size={24} />
        <div>
          <h3 className="text-[11px] font-semibold">Free Delivery</h3>
          <p className="text-[9px] text-gray-600">Enter your postal code for delivery availability</p>
        </div>
      </div>

      <div className="w-full max-w-sm min-h-[64px] px-3 flex items-center gap-4 border border-gray-300 rounded-sm">
        <GiReturnArrow size={24} />
        <div>
          <h3 className="text-[11px] font-semibold">Return Delivery</h3>
          <p className="text-[9px] text-gray-600">Free 30 days delivery returns. Details</p>
        </div>
      </div>
    </div>
  )
}

export default DeliveryInfo