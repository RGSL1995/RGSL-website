import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";

export const metadata: Metadata = {
  title: "Terms & Conditions",
};

export default function TermsConditionsPage() {
  return (
    <div className="w-full">
      <PageHero title="Terms & Conditions" />

      <section className="bg-white">
        <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8 space-y-6 text-[15.5px] text-[#1c1c1c]/85 leading-relaxed">
          <div className="space-y-1 border-b border-black/10 pb-5">
            <h3 className="text-xl font-bold text-[#0c343d]">
              Terms and Conditions
            </h3>
            <h3 className="text-lg font-semibold text-[#0c343d]">
              RGSPL Non-Banking Financial Company
            </h3>
            <h3 className="text-sm font-medium text-[#1c1c1c]/70 font-sans">
              Effective Date: March 21, 2023
            </h3>
          </div>

          <p>
            Welcome to the website of RGSPL Non-Banking Financial Company
            (RGSPL). By accessing or using this website, you agree to comply
            with the following Terms and Conditions. These terms govern your use
            of the RGSL website and all associated content. If you do not agree
            with these Terms and Conditions, you should refrain from accessing
            or using the website.
          </p>

          <div className="space-y-2">
            <p className="font-bold text-[#0c343d]">1. Acceptance of Terms</p>
            <p>
              By visiting or using the RGSL website, you agree to these Terms
              and Conditions in full. RGSPL reserves the right to update,
              modify, or replace these terms at any time without prior notice.
              The latest version of the Terms and Conditions will always be
              available on this page. Continued use of the website after updates
              constitutes your acceptance of the revised terms.
            </p>
          </div>

          <div className="space-y-2">
            <p className="font-bold text-[#0c343d]">
              2. Informational Purpose Only
            </p>
            <p>
              The content provided on the RGSL website is for general
              informational purposes only and does not constitute financial
              advice, consultation, or any form of professional recommendation.
            </p>
            <p>
              Visitors are encouraged to contact RGSL directly for any specific
              financial queries, products, or services.
            </p>
          </div>

          <div className="space-y-2">
            <p className="font-bold text-[#0c343d]">
              3. No Account Creation or Data Collection
            </p>
            <p>
              The RGSL website does not require log-in, account creation, or the
              submission of any personal information to access its content.
            </p>
            <p>
              RGSL does not collect, store, or process any personal data from
              website visitors.
            </p>
            <p>
              For further information, please refer to our{" "}
              <a
                href="https://drive.google.com/file/d/1-Xa35x8G_fwz_RpIK2gnASsNb8MyKBZ0/view?usp=drive_link"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#0c343d] underline"
              >
                Privacy Policy
              </a>
              .
            </p>
          </div>

          <div className="space-y-2">
            <p className="font-bold text-[#0c343d]">
              4. Intellectual Property Rights
            </p>
            <p>
              All content available on the RGSL website, including but not
              limited to text, logos, images, graphics, and design, is the
              property of RGSL and protected under copyright, trademark, and
              other applicable intellectual property laws.
            </p>
            <p>
              You may not reproduce, modify, distribute, or use any website
              content without prior written consent from RGSL.
            </p>
          </div>

          <div className="space-y-2">
            <p className="font-bold text-[#0c343d]">5. Prohibited Activities</p>
            <p>When using the RGSL website, you agree not to:</p>
            <ul className="list-disc pl-6 space-y-1">
              <li>
                Use the website for any unlawful or fraudulent purposes.
              </li>
              <li>
                Attempt to interfere with the website’s operation, including
                introducing viruses, malware, or harmful code.
              </li>
              <li>
                Copy, duplicate, or exploit website content for commercial
                purposes without RGSL’s express permission.
              </li>
              <li>
                Engage in any activity that may disrupt or damage the website or
                its servers.
              </li>
            </ul>
          </div>

          <div className="space-y-2">
            <p className="font-bold text-[#0c343d]">6. Third-Party Links</p>
            <p>
              The RGSL website may include links to third-party websites for
              informational purposes. These external links are provided for
              convenience only.
            </p>
            <p>
              RGSL does not control or endorse the content, privacy practices,
              or terms of these third-party sites.
            </p>
            <p>
              You access third-party links at your own risk, and RGSL is not
              responsible for any consequences arising from their use.
            </p>
          </div>

          <div className="space-y-2">
            <p className="font-bold text-[#0c343d]">
              7. Limitation of Liability
            </p>
            <p>
              While RGSL makes every effort to provide accurate and up-to-date
              information on the website, we do not guarantee the completeness,
              accuracy, or reliability of the content.
            </p>
            <p>
              RGSL shall not be held liable for any direct, indirect, incidental,
              or consequential damages resulting from:
            </p>
            <ul className="list-disc pl-6 space-y-1">
              <li>Your use of or inability to access the website.</li>
              <li>Reliance on website content for decisions or actions.</li>
              <li>Unauthorized access to or alteration of your communications.</li>
            </ul>
          </div>

          <div className="space-y-2">
            <p className="font-bold text-[#0c343d]">8. Website Availability</p>
            <p>
              RGSL aims to keep the website operational and accessible; however,
              we do not guarantee uninterrupted availability.
            </p>
            <p>
              The website may be temporarily unavailable due to maintenance,
              technical issues, or factors beyond RGSL’s control.
            </p>
          </div>

          <div className="space-y-2">
            <p className="font-bold text-[#0c343d]">9. Indemnification</p>
            <p>
              By using the website, you agree to indemnify and hold RGSL, its
              employees, officers, and affiliates harmless from any claims,
              damages, liabilities, or expenses (including legal fees) arising
              from your violation of these Terms and Conditions or misuse of the
              website.
            </p>
          </div>

          <div className="space-y-2">
            <p className="font-bold text-[#0c343d]">10. Governing Law</p>
            <p>
              These Terms and Conditions are governed by and construed in
              accordance with the laws of India, without regard to conflict of
              law principles. Any disputes arising out of the use of this website
              will be subject to the exclusive jurisdiction of the courts in New
              Delhi.
            </p>
          </div>

          <div className="space-y-2">
            <p className="font-bold text-[#0c343d]">
              11. Changes to Terms and Conditions
            </p>
            <p>
              RGSL reserves the right to update or amend these Terms and
              Conditions at any time. Updates will be posted on this page with
              the &quot;Effective Date&quot; clearly indicated. Users are
              encouraged to review this page periodically to stay informed about
              any changes.
            </p>
          </div>

          <div className="space-y-2">
            <p className="font-bold text-[#0c343d]">12. Contact Us</p>
            <p>
              If you have any questions, concerns, or feedback regarding these
              Terms and Conditions, please contact us - E-Mail :-{" "}
              <a
                href="mailto:rgsl1995@gmail.com"
                className="text-[#0c343d] underline"
              >
                rgsl1995@gmail.com
              </a>
            </p>
            <p>
              Address - Regd. Office : 208 &amp; 210, Jain Bhawan, 18/12,
              W.E.A., Karol Bagh, New Delhi- 110005
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
