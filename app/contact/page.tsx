import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  path: "/contact",
  title: "Contact Power Rush | Questions, Orders and Partnerships",
  description:
    "Ask the Power Rush team about products, orders, wholesale or working together. Send a message and a real person will reply. Or try the FAQ first.",
});

export default function ContactPage() {
  return (
    <>
      <main className="relative flex-1 overflow-hidden bg-black font-body text-white">
        <Navbar />

        {/* Header */}
        <section className="px-4 pt-36 pb-48 text-center sm:px-8 sm:pt-40 lg:pb-56">
          <h1 className="font-wide text-[clamp(2.75rem,8vw,6rem)] font-bold uppercase leading-none text-rush-sky">
            Get in touch

          </h1>
          <p className="mt-4 font-wide text-sm font-bold uppercase tracking-wide sm:text-base">
            We&rsquo;d love to hear from you!
          </p>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-white/75">
        Have a question about our products, your order or working with us? Send us a message and our team will get back to you soon. 
          </p>
        </section>

        {/* Form panel with the sideways logo sliding behind it */}
        <section aria-label="Send us a message" className="relative isolate">
          {/* Sideways logo: top half sits above the panel, bottom half shows blurred through it */}
        

          <div className="bg-[#f5f5fb] px-4 py-14 text-black sm:px-8 sm:py-16 lg:py-20">
            <div className="mx-auto max-w-5xl">
              <ContactForm />
            </div>
          </div>
        </section>
        
      </main>
      <Footer />
    </>
  );
}
