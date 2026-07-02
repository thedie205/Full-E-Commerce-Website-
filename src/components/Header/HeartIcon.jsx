import { BsHeart } from "react-icons/bs";
import { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
const HeartIcon = () => {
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
      <Link to="/wishlist" onClick={handleClick} className="focus:outline-none">
        <BsHeart className="text-gray-600 hover:text-gray-900 text-lg cursor-pointer" />
      </Link>
      <p className="absolute -top-2 -right-2 bg-red-500 text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center">0</p>
    </div>
  );
};

export default HeartIcon;