import React from "react";
import { Link } from "react-router-dom";
import { MdKeyboardArrowRight } from "react-icons/md";
import HeroCard from "./HeroCard";
const categories = [
  "Woman’s Fashion",
  "Men’s Fashion",
  "Electronics",
  "Home & Lifestyle",
  "Medicine",
  "Sports & Outdoor",
  "Baby’s & Toys",
  "Groceries & Pets",
  "Health & Beauty",
];

const HeroMenu = () => {
  return (
    <div className="flex items-start justify-between w-full min-h-[400px] h-[400px]">
      {/* Left menu */}
      <div className="border-r border-gray-200 h-full w-56 hidden md:flex flex-col pr-4 pt-2">
        {categories.map((item) => (
          <Link
            key={item}
            to="/shop"
            className="flex items-center justify-between py-2 text-sm text-gray-700 hover:text-black hover:pl-3 transition-all duration-500"
          >
            <span>{item}</span>
            {(item === "Woman’s Fashion" || item === "Men’s Fashion") && (
              <MdKeyboardArrowRight className="text-base" />
            )}
          </Link>
        ))}
      </div>
      {/* Right content placeholder */}
      <div className="w-full h-full flex items-center justify-center md:px-10 md:py-8  overflow-hidden">
  <div className="w-full h-full overflow-hidden rounded-xs">
    <HeroCard />
  </div>
</div>
    </div>
  );
};

export default HeroMenu;