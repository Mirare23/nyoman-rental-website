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

const NavbarMobile = () => {
  return (
    <Sheet>
      <SheetTrigger asChild className="md:hidden">
        <Button variant="ghost">
          <Menu size={20} color="white" />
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
      </SheetContent>
    </Sheet>
  );
};

export default NavbarMobile;
