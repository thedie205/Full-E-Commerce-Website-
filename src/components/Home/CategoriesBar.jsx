import { HiOutlineComputerDesktop, HiOutlineDevicePhoneMobile } from "react-icons/hi2";
import { BsSmartwatch } from "react-icons/bs";
import { SlCamera } from "react-icons/sl";
import { FiHeadphones } from "react-icons/fi";
import { VscGame } from "react-icons/vsc";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";

import { Link } from "react-router-dom";

const CategoriesBar = () => {
  const list = [
    { id: 1, name: "Computers", icon: <HiOutlineComputerDesktop /> },
    { id: 2, name: "Smart Watches", icon: <BsSmartwatch /> },
    { id: 3, name: "Cameras", icon: <SlCamera /> },
    { id: 4, name: "Headphones", icon: <FiHeadphones /> },
    { id: 5, name: "Video Games", icon: <VscGame /> },
    { id: 6, name: "Smartphones", icon: <HiOutlineDevicePhoneMobile /> },
  ];

  return (
    <div className="w-full h-44">
      <Swiper
        modules={[Pagination, Autoplay]}
        spaceBetween={16}
        autoplay={{ delay: 3500, disableOnInteraction: false }}
        loop
        breakpoints={{
          0: { slidesPerView: 2 },
          640: { slidesPerView: 3 },
          768: { slidesPerView: 4 },
          1024: { slidesPerView: 6 },
        }}
        className="w-full h-full"
      >
        {list.map((item) => (
          <SwiperSlide key={item.id}>
            <Link to='/shop' className="group h-32 border border-gray-200 rounded-md shadow-md flex flex-col items-center justify-center gap-2 bg-white hover:bg-[#DB4444] hover:border-[#DB4444] transition-all duration-300 cursor-pointer">
              <div className="text-4xl text-black group-hover:text-white transition-colors duration-300">
                {item.icon}
              </div>
              <div className="text-black font-semibold text-sm text-center px-2 group-hover:text-white transition-colors duration-300">
                {item.name}
              </div>
            </Link>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default CategoriesBar;