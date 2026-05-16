"use client";
import React from "react";
import Image from "next/image";
import "swiper/css";
import PrimaryButton from "@/components/button";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { generateCarWhatsappLink } from "@/lib/utils";
import WhatsappWrapper from "@/lib/whatsappWrapper";
import { Button } from "@/components/ui/button";

type ProductCardProps = {
  name: string;
  type: string;
  cc: number;
  price: { price: number; price2?: number; unit: string; usd: number }[];
  images: string[];
};

const ProductCard = ({ name, type, cc, price, images }: ProductCardProps) => {
  const formattedPrice = (price: number) => {
    return price / 1000;
  };

  return (
    <article className="flex flex-col gap-[12px] p-6 bg-[#F2F2F2] rounded-[30px]">
      <div className="flex justify-between items-center">
        <h3 className="card-title">{name}</h3>
        <span className="max-lg:text-sm">
          {type} / {cc} cc
        </span>
      </div>
      <div className="flex justify-center items-center">
        <Swiper
          modules={[Navigation, Pagination]}
          navigation={{ enabled: true }}
          pagination={{ clickable: true }}
          slidesPerView={1}
          allowTouchMove={true}
          simulateTouch={true}
          noSwiping={true}
          className="w-full max-w-[374px] h-[281px]"
        >
          {images.map((src, idx) => (
            <SwiperSlide key={idx} className="flex justify-center items-center">
              <Image
                src={
                  src ||
                  "/placeholder.svg?height=281&width=374&query=bike%20product%20image"
                }
                alt={`${name} image ${idx + 1}`}
                width={700}
                height={400}
                className="max-w-[374px] max-lg:max-w-[270px] h-[281px] object-contain"
              />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
      <div className="flex flex-col gap-[6px]">
        {price.map((p, idx) => (
          <div
            className="flex gap-3 bg-white p-3 rounded-[6px] w-full"
            key={p.unit + idx}
          >
            <div className="flex flex-col ">
              <span className="card-price">
                Rp.{formattedPrice(p.price)}K{" "}
                {p.price2 ? `- Rp.${formattedPrice(p.price2)}K` : ""}
              </span>
              <span className="max-lg:text-sm text-black/60">${p.usd}</span>
            </div>
            <span className="max-lg:text-sm">{p.unit}</span>
          </div>
        ))}
      </div>
      <WhatsappWrapper asChild cars={name}>
        <Button>Rent This Bike</Button>
      </WhatsappWrapper>
    </article>
  );
};

export default ProductCard;
