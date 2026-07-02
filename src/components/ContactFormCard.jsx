// ContactFormCard.jsx
import { useForm } from 'react-hook-form'

const ContactFormCard = () => {
  const { register, handleSubmit } = useForm()

  const onSubmit = (data) => {
    console.log(data)
  }

  return (
    <div className="w-full">
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="bg-white rounded shadow-sm p-6 w-full flex flex-col gap-5"
      >
        {/* Top row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <input
            type="text"
            placeholder="Your Name *"
            {...register('name', { required: true })}
            className="w-full h-11 bg-[#F5F5F5] px-3 text-sm border-none outline-none focus:outline-none focus:ring-0 rounded"
          />

          <input
            type="email"
            placeholder="Your Email *"
            {...register('email', { required: true })}
            className="w-full h-11 bg-[#F5F5F5] px-3 text-sm border-none outline-none focus:outline-none focus:ring-0 rounded"
          />

          <input
            type="text"
            placeholder="Your Phone *"
            {...register('phone', { required: true })}
            className="w-full h-11 bg-[#F5F5F5] px-3 text-sm border-none outline-none focus:outline-none focus:ring-0 rounded"
          />
        </div>

        {/* Message */}
        <textarea
          rows={8}
          placeholder="Your Message"
          {...register('message')}
          className="w-full bg-[#F5F5F5] p-3 text-sm border-none outline-none focus:outline-none focus:ring-0 rounded resize-none"
        />

        {/* Button */}
        <div className="flex justify-end">
          <button
            type="submit"
            className="w-44 h-11 bg-[#DB4444] text-white text-sm rounded hover:bg-[#c33b3b] transition-all duration-300"
          >
            Send Message
          </button>
        </div>
      </form>
    </div>
  )
}

export default ContactFormCard