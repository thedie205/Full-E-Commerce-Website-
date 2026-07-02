import { BsHeart } from 'react-icons/bs'
import React from 'react'
import { useCart } from '../../context/CartContext'
const ProductInfo = ({
  product,
  stock,
  quantity,
  selectedColor,
  selectedSize,
  colorsList,
  sizesList,
  onSelectColor,
  onSelectSize,
  onIncrement,
  onDecrement,
}) => {
  const { addToCart } = useCart()
  const normalizeHex = (hex) => {
    if (!hex) return '#000000'
    const value = String(hex).trim()
    return value.startsWith('#') ? value : `#${value}`
  }

  return (
    <>
      <h2 className="text-2xl font-bold mb-2">{product.name}</h2>
      <p className="text-gray-700 text-xs mb-4 leading-5">{product.description}</p>
      <p className="text-black font-semibold mb-4">${product.price}</p>

      <hr />

      {/* Colors */}
      <div className="mt-4 flex items-center gap-3 flex-wrap">
        <h3 className="text-lg">Colors :</h3>
        {colorsList.length > 0 ? (
          <div className="flex items-center gap-2">
            {colorsList.map((color, index) => (
              <button
                key={color?.id ?? index}
                onClick={() => onSelectColor(color)}
                title={color?.name ?? 'color'}
                className={`w-6 h-6 rounded-full border-2 transition-all duration-300 ${
                  selectedColor?.id === color?.id ? 'border-black scale-110' : 'border-gray-300'
                }`}
                style={{ backgroundColor: normalizeHex(color?.hex) }}
              />
            ))}
          </div>
        ) : (
          <span className="text-sm text-red-500">No colors found</span>
        )}
        {selectedColor && <span className="text-sm text-gray-600">{selectedColor?.name}</span>}
      </div>

      {/* Size */}
      <div className="mt-4 flex items-center gap-3 flex-wrap">
        <h3 className="text-lg">Size :</h3>
        {sizesList.length > 0 ? (
          <div className="flex items-center gap-2">
            {sizesList.map((size, index) => (
              <button
                key={size?.id ?? index}
                onClick={() => onSelectSize(size)}
                className={`w-8 h-8 text-xs border rounded transition-all duration-300 cursor-pointer ${
                  selectedSize?.id === size?.id
                    ? 'bg-[#DB4444] text-white border-[#DB4444]'
                    : 'border-[#000]/20 hover:bg-[#DB4444] hover:text-white hover:border-[#DB4444]'
                }`}
              >
                {size?.name}
              </button>
            ))}
          </div>
        ) : (
          <span className="text-sm text-red-500">No sizes found</span>
        )}
        {selectedSize && <span className="text-sm text-gray-600">{selectedSize?.name}</span>}
      </div>

      {/* Quantity + Buy */}
      <div className="mt-4 flex items-center gap-4 flex-wrap">
        <div className="flex items-center">
          <button
            onClick={onDecrement}
            disabled={quantity <= 1}
            className="px-2 py-1 bg-gray-200 rounded hover:bg-gray-300 transition disabled:opacity-50"
          >
            -
          </button>
          <span className="px-4 min-w-[40px] text-center">{quantity}</span>
          <button
            onClick={onIncrement}
            disabled={quantity >= stock}
            className="px-2 py-1 bg-gray-200 rounded hover:bg-gray-300 transition disabled:opacity-50"
          >
            +
          </button>
        </div>

        <button
          disabled={stock === 0}
          className="w-28 h-9 text-xs bg-[#DB4444] text-white rounded hover:bg-[#B72D2D] transition disabled:opacity-50 disabled:cursor-not-allowed"
          onClick={() => addToCart(product, quantity, selectedColor, selectedSize)}
        >
          Buy Now
        </button>

        <button
          type="button"
          aria-label="Add to wishlist"
          className="flex items-center justify-center w-9 h-9 hover:text-white hover:bg-[#DB4444] border border-gray-300 rounded cursor-pointer transition-all duration-300"
        >
          <BsHeart size={20} />
        </button>

        <span className="text-xs text-gray-500">{stock} in stock</span>
      </div>
    </>
  )
}

export default ProductInfo