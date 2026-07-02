import { useMemo, useState, useEffect } from "react"
import { Link, useNavigate } from "react-router-dom"
import { IoCloseSharp } from "react-icons/io5"
import { useCart } from "../context/CartContext"

const CartTable = () => {
  const navigate = useNavigate()
  const { cartItems, removeFromCart, updateQuantity } = useCart()

  // local qty state (لكل منتج)
  const [qtyMap, setQtyMap] = useState({})
  const [coupon, setCoupon] = useState("")
  const [discount, setDiscount] = useState(0)

  // مزامنة الكميات من cartItems
  useEffect(() => {
    const next = {}
    cartItems.forEach((item) => {
      next[item.id] = item.quantity
    })
    setQtyMap(next)
  }, [cartItems])

  // تحديث تلقائي للكمية (debounce)
  useEffect(() => {
    const timer = setTimeout(() => {
      Object.entries(qtyMap).forEach(([id, qty]) => {
        const currentItem = cartItems.find((item) => String(item.id) === String(id))
        if (currentItem && Number(currentItem.quantity) !== Number(qty)) {
          updateQuantity(currentItem.id, Number(qty))
        }
      })
    }, 250)

    return () => clearTimeout(timer)
  }, [qtyMap, cartItems, updateQuantity])

  const subtotal = useMemo(() => {
    return cartItems.reduce(
      (total, item) => total + Number(item.price || 0) * Number(item.quantity || 0),
      0
    )
  }, [cartItems])

  const shipping = 0 // Free
  const total = Math.max(subtotal - discount + shipping, 0)

  const handleApplyCoupon = () => {
    const code = coupon.trim().toUpperCase()

    // أمثلة كوبون
    if (code === "SAVE10") {
      setDiscount(subtotal * 0.1) // 10%
    } else if (code === "SAVE20") {
      setDiscount(20) // $20
    } else if (!code) {
      setDiscount(0)
    } else {
      setDiscount(0)
      alert("Invalid coupon code")
    }
  }

  return (
    <section className="w-full px-3 sm:px-4 md:px-8 py-6 md:py-8">
      <div className="max-w-6xl mx-auto">
        {/* Header (Desktop) */}
        <div className="hidden md:grid grid-cols-4 text-sm text-gray-600 border border-gray-200 rounded-md px-6 py-4 mb-4">
          <span>Product</span>
          <span>Price</span>
          <span>Quantity</span>
          <span className="text-right">Subtotal</span>
        </div>

        {/* Items */}
        <div className="space-y-4">
          {cartItems.length === 0 ? (
            <div className="border border-gray-200 rounded-md p-8 text-center text-gray-500">
              Your cart is empty.
            </div>
          ) : (
            cartItems.map((item) => {
              const rowSubtotal =
                Number(item.price || 0) * Number(item.quantity || 0)

              return (
                <div
                  key={item.id}
                  className="border border-gray-200 rounded-md p-3 sm:p-4 md:px-6 md:py-5"
                >
                  {/* Mobile layout */}
                  <div className="md:hidden space-y-3 relative">
                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="absolute -left-2 -top-2 w-5 h-5 rounded-full bg-red-500 text-white flex items-center justify-center hover:bg-red-600"
                      aria-label={`Remove ${item.name}`}
                      title="Remove"
                    >
                      <IoCloseSharp size={12} />
                    </button>

                    <div className="flex items-center gap-3">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-14 h-14 object-contain"
                      />
                      <p className="text-sm font-medium">{item.name}</p>
                    </div>

                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-500">Price:</span>
                      <span>${Number(item.price).toFixed(2)}</span>
                    </div>

                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-500">Quantity:</span>
                      <select
                        value={qtyMap[item.id] ?? item.quantity}
                        onChange={(e) =>
                          setQtyMap((prev) => ({
                            ...prev,
                            [item.id]: Number(e.target.value),
                          }))
                        }
                        className="border border-gray-300 rounded-md px-2 py-1 text-sm outline-none focus:ring-2 focus:ring-black"
                      >
                        {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((q) => (
                          <option key={q} value={q}>
                            {String(q).padStart(2, "0")}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="flex items-center justify-between text-sm font-medium">
                      <span className="text-gray-500">Subtotal:</span>
                      <span>${rowSubtotal.toFixed(2)}</span>
                    </div>
                  </div>

                  {/* Desktop layout */}
                  <div className="hidden md:grid grid-cols-4 gap-2 items-center">
                    <div className="flex items-center gap-3 relative">
                      <button
                        onClick={() => removeFromCart(item.id)}
                        className="absolute -left-2 -top-2 w-5 h-5 rounded-full bg-red-500 text-white flex items-center justify-center hover:bg-red-600"
                        aria-label={`Remove ${item.name}`}
                        title="Remove"
                      >
                        <IoCloseSharp size={12} />
                      </button>

                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-14 h-14 object-contain"
                      />
                      <p className="text-sm md:text-base font-medium">{item.name}</p>
                    </div>

                    <p className="text-sm md:text-base">
                      ${Number(item.price).toFixed(2)}
                    </p>

                    <div>
                      <select
                        value={qtyMap[item.id] ?? item.quantity}
                        onChange={(e) =>
                          setQtyMap((prev) => ({
                            ...prev,
                            [item.id]: Number(e.target.value),
                          }))
                        }
                        className="border border-gray-300 rounded-md px-2 py-1 text-sm outline-none focus:ring-2 focus:ring-black"
                      >
                        {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((q) => (
                          <option key={q} value={q}>
                            {String(q).padStart(2, "0")}
                          </option>
                        ))}
                      </select>
                    </div>

                    <p className="text-sm md:text-base text-right font-medium">
                      ${rowSubtotal.toFixed(2)}
                    </p>
                  </div>
                </div>
              )
            })
          )}
        </div>

        {/* Top actions */}
        <div className="mt-6 flex items-center justify-between gap-3 flex-wrap">
          <Link
            to="/"
            className="border border-gray-400 px-4 sm:px-5 py-2 rounded-md text-sm hover:bg-gray-100 transition"
          >
            Return To Shop
          </Link>
        </div>

        {/* Coupon + Total */}
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-10 items-start">
          {/* Coupon */}
          <div className="flex flex-col sm:flex-row gap-3">
            <input
              type="text"
              placeholder="Coupon Code"
              value={coupon}
              onChange={(e) => setCoupon(e.target.value)}
              className="w-full sm:w-64 h-10 border border-gray-400 rounded px-3 text-sm outline-none"
            />
            <button
              onClick={handleApplyCoupon}
              className="h-10 px-6 bg-red-500 text-white rounded text-sm hover:bg-red-600 transition"
            >
              Apply Coupon
            </button>
          </div>

          {/* Cart Total */}
          <div className="w-full lg:justify-self-end">
            <div className="w-full sm:max-w-md lg:max-w-sm border border-gray-500 rounded p-4 sm:p-5">
              <h3 className="text-lg font-semibold mb-4">Cart Total</h3>

              <div className="flex justify-between text-sm py-2 border-b">
                <span>Subtotal:</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>

              <div className="flex justify-between text-sm py-2 border-b">
                <span>Shipping:</span>
                <span>Free</span>
              </div>

              {discount > 0 && (
                <div className="flex justify-between text-sm py-2 border-b text-green-600">
                  <span>Discount:</span>
                  <span>- ${discount.toFixed(2)}</span>
                </div>
              )}

              <div className="flex justify-between text-sm py-3 font-semibold">
                <span>Total:</span>
                <span>${total.toFixed(2)}</span>
              </div>

              <button
                onClick={() => navigate("/checkout")}
                className="mt-2 w-full h-10 bg-red-500 text-white rounded text-sm hover:bg-red-600 transition"
              >
                Procces to checkout
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default CartTable