"use client";
import PrimaryButton from "@/components/button";
import NavbarMobile from "@/components/NavbarMobile";
import { Button } from "@/components/ui/button";
import { links } from "@/constants/siteConfig";
import useScrollY from "@/hooks/useScroll";
import { generateWhatsappLink } from "@/lib/utils";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import React from "react";

const Navbar = () => {
  const scroll = useScrollY();
  const pathname = usePathname();

  return (
    <nav
      className={`fixed  w-full top-0 z-50 py-5 transition-colors duration-500 ${
        scroll > 0 ? "bg-white shadow-lg" : "bg-transparent"
      }`}
    >
      <div className="padding-container flex justify-between items-center">
        <Image
          src={"/logo-nbr.png"}
          width={200}
          height={200}
          alt="Logo Numa Trans"
          className={`md:w-[102px] w-[100px] h-[45px] object-contain `}
        />
        <div className="flex items-center gap-12">
          <ul className="flex items-center gap-12 max-md:hidden">
            {links.map((link) => (
              <li
                key={link.name}
                className={`text-lg ${
                  pathname === link.href
                    ? "text-white"
                    : scroll > 0
                    ? "text-gray-800"
                    : "text-white/50"
                }`}
              >
                <Link href={link.href}>{link.name}</Link>
              </li>
            ))}
          </ul>
          <PrimaryButton
            href={"/contact"}
            text="Contact Us"
            className="max-md:hidden"
            variant="secondary"
            logo={false}
          />
          <NavbarMobile />
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
