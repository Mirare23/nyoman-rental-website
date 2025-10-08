import { Button } from "@/components/ui/button";
import { generateWhatsappLink } from "@/lib/utils";
import Image from "next/image";
import Link from "next/link";
import React from "react";

const WhatsappButton = () => {
  return (
    <Button
      className="fixed right-0 bottom-0 z-50 m-5 h-fit w-fit md:m-10"
      variant={"secondary"}
    >
      <Link
        target="_blank"
        href={generateWhatsappLink()}
        className="inline-flex items-center gap-5"
      >
        <Image
          src={"/img/whatsapp.png"}
          width={25}
          height={25}
          alt="whatsapp icon"
        />
        Booking Here
      </Link>
    </Button>
  );
};

export default WhatsappButton;
