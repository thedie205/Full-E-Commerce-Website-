import { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { getProductById } from '../../data/ProductCarousel'
import ProductGallery from './ProductGallery'
import ProductInfo from './ProductInfo'
import DeliveryInfo from './DeliveryInfo'
import ThisMonth from './ThisMonth'

const ProductDetails = () => {
  const { id } = useParams()
  const navigate = useNavigate()

  const [product, setProduct] = useState(null)
  const [quantity, setQuantity] = useState(1)
  const [selectedColor, setSelectedColor] = useState(null)
  const [selectedSize, setSelectedSize] = useState(null)

  useEffect(() => {
    const foundProduct = getProductById(Number(id))

    if (!foundProduct) {
      navigate('/')
      return
    }

    setProduct(foundProduct)

    const colorsList = foundProduct?.colors ?? foundProduct?.color ?? []
    const sizesList = foundProduct?.size ?? []

    setSelectedColor(colorsList[0] || null)
    setSelectedSize(sizesList[0] || null)
    setQuantity(1)
  }, [id, navigate])

  if (!product) return null

  const stock = product?.Stock ?? 0
  const colorsList = product?.colors ?? product?.color ?? []
  const sizesList = product?.size ?? []

  const handleIncrement = () => {
    setQuantity((prev) => (prev < stock ? prev + 1 : prev))
  }

  const handleDecrement = () => {
    setQuantity((prev) => (prev > 1 ? prev - 1 : 1))
  }

  return (
    <div className="w-full px-4 sm:px-6 lg:px-20 xl:px-32 py-6 flex flex-col overflow-hidden">
      <div className="w-full grid grid-cols-1 lg:grid-cols-3 gap-6">
        <ProductGallery />

        <div className="p-4 rounded-md">
          <ProductInfo
            product={product}
            stock={stock}
            quantity={quantity}
            selectedColor={selectedColor}
            selectedSize={selectedSize}
            colorsList={colorsList}
            sizesList={sizesList}
            onSelectColor={setSelectedColor}
            onSelectSize={setSelectedSize}
            onIncrement={handleIncrement}
            onDecrement={handleDecrement}
          />

          <DeliveryInfo />
        </div>
      </div>

      <div className="w-full mt-10">
        <ThisMonth />
      </div>
    </div>
  )
}

export default ProductDetails