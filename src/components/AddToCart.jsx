import { useCart } from '../context/CartContext'

const AddToCart = ({ item }) => {
  const { addToCart } = useCart()

  return (
    <button
      className="absolute bottom-0 z-10 w-full h-7 bg-black text-white text-center text-xs flex items-center justify-center cursor-pointer font-medium hover:bg-gray-800 transition-all duration-300 opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0"
      onClick={() => addToCart(item, 1)}
    >
      Add To Cart
    </button>
  )
}

export default AddToCart