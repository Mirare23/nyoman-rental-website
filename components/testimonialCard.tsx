import Stars from "@/components/stars";
import React from "react";

type TestimonialCardProps = {
  testimonial: string;
  name: string;
  role: string;
  rating?: number;
};

const TestimonialCard = ({
  testimonial,
  name,
  role,
  rating = 5,
}: TestimonialCardProps) => {
  return (
    <div className="bg-[#474747] p-6 flex flex-col justify-between gap-[20px] max-w-[397px] rounded-[12px] h-[200px]">
      <div className="inline-flex gap-[6px]">
        {[...Array(rating)].map((_, index) => (
          <Stars key={index} />
        ))}
      </div>
      <p className="text-white paragraph">&quot;{testimonial}&quot;</p>
      <div className="inline-flex gap-[12px]">
        <h3 className="text-white paragraph">{name}</h3>
        <span className="text-white/50 paragraph">{role}</span>
      </div>
    </div>
  );
};

export default TestimonialCard;
