import type { Metadata } from "next";
import Image from "next/image";
import { Hero } from "@/components/Hero";
import { CTABanner } from "@/components/CTABanner";
import { SectionHeading } from "@/components/SectionHeading";
import { pageMetadata, contact } from "@/lib/site";

export const metadata: Metadata = {
  title: "Tyres & Air Conditioning",
  description: pageMetadata.tyres.description,
  openGraph: {
    title: pageMetadata.tyres.title,
    description: pageMetadata.tyres.description,
  },
};

const tyreServices = [
  {
    title: "Tyre Supply & Fitting",
    description:
      "New tyres to suit your vehicle and your budget, supplied and fitted while you wait. Just give us your registration or tyre size and we'll sort the rest.",
    image: "https://images.unsplash.com/photo-1580273916550-e323be2ae537?w=800&q=80",
  },
  {
    title: "Air Conditioning Recharge",
    description:
      "Air con not blowing cold? We recharge and re-gas your system so it cools properly again — ideal before the warmer months.",
    image: "https://images.unsplash.com/photo-1625047509168-a7026f36de04?w=800&q=80",
  },
  {
    title: "Air Conditioning Repairs",
    description:
      "If there's a leak or fault in your air conditioning, we'll diagnose it and put it right, so you're comfortable in the car whatever the weather.",
    image: "https://images.unsplash.com/photo-1530046339160-ce3e530c7d2f?w=800&q=80",
  },
  {
    title: "Punctures & Tyre Checks",
    description:
      "Puncture repairs where it's safe to do so, plus tread and pressure checks to keep you legal and safe on the road.",
    image: "https://images.unsplash.com/photo-1487754180451-c456f719a1fc?w=800&q=80",
  },
];

export default function TyresPage() {
  return (
    <>
      <Hero
        eyebrow="Tyres & Air Conditioning"
        title="Tyres fitted and air con sorted"
        description="Tyre supply and fitting plus air conditioning recharge and repair at our Oldbury garage — quick, fairly-priced and done properly."
        image="https://images.unsplash.com/photo-1580273916550-e323be2ae537?w=1200&q=80"
        imageAlt="New tyres ready to be fitted"
        primaryCta={{ label: "Book Your Vehicle In", href: "/contact" }}
        phoneCta={{ label: `Call ${contact.phone}`, href: contact.phoneHref }}
        compact
      />

      <section className="py-12">
        <div className="mx-auto w-full max-w-screen-2xl px-4 lg:px-5">
          <SectionHeading
            eyebrow="What we do"
            title="Tyres, air con & everyday essentials"
            description="From new tyres and puncture repairs to air conditioning recharge and repair, we keep your vehicle safe and comfortable — with the same honest approach we bring to every job."
            align="center"
          />
        </div>
      </section>

      <section className="pb-20">
        <div className="mx-auto w-full max-w-screen-2xl px-4 lg:px-5">
          <div className="grid gap-8 sm:grid-cols-2">
            {tyreServices.map((item) => (
              <div key={item.title} className="group overflow-hidden border border-border">
                <div className="relative aspect-[16/10] overflow-hidden">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-width: 640px) 100vw, 50vw"
                  />
                </div>
                <div className="p-6">
                  <h3 className="font-serif text-2xl font-medium">{item.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-surface py-12">
        <div className="mx-auto w-full max-w-3xl px-4 text-center lg:px-5">
          <SectionHeading
            eyebrow="One garage, everything covered"
            title="Tyres, MOTs and servicing in one place"
            description="Because we handle tyres and air conditioning alongside MOTs, servicing and repairs, you only need to deal with one trusted local team — from first inspection to final drive-away."
            align="center"
          />
        </div>
      </section>

      <CTABanner
        title="Need tyres or air con sorted?"
        description="Call us on Broadwell Business Park, Oldbury, or drop by the garage and we'll take a look and give you an honest quote."
      />
    </>
  );
}
