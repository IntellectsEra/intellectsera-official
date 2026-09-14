import { createFileRoute } from "@tanstack/react-router";
import { CTAButton, Eyebrow, GlassCard, Heading, Pill, RingMotif, Section } from "@/components/site/ui";
import { Reveal } from "@/components/site/Reveal";

const TITLE = "Our Clients | Intellectsera Technologies";
const DESCRIPTION =
  "Intellectsera Technologies works with exporters, manufacturers, consumer brands, education platforms, sports organisations and professional services across industries.";

export const Route = createFileRoute("/clients")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:url", content: "/clients" },
    ],
    links: [{ rel: "canonical", href: "/clients" }],
  }),
  component: Clients,
});

const groups = [
  {
    category: "Exports & Global Trade",
    clients: [
      {
        name: "Blubox",
        role: "Hardware Export Business",
        body: "Supporting a business operating in the hardware export ecosystem with digital solutions designed for a globally oriented market.",
      },
      {
        name: "GK Exporters",
        role: "Flower Exporter",
        body: "A business operating within the global flower export industry, where quality, presentation and international credibility matter.",
      },
    ],
  },
  {
    category: "Manufacturing & Industrial",
    clients: [
      {
        name: "Wodfit",
        role: "Premium Hardware Brand",
        body: "A premium hardware brand where strong positioning and refined digital communication help reinforce product value.",
      },
      {
        name: "Victor Threads",
        role: "Global Sewing Thread Brand",
        body: "A global sewing thread brand operating in a highly competitive textile ecosystem, where product quality and brand trust go hand in hand.",
      },
      {
        name: "Senbagam Textiles",
        role: "Thread Manufacturing Company",
        body: "A thread manufacturing business requiring a digital presence that reflects its industrial expertise, manufacturing capabilities and market credibility.",
      },
      {
        name: "Joyknitts",
        role: "Large-Scale Socks Knitting Manufacturer",
        body: "A large-scale socks knitting manufacturing business representing the depth and scale of India's textile manufacturing ecosystem.",
      },
      {
        name: "The Stainless India",
        role: "Steel Products Brand",
        body: "A steel products brand operating within the industrial products sector, where precision, reliability and professional positioning are essential.",
      },
    ],
  },
  {
    category: "Retail & Consumer Brands",
    clients: [
      {
        name: "Thangam Ceramics",
        role: "Premium Tiles Showroom",
        body: "A premium tiles and sanitaryware destination serving customers seeking refined products and contemporary design solutions.",
      },
      {
        name: "Sri Shloka Flowers",
        role: "Florist Brand — USA",
        body: "A florist brand serving customers in the United States, combining the emotional nature of flowers with a modern consumer-facing digital presence.",
      },
    ],
  },
  {
    category: "Education & Sports",
    clients: [
      {
        name: "GlanzeuroLingo",
        role: "Online French & Dutch Learning Centre",
        body: "An online language-learning platform helping learners develop French and Dutch language skills through digital education.",
      },
      {
        name: "SDAT Tiruppur",
        role: "Sports Development Authority",
        body: "An organisation associated with sports development, where digital communication plays an important role in connecting audiences with sporting initiatives and opportunities.",
      },
    ],
  },
  {
    category: "Security & Professional Services",
    clients: [
      {
        name: "Key Vision",
        role: "CCTV & Security Services",
        body: "A security solutions business focused on helping customers protect their spaces through surveillance and security technology.",
      },
      {
        name: "ST Associates",
        role: "Tax Consultancy Business",
        body: "A professional tax consultancy business where credibility, clarity and trust are central to customer relationships.",
      },
    ],
  },
  {
    category: "Travel & Services",
    clients: [
      {
        name: "Tirupati Travels",
        role: "Travel & Transportation Business",
        body: "A travel business serving customers through transportation solutions, where accessibility, trust and customer experience are essential.",
      },
    ],
  },
];

const trust = [
  { label: "Exports", names: "Blubox · GK Exporters" },
  {
    label: "Manufacturing",
    names: "Wodfit · Victor Threads · Senbagam Textiles · Joyknitts · The Stainless India",
  },
  { label: "Retail & Consumer", names: "Thangam Ceramics · Sri Shloka Flowers" },
  { label: "Education & Sports", names: "GlanzeuroLingo · SDAT Tiruppur" },
  { label: "Security & Professional Services", names: "Key Vision · ST Associates" },
  { label: "Travel", names: "Tirupati Travels" },
];

function Clients() {
  return (
    <>
      <Section className="overflow-hidden pt-10">
        <RingMotif className="-right-52 -top-20 hidden lg:block" />
        <Reveal>
          <Eyebrow>Our Clients</Eyebrow>
          <Heading as="h1" className="mt-6 max-w-4xl text-4xl md:text-5xl">
            We work with ambitious businesses across industries.
          </Heading>
          <div className="mt-7 max-w-3xl space-y-5 text-base leading-relaxed text-muted-foreground">
            <p>
              We work with ambitious businesses and organisations across industries, helping
              them strengthen their brands, build digital experiences, embrace technology and
              create meaningful growth opportunities.
            </p>
            <p>
              From global exporters and manufacturers to premium consumer brands,
              educational platforms, sports organisations and professional service
              businesses, our client portfolio reflects the breadth of problems we solve and
              the depth of capabilities we bring.
            </p>
          </div>
          <div className="mt-9">
            <CTAButton to="/contact">Start A Conversation</CTAButton>
          </div>
        </Reveal>
      </Section>

      <Section>
        <Reveal>
          <Eyebrow>Our Client Portfolio</Eyebrow>
          <Heading className="mt-6">A Portfolio Built Across Industries.</Heading>
          <p className="mt-5 max-w-2xl text-base text-muted-foreground">
            Our work spans multiple sectors, business models and markets — giving us a broad
            perspective on how businesses operate, communicate and grow in the digital age.
          </p>
        </Reveal>

        <div className="mt-14 space-y-14">
          {groups.map((g) => (
            <div key={g.category}>
              <Reveal>
                <h3 className="font-display text-sm uppercase tracking-[0.24em] text-teal">
                  {g.category}
                </h3>
              </Reveal>
              <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {g.clients.map((c, i) => (
                  <Reveal key={c.name} delay={(i % 3) * 80}>
                    <GlassCard className="h-full p-6">
                      <h4 className="font-display text-lg uppercase tracking-[0.1em]">
                        {c.name}
                      </h4>
                      <p className="mt-2 text-xs uppercase tracking-[0.14em] text-teal">
                        {c.role}
                      </p>
                      <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                        {c.body}
                      </p>
                    </GlassCard>
                  </Reveal>
                ))}
              </div>
            </div>
          ))}
        </div>
      </Section>

      <Section>
        <Reveal>
          <GlassCard hover={false} className="md:p-14">
            <Eyebrow>Client Trust</Eyebrow>
            <Heading className="mt-6">Chosen by Businesses Across Industries.</Heading>
            <p className="mt-5 max-w-3xl text-base text-muted-foreground">
              From emerging brands to established businesses and organisations, our client
              relationships reflect a shared belief in the value of thoughtful design,
              purposeful technology and strategic digital execution.
            </p>
            <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {trust.map((t) => (
                <div key={t.label} className="glass-panel rounded-xl p-5">
                  <p className="font-display text-xs uppercase tracking-[0.2em] text-teal">
                    {t.label}
                  </p>
                  <p className="mt-3 text-sm text-muted-foreground">{t.names}</p>
                </div>
              ))}
            </div>
          </GlassCard>
        </Reveal>
      </Section>

      <Section className="pb-8">
        <Reveal>
          <div className="glass-panel rounded-3xl p-10 text-center md:p-16">
            <Heading className="mx-auto max-w-3xl">
              Your Business Could Be Our Next Challenge.
            </Heading>
            <p className="mx-auto mt-7 max-w-2xl text-base leading-relaxed text-muted-foreground">
              If you're looking for a branding company, software solution company or digital
              partner that takes the time to understand your business before creating the
              solution, we'd like to hear from you.
            </p>
            <div className="mt-9">
              <CTAButton to="/contact">Contact Our Team</CTAButton>
            </div>
            <p className="mt-10 font-display text-xl text-teal">
              Let's Build Something That Matters.
            </p>
            <div className="mt-4 flex flex-wrap justify-center gap-3">
              <Pill>Technology</Pill>
              <Pill>Branding</Pill>
              <Pill>Growth</Pill>
            </div>
          </div>
        </Reveal>
      </Section>
    </>
  );
}
