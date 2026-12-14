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

    </footer>
  );
}
