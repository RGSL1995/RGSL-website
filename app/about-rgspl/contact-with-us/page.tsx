import type { Metadata } from "next";
import Image from "next/image";
import { PageHero } from "@/components/PageHero";

export const metadata: Metadata = {
  title: "Contact with us",
};

export default function ContactWithUsPage() {
  return (
    <div className="w-full">
      <PageHero title="Contact with us" />

      <section className="bg-white">
        <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-12 items-center">
            <div className="md:col-span-5">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg shadow-md border border-black/10">
                <Image
                  src="/images/about-corporate.jpg"
                  alt="RGSPL Corporate Office"
                  fill
                  className="object-cover"
                />
              </div>
            </div>

            <div className="md:col-span-7 space-y-5">
              <h3 className="text-xl sm:text-2xl font-bold text-[#0c343d]">
                Get in touch with us for personalized investment solutions and
                expert financial guidance.
              </h3>
              <p className="text-[15.5px] text-[#1c1c1c]/80">
                Empowering your financial growth with trust and expertise.
              </p>

              <div className="space-y-3 pt-2 text-[15px]">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-semibold text-[#0c343d] w-24">
                    E-Mail :-
                  </span>
                  <a
                    href="mailto:admin@rgslgroup.com"
                    className="text-[#0c343d] underline hover:opacity-80"
                  >
                    admin@rgslgroup.com
                  </a>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-semibold text-[#0c343d] w-24">
                    Website :-
                  </span>
                  <a
                    href="https://www.rgslgroup.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#0c343d] underline hover:opacity-80"
                  >
                    www.rgslgroup.com
                  </a>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-semibold text-[#0c343d] w-24">
                    Call us :-
                  </span>
                  <a
                    href="tel:+919810278244"
                    className="text-[#0c343d] underline hover:opacity-80"
                  >
                    +91 9810 27 8244
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Corporate Office */}
      <section className="bg-[#f9f9f9] border-t border-black/10">
        <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8 space-y-6">
          <div className="space-y-2">
            <h3 className="text-2xl font-bold text-[#0c343d]">
              Corporate Office
            </h3>
            <p className="text-[15.5px] text-[#1c1c1c]/85">
              Unit No. 27-01 &amp; 27-02, Silver Tower, Wave One, Sector 18,
              Noida – 201301, Uttar Pradesh, India.
            </p>
          </div>
          <div className="space-y-3">
            <h3 className="text-lg font-bold text-[#0c343d]">Location Map</h3>
            <div className="overflow-hidden rounded-lg border border-black/10 shadow-sm">
              <iframe
                title="Corporate Office Location Map"
                src="https://maps-api-ssl.google.com/maps?hl=en-US&ll=28.569935,77.322889&output=embed&q=28.569755,77.322991&z=17"
                className="h-80 w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Registered Office */}
      <section className="bg-white border-t border-black/10">
        <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8 space-y-6">
          <div className="space-y-2">
            <h3 className="text-2xl font-bold text-[#0c343d]">
              Registered Office
            </h3>
            <p className="text-[15.5px] text-[#1c1c1c]/85">
              208 &amp; 210, Jain Bhawan, 18/12, W.E.A., Karol Bagh, New Delhi-
              110005, India
            </p>
          </div>
          <div className="space-y-3">
            <h3 className="text-lg font-bold text-[#0c343d]">Location Map</h3>
            <div className="overflow-hidden rounded-lg border border-black/10 shadow-sm">
              <iframe
                title="Registered Office Location Map"
                src="https://maps-api-ssl.google.com/maps?hl=en-US&ll=28.645653,77.195647&output=embed&q=28.645713,77.195631&z=17"
                className="h-80 w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
