import { IoCartOutline } from "react-icons/io5";
import { useState, useEffect, useRef } from "react";
import {useCart} from "../../context/CartContext";
import { IoClose } from "react-icons/io5";
import { RiDeleteBin5Line } from "react-icons/ri";
import { Link } from "react-router-dom";

const CartIcon = () => {
  const {cartItems,cartCount,cartTotal,removeFromCart,clearCart} = useCart();
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null); 
  
  function handleClick() {
    setIsOpen((prev) => !prev);
  }

  function handleKeyDown(event) {
    if (event.key === "Escape") {
      setIsOpen(false);
    }
    if (
      event.key === "Enter" &&
      dropdownRef.current?.contains(document.activeElement)
    ) {
      setIsOpen((prev) => !prev);
    }
  }

  useEffect(() => {
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
     <div ref={dropdownRef} className="relative flex items-center gap-2">
          <button onClick={handleClick} className="focus:outline-none">
            <IoCartOutline className="text-gray-600 hover:text-gray-900 text-lg cursor-pointer" size={22} />
            <p className="absolute -top-2 -right-2 bg-red-500 text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center">{cartCount}</p>
          </button>
    
          <div
            className={`absolute top-10 right-0 w-3xs h-95 z-50 bg-[#ffffff] rounded-sm shadow-sm flex items-center justify-center ${
              isOpen ? "block" : "hidden"
            }`}
          >
            {
              cartItems.length === 0 ? (
                <p className="text-center text-black mt-4">Your cart is empty</p>
              ) : (
                <div className="w-full py-2 px-4 h-full overflow-y-auto">
                  <p className="my-2 text-sm font-medium border-b pb-2 border-gray-200/50 flex items-center justify-between w-full ">Shopping Cart ({cartCount})
                  <div>
                    <button className="text-gray-500 hover:text-[#DB4444] transition-all duration-300 cursor-pointer " onClick={clearCart}>
                      <RiDeleteBin5Line size={18} />
                    </button>
                  </div>
                   </p>
                  <div className="flex flex-col gap-4 h-50  p-2 rounded-md overflow-hidden overflow-y-auto custom-scroll ">
                    {cartItems.map((item) => (
                      <div key={item.id} className=" relative flex items-center gap-4">
                        <img src={item.image} alt={item.name} className="w-14 h-14 border p-1 object-contain" />
                        <div className="flex flex-col">
                          <span className="text-sm ">{item.name}</span>
                          <span className="text-sm ">${Number(item.price).toFixed(2)}</span>
                          <span className="text-sm ">Qty: {item.quantity}</span>
                          <div className="absolute top-8 right-0">
                            <button className="text-gray-500 hover:text-[#DB4444] transition-all duration-300 cursor-pointer " onClick={() => removeFromCart(item.id)}>
                              <IoClose size={18} />
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="flex justify-between items-center mt-2 border-t pt-1 border-gray-200/50">
                    <p className="text-xs mt-2 text-gray-600 ">Sub-Total:</p>
                    <p className="text-xs mt-2">${cartTotal.toFixed(2)}USD</p>
                  </div>
                  <div>
                    <Link to="/cart" className="w-full mt-2 bg-[#DB4444] text-white text-sm py-1 rounded hover:bg-[#c33c3c] transition block text-center">View Cart</Link>
                  </div>
                  <div>
                    <button className="w-full mt-2 bg-[#DB4444] text-white text-sm py-1 rounded hover:bg-[#c33c3c] transition">Checkout</button>
                  </div>
                </div>
              )
            }
          </div>
        </div>
  )
}

export default CartIcon
