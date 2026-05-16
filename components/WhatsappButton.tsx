import { Button } from "@/components/ui/button";
import { generateWhatsappLink } from "@/lib/utils";
import WhatsappWrapper from "@/lib/whatsappWrapper";
import Image from "next/image";
import Link from "next/link";
import React from "react";

const WhatsappButton = () => {
  return (
    <WhatsappWrapper asChild>
      <Button
        className="fixed right-0 bottom-0 z-50 m-5 h-fit w-fit md:m-10 bg-[#28A71A] hover:bg-[#28A71A] text-white hover:scale-105 transition-all duration-500"
        variant={"secondary"}
      >
        <Image
          src={"/images/whatsapp.png"}
          width={30}
          height={30}
          alt="whatsapp icon"
        />
        Booking Here
      </Button>
    </WhatsappWrapper>
  );
};

export default WhatsappButton;
