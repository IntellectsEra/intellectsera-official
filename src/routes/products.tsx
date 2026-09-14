import { createFileRoute } from "@tanstack/react-router";
import { CTAButton, Eyebrow, GlassCard, Heading, Pill, RingMotif, Section } from "@/components/site/ui";
import { Reveal } from "@/components/site/Reveal";
import smartHoursImg from "@/assets/smarthours.jpg";
import technologyImg from "@/assets/technology.jpg";

const TITLE = "Our Digital Products | Intellectsera Technologies";
const DESCRIPTION =
  "SmartHours, ERP, CRM, LMS, E-Commerce, Tamil Origin, Intellects Choice and FitShort — digital products built by Intellectsera Technologies around real-world needs.";

export const Route = createFileRoute("/products")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:url", content: "/products" },
    ],
    links: [{ rel: "canonical", href: "/products" }],
  }),
  component: Products,
});

const ecosystem = [
  {
    no: "01",
    name: "ERP",
    tagline: "Connected Operations. Smarter Business Management.",
    body: [
      "A business-focused technology solution designed to bring essential operational processes into a more connected digital environment.",
      "Built around the need for visibility, structure and efficiency, ERP brings business functions closer together through technology.",
    ],
  },
  {
    no: "02",
    name: "CRM",
    tagline: "Relationships That Drive Growth.",
    body: [
      "Customer relationships are at the heart of every successful business.",
      "Our CRM solution is designed to help businesses organise customer information, interactions and engagement while creating a more connected approach to relationship management.",
    ],
  },
  {
    no: "03",
    name: "LMS",
    tagline: "Learning, Structured Digitally.",
    body: [
      "Modern learning requires more than content. It requires accessibility, organisation and meaningful engagement.",
      "Our LMS solution is designed to provide a structured digital environment for managing and delivering learning experiences.",
    ],
  },
  {
    no: "04",
    name: "E-Commerce",
    tagline: "Commerce Without Boundaries.",
    body: [
      "Digital commerce has changed the way businesses connect with customers.",
      "Our E-Commerce solution is designed to help businesses create digital storefronts and experiences that make discovering, engaging and purchasing products more seamless.",
    ],
  },
  {
    no: "05",
    name: "Tamil Origin",
    tagline: "Technology With Roots. Innovation With Identity.",
    body: [
      "Tamil Origin explores the intersection of technology, culture and identity through a distinctive digital experience.",
      "Built around the richness of Tamil heritage, the concept represents our belief that technology can preserve identity while creating new digital possibilities.",
    ],
  },
  {
    no: "06",
    name: "Intellects Choice",
    tagline: "Discover. Choose. Experience.",
    body: [
      "Intellects Choice is a digital product concept centred around discovery, selection and digital engagement.",
      "Designed to bring curated choices into a meaningful digital experience.",
    ],
  },
  {
    no: "07",
    name: "FitShort",
    tagline: "Fitness In a Faster Digital World.",
    body: [
      "FitShort brings together fitness, short-form content and digital engagement in a modern product experience.",
      "Created around the way today's audiences discover, consume and interact with digital content.",
    ],
  },
];

const technology = [
  { title: "Strategy", body: "Understanding the opportunity before defining the solution." },
  { title: "UX & UI", body: "Creating experiences that feel intuitive and purposeful." },
  {
    title: "Engineering",
    body: "Building reliable digital foundations around product requirements.",
  },
  {
    title: "Scalability",
    body: "Thinking beyond launch and designing for future possibilities.",
  },
  {
    title: "Experience",
    body: "Ensuring technology feels useful to the people who use it.",
  },
];

function Products() {
  return (
    <>
      <Section className="pt-10">
        <div className="grid gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
          <Reveal>
            <Eyebrow>Our Products</Eyebrow>
            <Heading as="h1" className="mt-6 text-4xl md:text-5xl">
              We Build Products With Purpose.
            </Heading>
            <div className="mt-7 space-y-5 text-base leading-relaxed text-muted-foreground">
              <p>
                At Intellectsera Technologies, we create digital products designed around
                real-world needs, emerging opportunities and meaningful user experiences.
              </p>
              <p>
                From education and business operations to customer engagement, commerce,
                culture and fitness, our growing product ecosystem reflects our belief that
                technology should be useful, intuitive and built to create value.
              </p>
            </div>
            <div className="mt-9">
              <CTAButton to="/contact">Contact Our Team</CTAButton>
            </div>
            <div className="mt-9 flex flex-wrap gap-3">
              {["Education", "Business", "Commerce", "Culture", "Fitness"].map((p) => (
                <Pill key={p}>{p}</Pill>
              ))}
            </div>
          </Reveal>
          <Reveal delay={120}>
            <div className="glass-panel overflow-hidden rounded-3xl p-2">
              <img
                src={technologyImg}
                alt="Digital product interfaces glowing in teal on a dark background"
                width={1280}
                height={912}
                className="h-full w-full rounded-2xl object-cover"
              />
            </div>
          </Reveal>
        </div>
      </Section>

      <Section className="overflow-hidden">
        <RingMotif className="-right-48 top-6 hidden lg:block" />
        <Reveal>
          <GlassCard hover={false} className="md:p-14">
            <Eyebrow>Product Philosophy</Eyebrow>
            <Heading className="mt-6">Ideas Become Valuable When They Become Useful.</Heading>
            <div className="mt-7 grid gap-8 md:grid-cols-2">
              <div className="space-y-5 text-base leading-relaxed text-muted-foreground">
                <p>A great product begins with a simple question:</p>
                <p className="font-display text-xl text-teal">What problem are we solving?</p>
                <p>
                  We look beyond features and functionality to understand the people,
                  behaviours and opportunities behind every product.
                </p>
              </div>
              <div className="space-y-5 text-base leading-relaxed text-muted-foreground">
                <p>Our product-building approach brings together:</p>
                <p className="glass-panel rounded-xl px-5 py-4 font-display text-sm uppercase tracking-[0.14em]">
                  Research → Strategy → Design → Technology → Experience
                </p>
                <p>
                  The result is digital products created not simply to exist, but to solve,
                  simplify and evolve.
                </p>
              </div>
            </div>
          </GlassCard>
        </Reveal>
      </Section>

      <Section>
        <Reveal>
          <div className="glass-panel grid gap-10 overflow-hidden rounded-3xl p-8 md:p-12 lg:grid-cols-2 lg:items-center">
            <div>
              <Eyebrow>Featured Product</Eyebrow>
              <h2 className="mt-6 font-display text-3xl uppercase tracking-[0.1em] md:text-4xl">
                Smart Hours
              </h2>
              <p className="mt-4 text-lg text-teal">
                Smarter Learning Starts With Better Digital Experiences.
              </p>
              <div className="mt-6 space-y-4 text-base leading-relaxed text-muted-foreground">
                <p>
                  SmartHours is our EdTech platform created to bring technology and learning
                  together through a structured digital environment.
                </p>
                <p>
                  Designed with the modern learner in mind, SmartHours reflects our belief
                  that technology can make learning more accessible, organised and engaging.
                </p>
                <p>It is more than a digital platform.</p>
                <p>It is our vision for a smarter learning experience.</p>
              </div>
              <div className="mt-8">
                <CTAButton to="/contact">Visit SmartHours</CTAButton>
              </div>
            </div>
            <img
              src={smartHoursImg}
              alt="Glowing teal layered glass structure representing learning technology"
              width={1280}
              height={912}
              loading="lazy"
              className="h-full w-full rounded-2xl object-cover"
            />
          </div>
        </Reveal>
      </Section>

      <Section>
        <Reveal>
          <Eyebrow>Our Digital Product Ecosystem</Eyebrow>
          <Heading className="mt-6">Built Around Different Possibilities.</Heading>
          <p className="mt-5 max-w-2xl text-base text-muted-foreground">
            Our product ecosystem spans multiple categories, each created with a distinct
            purpose and digital experience.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {ecosystem.map((p, i) => (
            <Reveal key={p.name} delay={(i % 2) * 90}>
              <GlassCard className="flex h-full flex-col">
                <span className="font-display text-xs tracking-[0.24em] text-teal">
                  {p.no}
                </span>
                <h3 className="mt-4 font-display text-2xl uppercase tracking-[0.08em]">
                  {p.name}
                </h3>
                <p className="mt-3 text-base text-teal">{p.tagline}</p>
                <div className="mt-4 flex-1 space-y-3 text-sm leading-relaxed text-muted-foreground">
                  {p.body.map((b) => (
                    <p key={b}>{b}</p>
                  ))}
                </div>
                <div className="mt-7">
                  <CTAButton to="/contact" variant="ghost">
                    Contact Our Team
                  </CTAButton>
                </div>
              </GlassCard>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section>
        <Reveal>
          <Eyebrow>Technology Behind The Products</Eyebrow>
          <Heading className="mt-6">Built for Possibility.</Heading>
          <p className="mt-5 max-w-2xl text-base text-muted-foreground">
            Our multidisciplinary capabilities allow us to approach product development from
            multiple dimensions.
          </p>
        </Reveal>
        <div className="mt-12 grid gap-6 md:grid-cols-3 lg:grid-cols-5">
          {technology.map((t, i) => (
            <Reveal key={t.title} delay={i * 70}>
              <GlassCard className="h-full p-6">
                <h3 className="font-display text-base uppercase tracking-[0.14em] text-teal">
                  {t.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{t.body}</p>
              </GlassCard>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section className="pb-8">
        <Reveal>
          <div className="glass-panel rounded-3xl p-10 text-center md:p-16">
            <Heading className="mx-auto max-w-2xl">
              Have a Product Idea? Let's Talk About It.
            </Heading>
            <div className="mt-9">
              <CTAButton to="/contact">Contact Our Team</CTAButton>
            </div>
          </div>
        </Reveal>
      </Section>
    </>
  );
}
