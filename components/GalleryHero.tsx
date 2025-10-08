"use client";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectFade } from "swiper/modules";
import "swiper/css";
import "swiper/css/effect-fade";
import Image from "next/image";

const GalleryHero = () => {
  const images = [
    {
      src: "/images/background2.png",
      alt: "Gallery image 1",
    },
    {
      src: "/images/background3.png",
      alt: "Gallery image 2",
    },
    {
      src: "/images/background1.jpg",
      alt: "Gallery image 3",
    },
  ];
  const overlayOpacity = 0.4; // Adjust the opacity value as needed (0 to 1)
  return (
    <div
      className="absolute inset-0 z-0 pointer-events-none"
      aria-hidden="true"
    >
      <Swiper
        modules={[Autoplay, EffectFade]}
        effect="fade"
        speed={1000}
        loop
        autoplay={{ delay: 3500, disableOnInteraction: false }}
        className="w-full h-full"
      >
        {images.map((img, idx) => (
          <SwiperSlide key={idx}>
            <div className="w-full h-full">
              <Image
                src={img.src || "/placeholder.svg"}
                alt={img.alt}
                layout="fill"
                objectFit="cover"
              />
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      {/* overlay for readability */}
      <div
        className="absolute inset-0"
        style={{ backgroundColor: `rgba(0,0,0,${overlayOpacity})` }}
      />
    </div>
  );
};

export default GalleryHero;
