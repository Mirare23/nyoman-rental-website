import PrimaryButton from "@/components/button";
import GalleryHero from "@/components/GalleryHero";
import ProductCard from "@/components/ProductCard";
import TestimonialSwiper from "@/components/TestimonialSwiper";
import { vehicles } from "@/constants/vehicle";
import { generateWhatsappLink } from "@/lib/utils";

export default function Home() {
  return (
    <main>
      <section className="h-screen flex flex-col justify-center items-start relative lg:gap-[24px] gap-3">
        <GalleryHero />
        <div className="flex flex-col z-10 padding-container">
          <span className="geist-mono-headline text-white">
            Rent anytime with 24-hour pickup and return
          </span>
          <h1 className="geist-sans-cta-headline text-white max-w-[739px]">
            Quality motorbikes, fair prices, and reliable service for your Bali
            adventure.
          </h1>
          <p className="paragraph text-white max-w-[400px] lg:mt-[24px] mt-[12px]">
            Nyoman Bali Rental offers daily and long term motorbike rentals. You
            get easy booking, transparent rates, and on-time delivery across
            Bali.
          </p>
          <div className="flex max-md:flex-col gap-[18px] lg:mt-[24px] mt-[12px]">
            <PrimaryButton
              href={"/rentals"}
              text="Rent Your Bike"
              logo={true}
              variant="primary"
            />
            <PrimaryButton
              href={generateWhatsappLink()}
              text="Contact Us"
              variant="secondary"
            />
          </div>
        </div>
      </section>
      <section className="padding-container py-[63px] flex flex-col max-w-full justify-center bg-black">
        <h2 className="geist-mono-headline text-white self-center mb-[48px]">
          Trusted by 100+ customers
        </h2>
        <div className="flex ">
          <TestimonialSwiper />
        </div>
      </section>
      <section className="padding-container flex flex-col pt-[116px]">
        <div className="flex max-md:flex-col justify-between max-md:gap-5">
          <div className="flex flex-col gap-[24px]">
            <span className="geist-mono-headline">
              Ride Bali with Freedom and Comfort
            </span>
            <h2 className="geist-sans-headline max-w-[794px]">
              Choose the right motorbike for your Bali trip with comfort and
              reliability.
            </h2>
          </div>
          <p className="paragraph max-w-[394px] self-end">
            Nyoman Bali Rental offers a full range of motorbikes for every need.
            From compact scooters for short rides to premium models for long
            trips.
          </p>
        </div>
        <div className="grid lg:grid-cols-2 grid-cols-1 gap-y-5 gap-x-5 lg:mt-[126px] mt-[63px]">
          {vehicles.slice(0, 4).map((vehicle, idx) => (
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
        <div className="flex max-lg:flex-col-reverse max-lg:gap-10 justify-between lg:mt-[65px] mt-[32px]">
          <p className="paragraph max-w-[379px]">
            View the full catalog to see all available motorbikes, complete with
            daily, weekly, and monthly rates. Find the model that fits your trip
            and budget best.
          </p>
          <PrimaryButton
            href={"/rentals"}
            text="View All Bikes"
            logo={false}
            variant="primary"
          />
        </div>
      </section>
      <section
        id="about"
        className="flex justify-between bg-[url('/background.png')] bg-cover h-[600px] mt-[100px]"
      >
        <div className="flex max-lg:flex-col padding-container justify-between py-[80px] w-full">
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
              href={generateWhatsappLink()}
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
}
