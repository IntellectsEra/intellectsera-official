import { createFileRoute } from "@tanstack/react-router";
import { CTAButton, Eyebrow, GlassCard, Heading, Pill, RingMotif, Section } from "@/components/site/ui";
import { Reveal } from "@/components/site/Reveal";
import heroImg from "@/assets/hero.jpg";
import brandingImg from "@/assets/branding.jpg";
import technologyImg from "@/assets/technology.jpg";

const TITLE =
  "Branding Company & Software Solution Company | Intellectsera Technologies";
const DESCRIPTION =
  "Intellectsera Technologies is a branding company and software solution company creating powerful brands, digital products, websites, applications and technology-driven growth solutions.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:url", content: "/" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: Home,
});

const pillars = [
  {
    title: "Brand Intelligence",
    body: "We create distinctive brand identities and communication systems designed to make businesses recognisable, relevant and memorable.",
  },
  {
    title: "Technology Engineering",
    body: "We develop purposeful digital solutions from websites and mobile apps to web applications and business software.",
  },
  {
    title: "Growth Thinking",
    body: "We create B2B and B2C lead-generation strategies that turn digital attention into meaningful business conversations.",
  },
];

const capabilities: {
  label: string;
  title: string;
  body: string;
  meta?: string;
  cta: string;
}[] = [
  {
    label: "Branding",
    title: "Make Your Business Recognisable.",
    body: "We develop strategic brand identities that communicate who you are, what you stand for and why customers should choose you.",
    meta: "Brand Strategy · Brand Identity · Visual Communication · Creative Content",
    cta: "Discuss Your Brand",
  },
  {
    label: "Websites",
    title: "Your Digital Presence Should Work Harder.",
    body: "We create premium websites that combine design, usability, storytelling and conversion to turn visitors into meaningful business opportunities.",
    cta: "Talk To Our Team",
  },
  {
    label: "Mobile & Web Applications",
    title: "Turn Ideas Into Digital Experiences.",
    body: "From mobile applications to sophisticated web applications, we build technology around your users, workflows and business objectives.",
    cta: "Discuss Your Idea",
  },
  {
    label: "Lead Generation",
    title: "Attention Is Only the Beginning.",
    body: "Our B2B and B2C lead-generation solutions help businesses reach relevant audiences and create opportunities through targeted digital strategies.",
    cta: "Talk To Our Growth Team",
  },
  {
    label: "Ad Shoot",
    title: "Don't Just Show Your Product, Make People Remember It.",
    body: "We create advertising content built around story, attention, emotion and action.",
    cta: "Discuss Your Campaign",
  },
];

const products = [
  {
    name: "SmartHours",
    tagline: "Smarter Learning. Digital Possibilities.",
    body: "SmartHours is our EdTech platform, bringing technology and learning together through a structured digital experience.",
    cta: "Visit SmartHours",
  },
  {
    name: "ERP",
    tagline: "Connect Your Business.",
    body: "A technology solution designed to bring essential business processes into a more connected digital environment.",
    cta: "Contact Our Team",
  },
  {
    name: "CRM",
    tagline: "Build Stronger Customer Relationships.",
    body: "A digital solution designed to help businesses organise customer interactions and create more connected customer experiences.",
    cta: "Contact Our Team",
  },
  {
    name: "LMS",
    tagline: "Create Better Learning Experiences.",
    body: "A digital learning solution designed around structured, accessible and engaging learning environments.",
    cta: "Contact Our Team",
  },
  {
    name: "E-Commerce",
    tagline: "Turn Digital Presence Into Digital Commerce.",
    body: "Technology designed to help businesses create meaningful online shopping experiences.",
    cta: "Contact Our Team",
  },
  {
    name: "Tamil Origin",
    tagline: "Where Technology Meets Identity.",
    body: "A digital experience inspired by Tamil identity, culture and heritage.",
    cta: "Contact Our Team",
  },
  {
    name: "Intellects Choice",
    tagline: "Discover. Choose. Experience.",
    body: "A digital product concept built around curated discovery and digital engagement.",
    cta: "Contact Our Team",
  },
  {
    name: "FitShort",
    tagline: "Fitness. Content. Connection.",
    body: "A digital experience bringing fitness and modern content engagement together.",
    cta: "Contact Our Team",
  },
];

const clients = [
  "Blubox",
  "Wodfit",
  "Thangam Ceramics",
  "GK Exporters",
  "Victor Threads",
  "Senbagam Textiles",
  "Sri Shloka Flowers",
  "Joyknitts",
  "SDAT Tiruppur",
  "GlanzeuroLingo",
  "Key Vision",
  "The Stainless India",
  "ST Associates",
  "Tirupati Travels",
];

function Home() {
  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden px-5 pb-16 pt-10 md:px-8 md:pb-24">
        <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
          <Reveal>
            <Eyebrow>Intellectsera Technologies</Eyebrow>
            <Heading as="h1" className="mt-6 text-4xl md:text-6xl">
              Brands With Purpose, Technology With Intelligence.
            </Heading>
            <p className="mt-7 max-w-xl text-base leading-relaxed text-muted-foreground md:text-lg">
              Intellectsera Technologies is a branding company and software solution
              company helping ambitious businesses transform ideas into powerful brands,
              intelligent digital experiences and technology-led growth.
            </p>
            <div className="mt-9">
              <CTAButton to="/contact">Contact Our Team</CTAButton>
            </div>
            <div className="mt-10 flex flex-wrap gap-3">
              {["Branding", "Software Solutions", "Digital Products", "Growth"].map((p) => (
                <Pill key={p}>{p}</Pill>
              ))}
            </div>
          </Reveal>

          <Reveal delay={120}>
            <div className="glass-panel relative overflow-hidden rounded-3xl p-2">
              <img
                src={heroImg}
                alt="Abstract teal light rings within layered glass panels"
                width={1920}
                height={1088}
                className="h-full w-full rounded-2xl object-cover"
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* WHAT MAKES US DIFFERENT */}
      <Section className="overflow-hidden">
        <RingMotif className="-left-40 top-10 hidden lg:block" />
        <Reveal>
          <Eyebrow>What Makes Us Different</Eyebrow>
          <p className="mt-6 max-w-3xl text-lg leading-relaxed text-muted-foreground">
            From branding and creative communication to websites, mobile applications, web
            applications, software solutions and lead generation, we bring strategy,
            creativity and technology together to build what businesses need next
          </p>
          <Heading className="mt-10">We Think Beyond Execution.</Heading>
          <p className="mt-5 max-w-2xl text-base text-muted-foreground">
            That's why we combine brand thinking, technology and growth strategy instead of
            treating them as separate services.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {pillars.map((p, i) => (
            <Reveal key={p.title} delay={i * 90}>
              <GlassCard className="h-full">
                <span className="font-display text-xs tracking-[0.24em] text-teal">
                  0{i + 1}
                </span>
                <h3 className="mt-5 font-display text-xl uppercase tracking-[0.08em]">
                  {p.title}
                </h3>
                <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{p.body}</p>
              </GlassCard>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* WHAT WE CAN DO */}
      <Section>
        <div className="grid gap-12 lg:grid-cols-[1fr_0.9fr] lg:items-center">
          <Reveal>
            <Eyebrow>What We Can Do</Eyebrow>
            <Heading className="mt-6">Ideas Are Easy. Building Them Right Is Our Craft.</Heading>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground">
              Whether you're building a brand from the ground up, digitising your business
              or creating a new digital product, our capabilities are designed to take your
              idea from concept to customer.
            </p>
          </Reveal>
          <Reveal delay={100}>
            <div className="glass-panel overflow-hidden rounded-3xl p-2">
              <img
                src={brandingImg}
                alt="Dark studio desk with brand design boards under teal light"
                width={1280}
                height={912}
                loading="lazy"
                className="h-full w-full rounded-2xl object-cover"
              />
            </div>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {capabilities.map((c, i) => (
            <Reveal
              key={c.label}
              delay={(i % 2) * 90}
              className={i === 0 ? "md:col-span-2" : ""}
            >
              <GlassCard className="h-full">
                <span className="eyebrow">{c.label}</span>
                <h3 className="mt-5 font-display text-2xl leading-tight md:text-3xl">
                  {c.title}
                </h3>
                <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{c.body}</p>
                {c.meta && (
                  <p className="mt-4 text-xs uppercase tracking-[0.14em] text-teal">
                    {c.meta}
                  </p>
                )}
                <div className="mt-7">
                  <CTAButton to="/contact" variant="ghost">
                    {c.cta}
                  </CTAButton>
                </div>
              </GlassCard>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* DIGITAL PRODUCTS */}
      <Section className="overflow-hidden">
        <RingMotif className="-right-52 top-0 hidden lg:block" />
        <div className="grid gap-12 lg:grid-cols-[1fr_0.9fr] lg:items-center">
          <Reveal>
            <Eyebrow>Our Digital Products</Eyebrow>
            <Heading className="mt-6">
              We Don't Only Build For Clients.
              <span className="mt-2 block text-teal">We Build Our Own Digital Future.</span>
            </Heading>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground">
              Technology is part of our DNA. Alongside our client-focused solutions,
              Intellectsera Technologies is building a portfolio of digital products
              designed around real-world opportunities across education, business, commerce,
              culture and lifestyle.
            </p>
          </Reveal>
          <Reveal delay={100}>
            <div className="glass-panel overflow-hidden rounded-3xl p-2">
              <img
                src={technologyImg}
                alt="Laptop and phone with glowing teal interface panels on black"
                width={1280}
                height={912}
                loading="lazy"
                className="h-full w-full rounded-2xl object-cover"
              />
            </div>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {products.map((p, i) => (
            <Reveal key={p.name} delay={(i % 4) * 80}>
              <GlassCard className="flex h-full flex-col p-6">
                <h3 className="font-display text-lg uppercase tracking-[0.1em]">{p.name}</h3>
                <p className="mt-3 text-sm text-teal">{p.tagline}</p>
                <p className="mt-4 flex-1 text-sm leading-relaxed text-muted-foreground">
                  {p.body}
                </p>
                <div className="mt-6">
                  <CTAButton to="/products" variant="ghost">
                    {p.cta}
                  </CTAButton>
                </div>
              </GlassCard>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* TRUST */}
      <Section>
        <Reveal>
          <GlassCard hover={false} className="md:p-14">
            <Eyebrow>Trust</Eyebrow>
            <Heading className="mt-6">
              We Believe Every Business Has Something Worth Building.
            </Heading>
            <div className="mt-8 grid gap-8 md:grid-cols-2">
              <div className="space-y-2 text-base text-muted-foreground">
                <p>Some businesses need a stronger identity.</p>
                <p>Some need better technology.</p>
                <p>Some need a digital product.</p>
                <p>Some need a growth engine.</p>
                <p className="text-teal">And some need all four.</p>
              </div>
              <div className="space-y-4 text-base text-muted-foreground">
                <p>
                  Our job is to understand where you are today and help build what comes
                  next.
                </p>
                <p>
                  We work with businesses across technology, textiles, manufacturing,
                  exports, education, fitness, ceramics, travel, professional services and
                  more.
                </p>
              </div>
            </div>

            <p className="eyebrow mt-12">Our Clients</p>
            <div className="mt-6 flex flex-wrap gap-3">
              {clients.map((c) => (
                <Pill key={c}>{c}</Pill>
              ))}
            </div>
          </GlassCard>
        </Reveal>
      </Section>

      {/* FINAL CTA */}
      <Section className="pb-8">
        <Reveal>
          <div className="glass-panel relative overflow-hidden rounded-3xl p-10 text-center md:p-16">
            <Heading className="mx-auto max-w-3xl">Let's Build Something Valuable.</Heading>
            <div className="mx-auto mt-7 max-w-xl space-y-1 text-base text-muted-foreground">
              <p>Have a brand to build?</p>
              <p>A software idea to develop?</p>
              <p>A business to digitise?</p>
              <p>Or a growth challenge to solve?</p>
              <p className="pt-3 text-teal">Let's start with a conversation.</p>
            </div>
            <div className="mt-9">
              <CTAButton to="/contact">Contact Our Team</CTAButton>
            </div>
          </div>
        </Reveal>
      </Section>
    </>
  );
}
