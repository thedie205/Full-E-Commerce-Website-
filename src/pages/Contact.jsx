// Contact.jsx
import ContactInfoCard from '../components/ContactInfoCard'
import ContactFormCard from '../components/ContactFormCard'

const Contact = () => {
  return (
    <div className="w-full px-4 sm:px-6 lg:px-20 xl:px-32 py-10">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left */}
        <div className="lg:col-span-4">
          <ContactInfoCard />
        </div>

        {/* Right */}
        <div className="lg:col-span-8">
          <ContactFormCard />
        </div>
      </div>
    </div>
  )
}

export default Contact