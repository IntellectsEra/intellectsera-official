import { createFileRoute } from "@tanstack/react-router";
import { CTAButton, Eyebrow, GlassCard, Heading, Section, RingMotif } from "@/components/site/ui";
import { Reveal } from "@/components/site/Reveal";
import brandingImg from "@/assets/branding.jpg";

const TITLE = "About Us | Intellectsera Technologies";
const DESCRIPTION =
  "Intellectsera Technologies is a multidisciplinary technology and creative company building brands, digital experiences and software solutions that move businesses forward.";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:url", content: "/about" },
    ],
    links: [{ rel: "canonical", href: "/about" }],
  }),
  component: About,
});

const capabilities = [
  {
    title: "Brand",
    body: "We create identities and digital brand experiences designed to establish recognition, distinction and trust.",
  },
  {
    title: "Code",
    body: "We engineer websites, web applications, mobile applications and software solutions around real-world requirements.",
  },
  {
    title: "Strategy",
    body: "We connect creative and technical execution to clear business objectives.",
  },
  {
    title: "Growth",
    body: "We help businesses create stronger digital visibility and meaningful B2B and B2C opportunities.",
  },
];

const numbers = [
  { value: "2025", label: "Year Intellectsera Began" },
  { value: "10+", label: "Industries Reached" },
  { value: "50,000+", label: "Lines of Handcrafted Code" },
  { value: "100%", label: "Passion & Focus" },
];

function About() {
  return (
    <>
      <Section className="pt-10">
        <div className="grid gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
          <Reveal>
            <Eyebrow>About</Eyebrow>
            <Heading as="h1" className="mt-6 text-4xl md:text-5xl">
              We Speak Design. Think in Code. Build for Impact.
            </Heading>
            <div className="mt-7 space-y-5 text-base leading-relaxed text-muted-foreground">
              <p>
                Intellectsera Technologies is a multidisciplinary technology and creative
                company bringing together designers, developers, strategists and growth
                thinkers to create brands, digital experiences and software solutions that
                move businesses forward.
              </p>
              <p>
                Founded in 2025, we were built with a simple belief: great digital work
                happens when creative thinking and technology work as one.
              </p>
              <p>
                We don't just execute ideas. We immerse ourselves in the problem, understand
                the business behind it and build solutions with clarity, purpose and
                long-term value at the core.
              </p>
              <p>
                From creating distinctive brand identities and high-performance websites to
                developing digital products and business-focused software solutions, we
                partner with businesses to turn ambitious ideas into meaningful digital
                realities.
              </p>
              <p className="text-teal">
                10+ Industries. One multidisciplinary team. A growing technology ecosystem.
              </p>
            </div>
          </Reveal>
          <Reveal delay={120}>
            <div className="glass-panel overflow-hidden rounded-3xl p-2">
              <img
                src={brandingImg}
                alt="Dark creative studio with brand design boards"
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
          <GlassCard hover={false} className="md:p-14">
            <Eyebrow>What Drives Us</Eyebrow>
            <div className="mt-7 grid gap-8 md:grid-cols-2">
              <div className="space-y-5 text-base leading-relaxed text-muted-foreground">
                <p>
                  Our mission is to create thoughtful, future-ready digital solutions that
                  help businesses, brands and people operate, connect and grow better.
                </p>
                <p>
                  We combine strategy, design, technology and business thinking to create
                  work that goes beyond aesthetics or functionality.
                </p>
                <p>
                  Whether we're shaping a brand, engineering a digital platform or creating
                  our own technology products, our approach remains the same:
                </p>
              </div>
              <div className="space-y-3">
                {[
                  "Understand deeply.",
                  "Design intelligently.",
                  "Build purposefully.",
                  "Create lasting value.",
                ].map((line) => (
                  <p
                    key={line}
                    className="glass-panel rounded-xl px-5 py-4 font-display text-lg"
                  >
                    {line}
                  </p>
                ))}
              </div>
            </div>
          </GlassCard>
        </Reveal>
      </Section>

      <Section>
        <Reveal>
          <Eyebrow>Our Own Ideas</Eyebrow>
          <Heading className="mt-6">
            We Don't Just Build For Others.
            <span className="mt-2 block text-teal">We Build Our Own Ideas Too.</span>
          </Heading>
          <div className="mt-7 grid gap-6 md:grid-cols-2">
            <div className="space-y-5 text-base leading-relaxed text-muted-foreground">
              <p>Our perspective comes from both sides of the table.</p>
              <p>
                We work with businesses to solve their digital challenges — and we also
                create our own technology products.
              </p>
              <p>
                SmartHours, our EdTech platform, is one example of that product-building
                mindset.
              </p>
            </div>
            <div className="space-y-5 text-base leading-relaxed text-muted-foreground">
              <p>
                Building our own digital products gives us a deeper understanding of what it
                takes to move from idea → strategy → design → technology → real-world
                experience.
              </p>
              <p>That experience influences how we approach every client engagement.</p>
            </div>
          </div>
        </Reveal>
      </Section>

      <Section>
        <Reveal>
          <Eyebrow>Our Capabilities</Eyebrow>
          <Heading className="mt-6">Where Creativity Meets Technology.</Heading>
        </Reveal>
        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {capabilities.map((c, i) => (
            <Reveal key={c.title} delay={i * 80}>
              <GlassCard className="h-full p-6">
                <h3 className="font-display text-xl uppercase tracking-[0.14em] text-teal">
                  {c.title}
                </h3>
                <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{c.body}</p>
              </GlassCard>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section>
        <Reveal>
          <Eyebrow>By The Numbers</Eyebrow>
        </Reveal>
        <div className="mt-10 grid gap-6 md:grid-cols-4">
          {numbers.map((n, i) => (
            <Reveal key={n.label} delay={i * 80}>
              <GlassCard className="h-full p-7 text-center">
                <p className="font-display text-4xl text-teal">{n.value}</p>
                <p className="mt-3 text-xs uppercase tracking-[0.16em] text-muted-foreground">
                  {n.label}
                </p>
              </GlassCard>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section className="pb-8">
        <Reveal>
          <div className="glass-panel rounded-3xl p-10 text-center md:p-16">
            <Eyebrow>
              <span className="mx-auto">Our Promise</span>
            </Eyebrow>
            <Heading className="mx-auto mt-6 max-w-3xl">
              Think With Us. Build With Us. Grow With Us.
            </Heading>
            <div className="mx-auto mt-7 max-w-2xl space-y-4 text-base leading-relaxed text-muted-foreground">
              <p>
                Whether you come to us with a brand challenge, a software requirement, a
                digital product idea or a growth objective, we bring the same level of
                curiosity, ownership and attention to every engagement.
              </p>
              <p>We don't want to be just another technology vendor.</p>
              <p>
                We want to become the team you trust when there's something important to
                build.
              </p>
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
