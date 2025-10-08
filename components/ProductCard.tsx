import React from "react";
import Image from "next/image";
import PrimaryButton from "@/components/button";

const ProductCard = () => {
  return (
    <article className="flex flex-col gap-[12px] p-6 bg-[#F2F2F2] rounded-[30px]">
      <div className="flex justify-between items-center">
        <h3 className="card-title">Scoopy</h3>
        <span className="max-lg:text-sm">Matic / 110 cc</span>
      </div>
      <div className="flex justify-center items-center">
        <Image
          src="/scoopy.png"
          alt="Scoopy"
          width={600}
          height={400}
          className="w-[374px] h-[281px]"
        />
      </div>
      <div className="flex justify-between max-lg:flex-wrap gap-[12px]">
        <div className="flex flex-col bg-white p-3 rounded-[6px] w-full">
          <span className="card-price">Rp.100K</span>
          <span className="max-lg:text-sm">Daily</span>
        </div>
        <div className="flex flex-col bg-white p-3 rounded-[6px] w-full">
          <span className="card-price">Rp.100K</span>
          <span className="max-lg:text-sm">Daily</span>
        </div>
        <div className="flex flex-col bg-white p-3 rounded-[6px] w-full">
          <span className="card-price">Rp.100K</span>
          <span className="max-lg:text-sm">Daily</span>
        </div>
      </div>
      <PrimaryButton
        logo={false}
        href={"/"}
        variant="primary"
        size="full"
        text="Rent This Bike"
      />
    </article>
  );
};

export default ProductCard;
