import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";
import { Link } from "react-router-dom";

import "swiper/css";
import "swiper/css/pagination";

const slides = [
  {
    id: 1,
    subtitle: "iPhone 14 Series",
    title: "Up to 10% off Voucher",
    image:
      "https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?q=80&w=1600&auto=format&fit=crop",
  },
  {
    id: 2,
    subtitle: "MacBook Pro",
    title: "Power Meets Elegance",
    image:
  "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?q=80&w=1600&auto=format&fit=crop",
  },
  {
    id: 3,
    subtitle: "Wireless Headphones",
    title: "Feel Every Beat",
    image:
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=1600&auto=format&fit=crop",
  },
  {
    id: 4,
    subtitle: "Smart Watch",
    title: "Track Your Lifestyle",
    image:
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=1600&auto=format&fit=crop",
  },
  {
    id: 5,
    subtitle: "Professional Camera",
    title: "Capture Every Moment",
    image:
      "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?q=80&w=1600&auto=format&fit=crop",
  },
];

const HeroCard = () => {
  return (
    <div className="w-full h-full bg-black overflow-hidden rounded-xs">
      <Swiper
        modules={[Pagination, Autoplay]}
        slidesPerView={1}
        spaceBetween={0}
        pagination={{ clickable: true }}
        autoplay={{ delay: 3500, disableOnInteraction: false }}
        loop={true}
        className="h-full w-full"
      >
        {slides.map((slide) => (
          <SwiperSlide key={slide.id}>
            <div className="relative h-full w-full">
              <img
                src={slide.image}
                alt={slide.subtitle}
                className="h-full w-full object-cover"
                loading="lazy"
              />

              <div className="absolute inset-0 bg-black/45" />

              <div className="absolute inset-0 flex items-center px-6 md:px-10 text-white">
                <div className="max-w-[80%] md:max-w-[60%]">
                  <p className="text-xs md:text-sm opacity-90">{slide.subtitle}</p>
                  <h2 className="text-2xl md:text-5xl font-semibold leading-tight mt-2">
                    {slide.title}
                  </h2>
                  <Link
                    to="/shop"
                    className="inline-block mt-5 border-b border-white text-sm md:text-base"
                  >
                    Shop Now
                  </Link>
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default HeroCard;