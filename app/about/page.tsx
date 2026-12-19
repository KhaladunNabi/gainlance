// app/about/page.tsx
import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/site/Breadcrumbs";
import { OrganizationJsonLd } from "@/components/site/JsonLd";
import { SITE_CONFIG } from "@/lib/site";
import { ShieldCheck, Microscope, Users, Heart, Mail } from "lucide-react";

const CONTACT_EMAIL = "gainlancebd@gmail.com";

const ogImage = `${SITE_CONFIG.url}/og-image.png`;

export const metadata: Metadata = {
  title: "About GainLance",
  description:
    "Who we are and how GainLance researches, compares and rates home office gear so you can buy with confidence.",
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    title: `About Us | ${SITE_CONFIG.name}`,
    description:
      "Learn about our research methodology, our team, and our commitment to honest, independent product reviews.",
    url: `${SITE_CONFIG.url}/about`,
    images: [{ url: ogImage, width: 1200, height: 630, alt: SITE_CONFIG.name }],
  },
  twitter: {
    card: "summary_large_image",
    title: `About Us | ${SITE_CONFIG.name}`,
    description:
      "Learn about our research methodology, our team, and our commitment to honest, independent product reviews.",
    images: [ogImage],
  },
};

const values = [
  {
    icon: Microscope,
    title: "Research-Driven & Rigorous",
    description:
      "We combine specification analysis, market research and verified buyer feedback to give you accurate product insights, and add hands-on observations whenever we have the product.",
  },
  {
    icon: ShieldCheck,
    title: "Independent & Honest",
    description:
      "Our reviews are never paid for by manufacturers. We maintain complete editorial independence, prioritizing transparency and reader trust.",
  },
  {
    icon: Users,
    title: "Reader-First Approach",
    description:
      "We write for you, not for brands. Our goal is to help you make informed buying decisions, whether or not you use our affiliate links.",
  },
  {
    icon: Heart,
    title: "Passion for Home Office Gear",
    description:
      "We enjoy researching and comparing desks, chairs, monitors and other gear that makes working from home better.",
  },
];

const evaluationSteps = [
  {
    title: "In-Depth Research & Market Analysis",
    description:
      "We study technical specifications, manufacturer details and verified buyer feedback on platforms like Amazon, looking for patterns in long-term use and filtering out suspicious reviews.",
  },
  {
    title: "Hands-On Observations When Available",
    description:
      "When we have a product in-house, we document the unboxing, setup and everyday use. Reviews that include our own hands-on notes say so.",
  },
  {
    title: "Pros & Cons Assessment",
    description:
      "We compile our findings into a transparent list of pros and cons to give you a clear, balanced perspective.",
  },
  {
    title: "Final Verdict & Honest Recommendation",
    description:
      "Finally, we assign a rating based on performance, long-term value for money, and price-to-quality ratio, helping you make a confident choice.",
  },
];

const team = [
  {
    name: "Khaladun Nabi",
    role: "Founder & Lead Product Reviewer",
    image:
      "https://gxqcukmyejzykwplipoo.supabase.co/storage/v1/object/public/image/auth.jpg",
    bio: "3 years of experience reviewing products. Search engine optimization expert dedicated to helping consumers make informed decisions.",
  },
  {
    name: "Shirin Shila",
    role: "Lead Product Reviewer",
    image:
      "https://gxqcukmyejzykwplipoo.supabase.co/storage/v1/object/public/image/Shila_Avator.jpeg",
    bio: "Home office desk products analyst with 3 years of experience in reviewing office supplies and home office products with a keen eye for detail.",
  },
];

export default function AboutPage() {
  return (
    <>
      <OrganizationJsonLd />

      <main className="flex-1">
        <div className="container mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-8">
          <Breadcrumbs
            items={[{ label: "Home", href: "/" }, { label: "About" }]}
          />
        </div>

        <div className="container mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 pb-16">
          <h1 className="font-heading text-3xl lg:text-4xl font-bold tracking-tight mb-6">
            About {SITE_CONFIG.name}
          </h1>

          <div className="prose prose-slate max-w-none">
            <p className="text-lg text-muted-foreground leading-relaxed mb-8">
              {SITE_CONFIG.description} We believe buying home office gear
              should be simple, and the best way to simplify that decision is
              through transparent, research-backed and honest reviews.
            </p>
          </div>

          {/* Core Values Section */}
          <div className="grid sm:grid-cols-2 gap-6 my-12">
            {values.map((value) => (
              <div
                key={value.title}
                className="rounded-xl border border-border bg-card p-6 hover:shadow-md transition-shadow"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary mb-4">
                  <value.icon className="h-6 w-6" />
                </div>
                <h2 className="font-heading text-lg font-semibold mb-2">
                  {value.title}
                </h2>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {value.description}
                </p>
              </div>
            ))}
          </div>

          {/* Research Process Section */}
          <section className="my-12">
            <h2 className="font-heading text-2xl font-bold tracking-tight mb-4">
              How We Research &amp; Review
            </h2>
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                At {SITE_CONFIG.name}, we are committed to honest, transparent
                and research-backed product recommendations. To keep our reviews
                comprehensive and unbiased, we combine product analysis,
                verified customer feedback and, where possible, our own hands-on
                observations.
              </p>

              <ol className="list-decimal list-inside space-y-4 marker:text-primary marker:font-semibold mt-4">
                {evaluationSteps.map((step) => (
                  <li key={step.title} className="text-muted-foreground">
                    <strong className="text-foreground font-semibold">
                      {step.title}:{" "}
                    </strong>
                    {step.description}
                  </li>
                ))}
              </ol>
            </div>
          </section>

          {/* Affiliate Disclosure Section */}
          <section className="my-12">
            <h2 className="font-heading text-2xl font-bold tracking-tight mb-4">
              Affiliate Disclosure
            </h2>
            <div className="rounded-xl bg-secondary/50 border border-border p-6">
              <p className="text-sm text-muted-foreground leading-relaxed">
                {SITE_CONFIG.name} is a participant in the Amazon Services LLC
                Associates Program, an affiliate advertising program designed to
                provide a means for sites to earn advertising fees by
                advertising and linking to Amazon.com. When you purchase through
                links on our site, we may earn a commission at no additional
                cost to you. This revenue supports our editorial operations and
                analytical tools. Our reviews and ratings are never influenced
                by affiliate relationships.
              </p>
            </div>
          </section>

          {/* Our Team Section */}
          <section className="my-12">
            <h2 className="font-heading text-2xl font-bold tracking-tight mb-4">
              Our Team
            </h2>
            <div className="grid sm:grid-cols-2 gap-6">
              {team.map((member) => (
                <div
                  key={member.name}
                  className="flex items-start gap-4 rounded-xl border border-border bg-card p-5"
                >
                  {/* Plain <img> is used because the image host isn't set up in next.config images */}
                  <img
                    src={member.image}
                    alt={member.name}
                    width={56}
                    height={56}
                    loading="lazy"
                    className="h-14 w-14 shrink-0 rounded-full object-cover bg-primary/10"
                  />
                  <div>
                    <h3 className="font-semibold">{member.name}</h3>
                    <p className="text-xs text-primary font-medium mt-0.5">
                      {member.role} | {SITE_CONFIG.name}
                    </p>
                    <p className="text-sm text-muted-foreground mt-2">
                      {member.bio}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Contact Section */}
          <section className="my-12">
            <h2 className="font-heading text-2xl font-bold tracking-tight mb-4">
              Contact Us
            </h2>
            <div className="rounded-xl border border-border bg-card p-6 flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <Mail className="h-6 w-6" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Have a question, a correction or a product you would like us
                  to look at? Write to us anytime.
                </p>
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="mt-2 inline-block text-sm font-semibold text-primary hover:underline"
                >
                  {CONTACT_EMAIL}
                </a>
              </div>
            </div>
          </section>
        </div>
      </main>
    </>
  );
}
