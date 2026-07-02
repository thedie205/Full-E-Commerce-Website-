import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";

import { getProducts } from "../../data/ProductCarousel";
import ProductCard from "../Home/ProductCard";

import { Link } from "react-router-dom";

const ProductCarousel = () => {
  const products = getProducts();

  return (
    <div className="w-full mt-5 overflow-hidden">
      <Swiper
        modules={[Pagination, Autoplay]}
        spaceBetween={15}
        autoplay={{ delay: 3500, disableOnInteraction: false }}
        loop={true}
        breakpoints={{
          0: { slidesPerView: 1 },
          640: { slidesPerView: 2 },
          768: { slidesPerView: 4 },
          1024: { slidesPerView: 5 },
        }}
        className="w-full"
      >
        {products.map((product) => (
          <SwiperSlide key={product.id}>
            <ProductCard product={product} />
          </SwiperSlide>
        ))}
      </Swiper>
      <div className=' w-full flex items-center justify-center mt-6'>
        <Link to='/shop' className="bg-[#DB4444] font-semibold text-white px-4 py-2 rounded hover:bg-[#C63D3D] transition duration-300 cursor-pointer">
          View All Products
        </Link>
      </div>
    </div>
  );
}

export default ProductCarousel;