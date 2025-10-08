import PrimaryButton from "@/components/button";
import ProductCard from "@/components/ProductCard";
import { vehicles } from "@/constants/vehicle";
import React from "react";

const page = () => {
  return (
    <main>
      <section className="padding-container flex flex-col pt-[116px]">
        <div className="flex max-md:flex-col justify-between max-md:gap-5">
          <div className="flex flex-col gap-[24px]">
            <span className="geist-mono-headline">
              Find the best motorbike for your Bali trip.
            </span>
            <h2 className="geist-sans-headline max-w-[794px]">
              Find the perfect motorbike that fits your Bali travel plan with
              comfort and safety.
            </h2>
          </div>
        </div>
        <div className="grid lg:grid-cols-2 xl:grid-cols-3 grid-cols-1 gap-y-5 gap-x-5 lg:mt-[126px] mt-[63px]">
          {vehicles.map((vehicle, idx) => (
            <ProductCard
              key={idx}
              cc={vehicle.cc}
              images={vehicle.images}
              name={vehicle.name}
              price={vehicle.price}
              type={vehicle.type}
            />
          ))}
        </div>
      </section>
      <section className="flex justify-between bg-[url('/background.png')] bg-cover h-[600px] mt-[100px]">
        <div className="flex padding-container justify-between py-[80px] w-full">
          <div className="flex flex-col gap-6 w-full">
            <h2 className="geist-mono-headline text-white">About Us</h2>
            <span className="geist-sans-headline text-white max-w-[454px]">
              Trusted motorbike rental service in Bali.
            </span>
          </div>
          <div className="flex flex-col items-start gap-6 w-full max-w-[406px]">
            <p className="paragraph text-white ">
              Nyoman Bali Rental is a trusted motorbike rental service in Bali
              that offers clean, well maintained scooters for daily and long
              term use. We focus on making motorbike rentals in Bali easy, safe,
              and transparent. With clear pricing, fast delivery, and 24-hour
              customer support, you get a smooth experience wherever you ride in
              Bali.
            </p>
            <PrimaryButton
              href={"/about"}
              className="self-start"
              text="Contact Us"
              logo={false}
              variant="primary"
            />
          </div>
        </div>
      </section>
    </main>
  );
};

export default page;
