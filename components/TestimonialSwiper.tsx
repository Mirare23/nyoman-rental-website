"use client";
import React from "react";
// Import Swiper React components
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css/pagination";

// Import Swiper styles
import "swiper/css";
import TestimonialCard from "@/components/testimonialCard";
import { Pagination } from "swiper/modules";

const TestimonialSwiper = () => {
  const testimonialsData = [
    {
      testi: "This service exceeded my expectations. Highly recommended!",
      name: "Alice Johnson",
      role: "Product Manager",
    },
    {
      testi: "A seamless experience from start to finish.",
      name: "Brian Lee",
      role: "Software Engineer",
    },
    {
      testi: "Professional and reliable. Will use again.",
      name: "Carla Gomez",
      role: "UX Designer",
    },
    {
      testi: "Great customer support and fast response times.",
      name: "David Kim",
      role: "Marketing Specialist",
    },
    {
      testi: "Affordable and high quality. Very satisfied.",
      name: "Emma Brown",
      role: "Business Owner",
    },
    {
      testi: "The team was attentive to all my needs.",
      name: "Frank Wilson",
      role: "Photographer",
    },
  ];
  return (
    <Swiper
      modules={[Pagination]}
      pagination={{ clickable: true }}
      spaceBetween={24}
      breakpoints={{
        0: { slidesPerView: 1 },
        640: { slidesPerView: 3 },
        1024: { slidesPerView: 3 },
        1280: { slidesPerView: 4 },
      }}
    >
      {testimonialsData.map((testimonial, idx) => (
        <SwiperSlide key={idx}>
          <TestimonialCard
            name={testimonial.name}
            role={testimonial.role}
            testimonial={testimonial.testi}
          />
        </SwiperSlide>
      ))}
    </Swiper>
  );
};

export default TestimonialSwiper;
