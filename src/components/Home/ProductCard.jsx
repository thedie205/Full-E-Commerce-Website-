import { HiOutlineHeart } from "react-icons/hi2";
import { AiOutlineEye } from "react-icons/ai";
import { Link } from "react-router-dom";
import { useCart } from "../../context/CartContext";
import AddToCart from "../AddToCart";
const ProductCard = ({ product }) => {
  const { addToCart } = useCart();

  return (
    <div className="bg-white rounded-sm min-h-60 h-60 border border-gray-200 shadow-xs ">
      <div className="group relative bg-[#eee] w-full h-40 overflow-hidden rounded flex items-center justify-center">
        <p className="absolute top-2 left-2 bg-[#DB4444] text-white text-xs font-semibold px-2 py-1 rounded">{product.discount}% OFF</p>
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-24 object-contain transition-transform duration-300 group-hover:scale-105"
        />

        <AddToCart item={product} />

        {/* Actions (top-right) */}
        <div className="absolute top-2 right-2 flex flex-col gap-1">
          <button className="w-8 h-8 rounded-full bg-white flex items-center justify-center shadow-sm hover:bg-gray-100 transition">
            <HiOutlineHeart size={18} />
          </button>
          <Link to={`/product/${product.id}`}>
          <button className="w-8 h-8 rounded-full bg-white flex items-center justify-center shadow-sm hover:bg-gray-100 transition">
            <AiOutlineEye size={18} />
          </button>
          </Link>
        </div>
      </div>

      <div className="pt-4 pl-1">
        <h3 className="text-sm font-semibold line-clamp-2">{product.name}</h3>

        <div className="flex items-center gap-2 mt-1">
          <p className="text-[#DB4444] font-semibold">
            ${Number(product.price).toFixed(2)}
          </p>
          <p className="text-gray-500 font-semibold line-through text-sm">
            ${Number(product.oldPrice).toFixed(2)}
          </p>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;