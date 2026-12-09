import React from "react";
import Link from "next/link";
import Image from "next/image";
import {
  FOOTER_POLICIES,
  FOOTER_SUPPORT,
  FOOTER_LEGAL_LINKS,
} from "@/data/siteData";

export function SiteFooter() {
  return (
    <footer className="w-full mt-auto">
      {/* Main Footer Section */}
      <div className="relative bg-[#0f172a] text-white">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-10 pointer-events-none"
          style={{ backgroundImage: "url('/images/hero-finance.jpg')" }}
        />
        <div className="relative mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-3">
            {/* Column 1: Company Policies */}
            <div>
              <h4 className="font-sans text-base font-semibold text-[#fff2cc] mb-4">
                Company Policies
              </h4>
              <ul className="space-y-2.5 text-sm">
                {FOOTER_POLICIES.map((item) => (
                  <li key={item.label}>
                    <Link
                      href={item.href}
                      className="text-white/85 hover:text-[#fff2cc] hover:underline transition-colors"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 2: Customer Support */}
            <div>
              <h4 className="font-sans text-base font-semibold text-[#fff2cc] mb-4">
                Customer Support
              </h4>
              <ul className="space-y-2.5 text-sm">
                {FOOTER_SUPPORT.map((item) => (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-white/85 hover:text-[#fff2cc] hover:underline transition-colors"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 3: Tagline & Contact */}
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <Image
                  src="/images/image.png"
                  alt="Rajasthan Global Securities Pvt. Ltd. Logo"
                  width={52}
                  height={52}
                  className="h-13 w-13 object-contain"
                />
                <span className="font-serif text-base font-bold text-[#fff2cc]">
                  RGSPL Group
                </span>
              </div>
              <p className="text-sm font-medium text-white/95 leading-relaxed">
                Empowering your financial growth with trust and expertise.
              </p>
              <div className="space-y-1.5 text-sm">
                <p>
                  <a
                    href="mailto:admin@rgslgroup.com"
                    className="text-[#fff2cc] hover:underline"
                  >
                    admin@rgslgroup.com
                  </a>
                </p>
                <p>
                  <a
                    href="tel:+919810278244"
                    className="text-white/90 hover:text-[#fff2cc] hover:underline"
                  >
                    +91 9810 27 8244
                  </a>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Legal & WhatsApp Bar */}
      <div className="bg-[#f9f9f9] border-t border-black/10">
        <div className="mx-auto flex max-w-6xl flex-col sm:flex-row sm:flex-wrap items-start sm:items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-[#1c1c1c]">
            {FOOTER_LEGAL_LINKS.map((link) =>
              link.external ? (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#0c343d] hover:underline transition-colors"
                >
                  {link.label}
                </a>
              ) : (
                <Link
                  key={link.label}
                  href={link.href}
                  className="hover:text-[#0c343d] hover:underline transition-colors"
                >
                  {link.label}
                </Link>
              )
            )}
          </div>

          <a
            href="https://wa.me/919810278244"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat on WhatsApp"
            className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-4 py-1.5 text-xs font-semibold text-white shadow-sm hover:bg-[#20bd5a] transition-colors"
          >
            <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24">
              <path d="M12.031 2c-5.516 0-9.969 4.453-9.969 9.969 0 1.766.469 3.484 1.344 5l-1.406 5.156 5.281-1.375c1.469.797 3.109 1.219 4.75 1.219 5.516 0 9.969-4.453 9.969-9.969S17.547 2 12.031 2zm5.813 14.125c-.25.703-1.438 1.344-2 1.422-.516.078-1.172.109-1.906-.125-.453-.141-1.031-.328-1.766-.656-3.094-1.344-5.109-4.469-5.266-4.672-.156-.203-1.266-1.688-1.266-3.219 0-1.531.797-2.281 1.078-2.594.281-.313.625-.391.828-.391.203 0 .406 0 .594.016.188.016.438-.078.688.531.25.609.859 2.094.938 2.25.078.156.125.344.031.547-.094.203-.156.328-.313.5-.156.172-.328.391-.469.531-.156.156-.313.328-.141.641.172.313.781 1.297 1.672 2.094 1.156 1.031 2.125 1.344 2.438 1.5.313.156.484.125.672-.078.188-.203.781-.906.984-1.219.203-.313.422-.266.703-.156.281.109 1.797.844 2.109 1 .313.156.516.234.594.359.078.125.078.734-.172 1.438z" />
            </svg>
            <span>WhatsApp</span>
          </a>
        </div>
      </div>

      {/* Social Links Bar */}
      <div className="bg-[#393636] py-5">
        <div className="mx-auto flex max-w-6xl items-center justify-center gap-6 px-4">
          <a
            href="https://www.linkedin.com/company/rajasthan-global-securities-private-limited"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="text-white/90 hover:text-[#fff2cc] transition-colors"
          >
            <svg className="h-6 w-6 fill-current" viewBox="0 0 24 24">
              <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
            </svg>
          </a>
          <a
            href="https://www.instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
            className="text-white/90 hover:text-[#fff2cc] transition-colors"
          >
            <svg className="h-6 w-6 fill-current" viewBox="0 0 24 24">
              <path d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2m-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6m9.65 1.5a1.25 1.25 0 0 1 1.25 1.25A1.25 1.25 0 0 1 17.25 8 1.25 1.25 0 0 1 16 6.75a1.25 1.25 0 0 1 1.25-1.25M12 7a5 5 0 0 1 5 5 5 5 0 0 1-5 5 5 5 0 0 1-5-5 5 5 0 0 1 5-5m0 2a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3z" />
            </svg>
          </a>
          <a
            href="https://www.facebook.com"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Facebook"
            className="text-white/90 hover:text-[#fff2cc] transition-colors"
          >
            <svg className="h-6 w-6 fill-current" viewBox="0 0 24 24">
              <path d="M12 2.04c-5.5 0-10 4.49-10 10.02 0 5 3.66 9.15 8.44 9.9v-7H7.9v-2.9h2.54V9.85c0-2.51 1.49-3.89 3.78-3.89 1.09 0 2.23.19 2.23.19v2.47h-1.26c-1.24 0-1.63.77-1.63 1.56v1.88h2.78l-.45 2.9h-2.33v7a10 10 0 0 0 8.44-9.9c0-5.53-4.5-10.02-10-10.02z" />
            </svg>
          </a>
        </div>
      </div>
    </footer>
  );
}
