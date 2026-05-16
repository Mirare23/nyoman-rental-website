import React from "react";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Menu } from "lucide-react";
import { links } from "@/constants/siteConfig";
import { usePathname } from "next/navigation";
import useScrollY from "@/hooks/useScroll";
import PrimaryButton from "@/components/button";
import { generateWhatsappLink } from "@/lib/utils";
import WhatsappWrapper from "@/lib/whatsappWrapper";

const NavbarMobile = () => {
  const pathname = usePathname();
  const scroll = useScrollY();
  return (
    <Sheet>
      <SheetTrigger asChild className="md:hidden">
        <Button variant="ghost">
          <Menu
            size={20}
            color={
              pathname === "/"
                ? scroll > 0
                  ? "black" // Home + scrolled
                  : "white" // Home + non-scrolled
                : "black" // Rentals (always black)
            }
          />
        </Button>
      </SheetTrigger>
      <SheetContent>
        <SheetHeader>
          <SheetTitle>Nyoman Bali Trans</SheetTitle>
        </SheetHeader>
        <ul className="mt-4 space-y-2 p-4">
          {links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="block px-2 py-2 rounded hover:bg-gray-100 transition-colors"
              >
                {link.name}
              </a>
            </li>
          ))}
        </ul>
        <WhatsappWrapper asChild>
          <Button className="max-md:hidden" variant={"default"}>
            Contact Us
          </Button>
        </WhatsappWrapper>
      </SheetContent>
    </Sheet>
  );
};

export default NavbarMobile;
