import type { Metadata } from "next";
import { Hero } from "@/components/Hero";
import { ProductSection } from "@/components/ProductSection";
import { CTABanner } from "@/components/CTABanner";
import { SectionHeading } from "@/components/SectionHeading";
import { motServices, pageMetadata, contact } from "@/lib/site";

export const metadata: Metadata = {
  title: "MOT Testing",
  description: pageMetadata.mot.description,
  openGraph: {
    title: pageMetadata.mot.title,
    description: pageMetadata.mot.description,
  },
};

export default function MotTestingPage() {
  return (
    <>
      <Hero
        eyebrow="MOT Testing"
        title="MOT testing in Oldbury"
        description="MOT testing for cars, vans and commercial vehicles at our Broadwell Business Park garage. Straight-talking results and, because we're a full garage, we can put right anything that fails."
        image="https://images.unsplash.com/photo-1530046339160-ce3e530c7d2f?w=1200&q=80"
        imageAlt="Vehicle undergoing an MOT inspection in the workshop"
        primaryCta={{ label: "Book Your MOT", href: "/contact" }}
        secondaryCta={{ label: "Servicing & Repairs", href: "/servicing" }}
        phoneCta={{ label: `Call ${contact.phone}`, href: contact.phoneHref }}
        compact
      />

      <section className="py-12">
        <div className="mx-auto w-full max-w-screen-2xl px-4 lg:px-5">
          <SectionHeading
            eyebrow="MOT testing"
            title="Booked in, tested and back on the road"
            description="We test cars, vans and commercial vehicles for private motorists and local businesses alike. If you're unsure what your vehicle needs, give us a call and we'll point you in the right direction."
            align="center"
          />
        </div>
      </section>

      <section className="pb-20">
        <div className="mx-auto w-full max-w-screen-2xl space-y-20 px-4 lg:px-5">
          {motServices.map((item, index) => (
            <ProductSection
              key={item.title}
              title={item.title}
              description={item.description}
              features={item.features}
              image={item.image}
              reversed={index % 2 === 1}
            />
          ))}
        </div>
      </section>

      <CTABanner
        title="Is your MOT due?"
        description="Book your MOT today. Call us or drop by the garage on Broadwell Business Park and we'll get you booked in."
      />
    </>
  );
}
