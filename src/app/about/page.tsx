import type { Metadata } from "next";
import { Hero } from "@/components/Hero";
import { SectionHeading } from "@/components/SectionHeading";
import { FeatureGrid } from "@/components/FeatureGrid";
import { CTABanner } from "@/components/CTABanner";
import { pageMetadata } from "@/lib/site";

export const metadata: Metadata = {
  title: "About Us",
  description: pageMetadata.about.description,
  openGraph: {
    title: pageMetadata.about.title,
    description: pageMetadata.about.description,
  },
};

const whyChooseUs = [
  {
    title: "Independent & Local",
    description:
      "We're a proud independent garage in the heart of Oldbury — not a faceless chain. Every customer and every vehicle matters to us.",
    icon: "heart" as const,
  },
  {
    title: "Reliable Workmanship",
    description:
      "MOTs, servicing and repairs carried out by experienced technicians who take pride in doing the job properly, first time.",
    icon: "shield" as const,
  },
  {
    title: "Honest, Fair Pricing",
    description:
      "We explain exactly what your vehicle needs and what it'll cost before we start — no surprises, no unnecessary work.",
    icon: "pound" as const,
  },
];

export default function AboutPage() {
  return (
    <>
      <Hero
        eyebrow="About us"
        title="Your local garage in the heart of Oldbury"
        description="Enterprise Garage (Oldbury) Ltd is an independent vehicle repair and maintenance garage on Broadwell Business Park, looking after drivers and businesses across Oldbury and the West Midlands. From MOTs and servicing to tyres, air conditioning and repairs, we believe in reliable workmanship and honest, professional service."
        image="https://images.unsplash.com/photo-1567808291548-fc3ee04dbcf0?w=1200&q=80"
        imageAlt="Cars parked outside the garage"
        primaryCta={{ label: "Book Your MOT", href: "/contact" }}
        secondaryCta={{ label: "Our Services", href: "/mot-testing" }}
        compact
      />

      <section className="py-12">
        <div className="mx-auto w-full max-w-screen-2xl px-4 lg:px-5">
          <div className="mx-auto max-w-3xl text-center">
            <SectionHeading
              eyebrow="Our story"
              title="Keeping local drivers safely on the road"
              description="Based at Unit 4, Broadwell Business Park in Oldbury, we've built our reputation on three things: proper technical know-how, genuinely friendly service, and fair pricing. Whether it's an MOT, a full service, brakes, a clutch, tyres or air conditioning, we're here to make the whole thing simple and stress-free."
              align="center"
            />
          </div>
        </div>
      </section>

      <section className="bg-surface py-12">
        <div className="mx-auto w-full max-w-screen-2xl px-4 lg:px-5">
          <SectionHeading
            eyebrow="Why us"
            title="What sets us apart"
            align="center"
          />
          <div className="mt-12">
            <FeatureGrid features={whyChooseUs} />
          </div>
        </div>
      </section>

      <section className="py-12">
        <div className="mx-auto w-full max-w-screen-2xl px-4 lg:px-5">
          <div className="grid gap-12 lg:grid-cols-2">
            <div>
              <SectionHeading
                eyebrow="Our expertise"
                title="Mechanics you can rely on"
                description="From MOT testing and servicing to brakes, clutches, diagnostics, tyres and air conditioning, our team understands what it takes to keep a vehicle safe and reliable. Because we're a full garage, we can handle whatever your vehicle needs, all in one place."
              />
            </div>
            <div>
              <SectionHeading
                eyebrow="Private & commercial"
                title="Trusted by drivers and businesses"
                description="We look after everyday family cars and local business fleets alike. Whether it's a single MOT or keeping a set of work vans on the road, you get the same reliable workmanship and professional service every time."
              />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-foreground py-12 text-background">
        <div className="mx-auto w-full max-w-3xl px-4 text-center lg:px-5">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-background/60">
            Visit us today
          </p>
          <h2 className="mt-4 font-serif text-3xl font-medium sm:text-4xl">
            Pop in or give us a call
          </h2>
          <p className="mt-4 text-background/70">
            Book your MOT, service or repair with a local team that treats your vehicle like
            its own. No pressure, no hard sell — just honest, helpful advice.
          </p>
        </div>
      </section>

      <CTABanner />
    </>
  );
}
