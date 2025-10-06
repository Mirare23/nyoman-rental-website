import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { ArrowRight } from "lucide-react";
import Link, { LinkProps } from "next/link";
import React from "react";

type Props = {
  className?: string;
  variant: "primary" | "secondary";
  size?: "small" | "full";
  href: LinkProps["href"];
  text: string;
};

const PrimaryButton = ({
  className = "",
  variant,
  size,
  href,
  text,
}: Props) => {
  const sizeClass =
    size === "small" ? "min-w-[190px]" : size === "full" ? "w-full" : "";
  const variantClass = variant === "primary" ? "default" : "outline";
  return (
    <Link href={href}>
      <Button
        variant={variantClass}
        className={cn(
          sizeClass,
          "inline-flex items-center gap-[10px]",
          className
        )}
      >
        {text}
        {variant === "primary" && <ArrowRight size={16} />}
      </Button>
    </Link>
  );
};

export default PrimaryButton;
