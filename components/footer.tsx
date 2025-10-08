import type React from "react";
import Link from "next/link";
import Image from "next/image";

function SocialIcon({
  label,
  children,
  href,
}: {
  label: string;
  href: string;
  children: React.ReactNode;
}) {
  return (
    <a
      aria-label={label}
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border text-primary-foreground/80 transition-colors hover:text-primary-foreground"
    >
      {children}
    </a>
  );
}

export function Footer() {
  return (
    <footer className="bg-black">
      <div className="mx-auto padding-container px-6 py-16 md:py-20">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Left column */}
          <section className="md:col-span-7">
            <div className="mb-6">
              <Image
                src={"/logo-nbr.png"}
                width={200}
                height={200}
                alt="Logo Numa Trans"
                className={`md:w-[102px] w-[100px] h-[45px] object-contain `}
              />
            </div>

            <p className="mb-1 max-w-xl paragraph text-white/70">
              Reliable motorbike rental service in Bali
            </p>
            <p className="mb-10 lg:mb-[129px] paragraph font-medium text-white">
              Open 24 Hours
            </p>

            <h3 className="mb-3 paragraph font-semibold uppercase tracking-wider text-white">
              Location
            </h3>
            <address className="not-italic text-white/70 leading-relaxed paragraph">
              Br tangkeban, Cemagi, Kec. Mengwi,
              <br />
              Kabupaten Badung, Bali 08361
            </address>

            <div className="mt-10 flex items-center gap-4">
              <SocialIcon label="LinkedIn" href="https://www.linkedin.com">
                {/* LinkedIn */}
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    fill="currentColor"
                    d="M4.98 3.5C4.98 4.88 3.87 6 2.5 6S0 4.88 0 3.5 1.12 1 2.5 1 4.98 2.12 4.98 3.5zM0 8.98h5V24H0zM8 8.98h4.8v2.05h.07c.67-1.27 2.3-2.6 4.73-2.6 5.06 0 6 3.33 6 7.66V24h-5v-6.78c0-1.62-.03-3.71-2.26-3.71-2.26 0-2.61 1.77-2.61 3.6V24H8z"
                  />
                </svg>
              </SocialIcon>
              <SocialIcon label="Facebook" href="https://www.facebook.com">
                {/* Facebook */}
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    fill="currentColor"
                    d="M22 12.07C22 6.48 17.52 2 11.93 2S1.86 6.48 1.86 12.07c0 5.03 3.68 9.2 8.49 9.93v-7.02H7.9v-2.91h2.45V9.41c0-2.42 1.44-3.76 3.64-3.76 1.06 0 2.18.19 2.18.19v2.4h-1.22c-1.2 0-1.57.75-1.57 1.52v1.83h2.67l-.43 2.91h-2.24V22c4.81-.73 8.49-4.9 8.49-9.93z"
                  />
                </svg>
              </SocialIcon>
              <SocialIcon label="Instagram" href="https://www.instagram.com">
                {/* Instagram */}
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    fill="currentColor"
                    d="M7 2C4.24 2 2 4.24 2 7v10c0 2.76 2.24 5 5 5h10c2.76 0 5-2.24 5-5V7c0-2.76-2.24-5-5-5H7zm10 2a3 3 0 0 1 3 3v10a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3V7a3 3 0 0 1 3-3h10zm-5 3.5A5.5 5.5 0 1 0 17.5 13 5.507 5.507 0 0 0 12 7.5zm0 2A3.5 3.5 0 1 1 8.5 13 3.5 3.5 0 0 1 12 9.5zm5.75-3.25a.75.75 0 1 0 .75.75.75.75 0 0 0-.75-.75z"
                  />
                </svg>
              </SocialIcon>
            </div>
          </section>

          {/* Middle column */}
          <nav aria-labelledby="quick-links" className="md:col-span-2">
            <h2
              id="quick-links"
              className="mb-6 text-xl text-white font-semibold"
            >
              Quick Links
            </h2>
            <ul className="grid gap-4 text-white/70">
              <li>
                <Link href="#" className="hover:underline">
                  Home
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:underline">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:underline">
                  Our Catalog
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:underline">
                  Contact Us
                </Link>
              </li>
            </ul>
          </nav>

          {/* Right column */}
          <section
            aria-labelledby="contact"
            className="md:col-span-3 flex flex-col h-full"
          >
            <h2 id="contact" className="mb-6 text-xl  text-white font-semibold">
              Contact
            </h2>
            <ul className="grid gap-4 text-white/70">
              <li>
                <a href="tel:+6289679221346" className="hover:underline">
                  0896 7922 1346
                </a>
              </li>
              <li>
                <a href="tel:+6281337339479" className="hover:underline">
                  0813 3733 9479
                </a>
              </li>
              <li>
                <a
                  href="mailto:nyomanbalirental@gmail.com"
                  className="break-all hover:underline"
                >
                  nyomanbalirental@gmail.com
                </a>
              </li>
            </ul>
            <span className="text-white lg:mt-auto max-lg:mt-10 flex lg:self-end">
              © RyugaStudio, Inc 2025
            </span>
          </section>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
