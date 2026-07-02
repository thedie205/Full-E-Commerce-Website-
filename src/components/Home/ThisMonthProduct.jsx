import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";

import coat from "../../../public/assets/coat.png";
import Gucci from "../../../public/assets/Gucci.png";
import RGB from "../../../public/assets/RGB.png";
import BookSelf from "../../../public/assets/BookSelf.png";
import Comfort from "../../../public/assets/Comfort.png";
import ThisMonthProductCard from "./ThisMonthProductCard";


const ThisMonthProduct = () => {
    const products = [
        {
            id: 1,
            name: "The north coat",
            price: 900,
            oldPrice:950,
            dis:20,
            image:coat,
          },
          {
            id: 2,
            name: "Gucci duffle bag",
            price: 900,
            oldPrice:950,
            dis:20,
            image: Gucci,
          },
          {
            id: 3,
            name: "RGB liquid CPU Cooler",
            price: 900,
            oldPrice:950,
            dis:20,
            image: RGB,
          },
          {
            id: 4,
            name: "Small BookSelf",
            price: 900,
            oldPrice:950,
            dis:20,
            image: BookSelf,
          },
            {
            id: 5,
            name: "S-Series Comfort Chair ",
            price: 900,
            oldPrice:950,
            dis:20,
            image: Comfort,
  }
    ]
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
        {
            products.map((product) => (
                <SwiperSlide key={product.id} className="my-4">
                    <ThisMonthProductCard product={product}/>
                </SwiperSlide>
            ))
        }
      </Swiper>
    </div>
  )
}

export default ThisMonthProduct
