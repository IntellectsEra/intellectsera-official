import { createFileRoute } from "@tanstack/react-router";
import { CTAButton, Eyebrow, GlassCard, Heading, RingMotif, Section } from "@/components/site/ui";
import { Reveal } from "@/components/site/Reveal";
import brandingImg from "@/assets/branding.jpg";

const TITLE = "Branding, Websites, Apps & Lead Generation | Intellectsera Services";
const DESCRIPTION =
  "Branding, website development, mobile and web application development, B2B and B2C lead generation and ad shoot services from Intellectsera Technologies.";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:url", content: "/services" },
    ],
    links: [{ rel: "canonical", href: "/services" }],
  }),
  component: Services,
});

const approach = [
  { title: "Understand", body: "We listen, research and identify the real opportunity." },
  { title: "Strategise", body: "We define the direction before execution begins." },
  {
    title: "Create",
    body: "We turn strategy into compelling brands and digital experiences.",
  },
  { title: "Build", body: "We engineer reliable and purposeful digital solutions." },
  {
    title: "Grow",
    body: "We help connect your business with the right audience and opportunities.",
  },
];

type Service = {
  no: string;
  name: string;
  title: string;
  body: string[];
  list?: string[];
  cta: string;
  split?: { label: string; body: string }[];
};

const services: Service[] = [
  {
    no: "01",
    name: "Branding",
    title: "Build a Brand People Remember.",
    body: [
      "As a branding company, we create identities that bring together strategy, positioning, visual identity and communication to give businesses a distinctive voice in their market.",
    ],
    list: [
      "Brand Strategy",
      "Brand Identity",
      "Visual Language",
      "Creative Direction",
      "Marketing Collateral",
      "Digital Brand Presence",
    ],
    cta: "Discuss Your Brand",
  },
  {
    no: "02",
    name: "Website Development",
    title: "Your Website Should Work Like a Business Asset.",
    body: [
      "A website should do more than look professional. It should communicate your value, build credibility, guide visitors and create opportunities.",
      "We design and develop premium, responsive websites that combine strategic storytelling, intuitive UX, strong visual design and purposeful functionality.",
    ],
    cta: "Talk To Our Team",
  },
  {
    no: "03",
    name: "Mobile App Development",
    title: "From Concept to Mobile Experience.",
    body: [
      "We transform ideas and business requirements into intuitive mobile applications designed around usability, performance and meaningful digital experiences.",
      "Whether you're building a customer-facing application or digitising an internal process, we focus on creating technology that serves a purpose.",
    ],
    cta: "Discuss Your App Idea",
  },
  {
    no: "04",
    name: "Web Application Development",
    title: "Software Designed Around Your Business.",
    body: [
      "As a software solution company, we create custom web applications designed around your workflows, users, processes and business objectives.",
      "From operational platforms to customer-facing digital systems, we combine thoughtful UX with robust engineering to create solutions that work around your business.",
    ],
    cta: "Discuss Your Requirement",
  },
  {
    no: "05",
    name: "B2B & B2C Lead Generation",
    title: "Generate Opportunities.",
    body: [
      "Our B2B and B2C lead-generation approach combines audience strategy, creative communication, campaign thinking and conversion-focused execution to help businesses connect with the people who matter.",
    ],
    split: [
      { label: "B2B", body: "Reach decision-makers, businesses and high-intent prospects." },
      { label: "B2C", body: "Connect your products and services with relevant consumers." },
    ],
    cta: "Talk To Our Growth Team",
  },
  {
    no: "06",
    name: "Ad Shoot",
    title: "Make Your Brand Worth Watching.",
    body: [
      "In a world competing for attention, ordinary content gets ignored.",
      "We create advertising content designed around storytelling, visual impact and audience attention helping businesses communicate their products and services in a way people can understand, remember and act on.",
      "From concept development to visual execution, we bring creative thinking into every frame.",
    ],
    cta: "Discuss Your Campaign",
  },
];

const why = [
  { title: "Design", body: "Creating experiences people understand and remember." },
  { title: "Technology", body: "Engineering solutions that work with purpose." },
  { title: "Strategy", body: "Connecting every decision to a larger business objective." },
  { title: "Growth", body: "Turning digital presence into meaningful opportunities." },
];

function Services() {
  return (
    <>
      <Section className="pt-10">
        <div className="grid gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
          <Reveal>
            <Eyebrow>Our Services</Eyebrow>
            <Heading as="h1" className="mt-6 text-4xl md:text-5xl">
              We Turn Ideas Into Brands, Experiences & Digital Solutions.
            </Heading>
            <div className="mt-7 space-y-5 text-base leading-relaxed text-muted-foreground">
              <p>
                Intellectsera Technologies brings strategy, creativity, technology and growth
                together to help businesses build stronger brands and better digital
                experiences.
              </p>
              <p>
                From branding and website development to mobile applications, web
                applications, lead generation and advertising content, our services are
                designed around one objective:
              </p>
              <p className="text-teal">
                Create meaningful business impact through digital.
              </p>
            </div>
            <div className="mt-9">
              <CTAButton to="/contact">Contact Our Team</CTAButton>
            </div>
          </Reveal>
          <Reveal delay={120}>
            <div className="glass-panel overflow-hidden rounded-3xl p-2">
              <img
                src={brandingImg}
                alt="Creative direction boards in a dark studio lit with teal light"
                width={1280}
                height={912}
                className="h-full w-full rounded-2xl object-cover"
              />
            </div>
          </Reveal>
        </div>
      </Section>

      <Section className="overflow-hidden">
        <RingMotif className="-left-48 top-0 hidden lg:block" />
        <Reveal>
          <Eyebrow>Our Approach</Eyebrow>
          <div className="mt-7 grid gap-8 md:grid-cols-2">
            <div className="space-y-4 text-base leading-relaxed text-muted-foreground">
              <p>
                We believe the best digital solutions don't begin with a list of features.
              </p>
              <p className="font-display text-2xl text-foreground">They begin with understanding.</p>
              <p>
                Once we understand the challenge, we bring together the right combination of
                strategy, design, technology and growth to create the solution.
              </p>
            </div>
            <div className="space-y-3">
              {[
                "What does your business need?",
                "What is holding it back?",
                "What should your customers experience?",
                "Where can technology create an advantage?",
              ].map((q) => (
                <p key={q} className="glass-panel rounded-xl px-5 py-4 text-sm text-muted-foreground">
                  {q}
                </p>
              ))}
            </div>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-6 md:grid-cols-3 lg:grid-cols-5">
          {approach.map((a, i) => (
            <Reveal key={a.title} delay={i * 70}>
              <GlassCard className="h-full p-6">
                <span className="font-display text-xs tracking-[0.24em] text-teal">
                  0{i + 1}
                </span>
                <h3 className="mt-4 font-display text-base uppercase tracking-[0.14em]">
                  {a.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{a.body}</p>
              </GlassCard>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section>
        <Reveal>
          <Eyebrow>Our Services</Eyebrow>
        </Reveal>
        <div className="mt-10 space-y-6">
          {services.map((s, i) => (
            <Reveal key={s.name} delay={i * 60}>
              <GlassCard className="grid gap-8 md:grid-cols-[0.9fr_1.1fr] md:p-12">
                <div>
                  <span className="font-display text-xs tracking-[0.24em] text-teal">
                    {s.no}
                  </span>
                  <h3 className="mt-4 font-display text-xl uppercase tracking-[0.1em]">
                    {s.name}
                  </h3>
                  <p className="mt-4 font-display text-2xl leading-tight md:text-3xl">
                    {s.title}
                  </p>
                </div>
                <div>
                  <div className="space-y-4 text-sm leading-relaxed text-muted-foreground md:text-base">
                    {s.body.map((b) => (
                      <p key={b}>{b}</p>
                    ))}
                  </div>

                  {s.list && (
                    <>
                      <p className="eyebrow mt-7">What We Can Help With</p>
                      <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                        {s.list.map((l) => (
                          <li
                            key={l}
                            className="glass-panel rounded-lg px-4 py-2.5 text-sm text-muted-foreground"
                          >
                            {l}
                          </li>
                        ))}
                      </ul>
                    </>
                  )}

                  {s.split && (
                    <div className="mt-7 grid gap-4 sm:grid-cols-2">
                      {s.split.map((sp) => (
                        <div key={sp.label} className="glass-panel rounded-xl p-5">
                          <p className="font-display text-lg text-teal">{sp.label}</p>
                          <p className="mt-2 text-sm text-muted-foreground">{sp.body}</p>
                        </div>
                      ))}
                    </div>
                  )}

                  <div className="mt-8">
                    <CTAButton to="/contact" variant="ghost">
                      {s.cta}
                    </CTAButton>
                  </div>
                </div>
              </GlassCard>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section>
        <Reveal>
          <Eyebrow>Why Intellectsera</Eyebrow>
          <Heading className="mt-6">Strategy Before Execution.</Heading>
        </Reveal>
        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {why.map((w, i) => (
            <Reveal key={w.title} delay={i * 80}>
              <GlassCard className="h-full p-6">
                <h3 className="font-display text-lg uppercase tracking-[0.14em] text-teal">
                  {w.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{w.body}</p>
              </GlassCard>
            </Reveal>
          ))}
        </div>
        <Reveal delay={120}>
          <p className="mt-8 max-w-2xl text-base text-muted-foreground">
            This combination allows us to approach every project from both creative and
            commercial perspectives.
          </p>
        </Reveal>
      </Section>

      <Section>
        <Reveal>
          <GlassCard hover={false} className="md:p-14">
            <Eyebrow>Who We Work With</Eyebrow>
            <Heading className="mt-6">Built for Ambitious Businesses.</Heading>
            <div className="mt-7 grid gap-8 md:grid-cols-2">
              <p className="text-base leading-relaxed text-muted-foreground">
                We work with businesses across diverse industries, from manufacturing and
                textiles to exports, education, fitness, ceramics, travel, professional
                services and more.
              </p>
              <div className="space-y-2 text-base text-muted-foreground">
                <p>Different industries come with different challenges.</p>
                <p>That's why we don't believe in one-size-fits-all solutions.</p>
                <p className="text-teal">We listen. We understand. We build around your reality.</p>
              </div>
            </div>
          </GlassCard>
        </Reveal>
      </Section>

      <Section className="pb-8">
        <Reveal>
          <div className="glass-panel rounded-3xl p-10 text-center md:p-16">
            <Heading className="mx-auto max-w-2xl">Have a Challenge Worth Solving?</Heading>
            <div className="mx-auto mt-7 max-w-xl space-y-2 text-base text-muted-foreground">
              <p>Maybe your brand needs a stronger identity.</p>
              <p>Maybe your website isn't creating enough opportunities.</p>
              <p>Maybe you have an application idea.</p>
              <p>Maybe your business needs custom software.</p>
              <p>Or perhaps you're looking for a better way to generate leads.</p>
              <p className="pt-3 text-teal">
                Whatever you're building, start with a conversation.
              </p>
              <p>Tell us what you're trying to achieve.</p>
              <p>We'll explore the right digital direction with you.</p>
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
