"use client";
import PrimaryButton from "@/components/button";
import NavbarMobile from "@/components/NavbarMobile";
import { Button } from "@/components/ui/button";
import { links } from "@/constants/siteConfig";
import useScrollY from "@/hooks/useScroll";
import { generateWhatsappLink } from "@/lib/utils";
import WhatsappWrapper from "@/lib/whatsappWrapper";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import React from "react";

const Navbar = () => {
  const scroll = useScrollY();
  const pathname = usePathname();

  return (
    <nav
      className={`fixed  w-full top-0 z-50 py-[30px] transition-colors duration-500 ${
        scroll > 0 ? "bg-white shadow-lg" : "bg-transparent"
      }`}
    >
      <div className="padding-container flex justify-between items-center">
        <Image
          src="/logo-nbr.png"
          width={200}
          height={200}
          alt="Logo Numa Trans"
          className={`md:w-[102px] w-[100px] h-[45px] object-contain ${
            pathname === "/"
              ? scroll > 0
                ? "invert" // Home + scrolled
                : "invert-0" // Home + non-scrolled
              : "invert" // Rental (always stays invert-0)
          }`}
        />
        <div className="flex items-center gap-12">
          <ul className="flex items-center gap-12 max-md:hidden">
            {links.map((link) => {
              const isActive = pathname === link.href;
              const isHome = pathname === "/";
              const isRental = pathname === "/rentals";

              let textClass = "";

              if (isHome) {
                // Home page rules
                if (!scroll) {
                  textClass = isActive ? "text-white" : "text-white/70";
                } else {
                  textClass = isActive ? "text-black" : "text-black/70";
                }
              } else if (isRental) {
                // Rental page rules
                textClass = isActive ? "text-black" : "text-black/70";
              }

              return (
                <li key={link.name} className={`text-lg ${textClass}`}>
                  <Link href={link.href}>{link.name}</Link>
                </li>
              );
            })}
          </ul>
          <WhatsappWrapper asChild>
            <Button
              className="max-md:hidden"
              variant={
                pathname === "/"
                  ? scroll > 0
                    ? "default" // Home + scrolled
                    : "secondary" // Home + non-scrolled
                  : "default" // Rental or any other page
              }
            >
              Contact Us
            </Button>
          </WhatsappWrapper>

          <NavbarMobile />
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
