// ContactInfoCard.jsx
import { IoCallOutline } from 'react-icons/io5'
import { MdOutlineEmail } from 'react-icons/md'

const ContactInfoCard = () => {
  return (
    <div className="bg-white rounded shadow-sm p-6 w-full">
      {/* Call section */}
      <div>
        <div className="flex items-center gap-3 mb-4">
          <div className="w-9 h-9 flex items-center justify-center bg-[#DB4444] text-white rounded-full">
            <IoCallOutline size={18} />
          </div>
          <p className="text-sm font-medium">Call To Us</p>
        </div>
        <p className="text-sm mb-4 text-black/80">We are available 24/7, 7 days a week.</p>
        <p className="text-xs text-black/80">Phone: +8801611112222</p>
      </div>

      <hr className="my-8 border-gray-200" />

      {/* Email section */}
      <div>
        <div className="flex items-center gap-3 mb-4">
          <div className="w-9 h-9 flex items-center justify-center bg-[#DB4444] text-white rounded-full">
            <MdOutlineEmail size={18} />
          </div>
          <p className="text-sm font-medium">Write To Us</p>
        </div>
        <p className="text-sm mb-4 text-black/80">
          Fill out our form and we will contact you within 24 hours.
        </p>
        <p className="text-xs text-black/80">Email: customer@exclusive.com</p>
        <p className="text-xs mt-2 text-black/80">Email: support@exclusive.com</p>
      </div>
    </div>
  )
}

export default ContactInfoCard