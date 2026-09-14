import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Eyebrow, GlassCard, Heading, Section } from "@/components/site/ui";
import { Reveal } from "@/components/site/Reveal";

const TITLE = "Contact Our Team | Intellectsera Technologies";
const DESCRIPTION =
  "Have a brand to build, a software idea to develop or a growth challenge to solve? Start a conversation with Intellectsera Technologies.";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:url", content: "/contact" },
    ],
    links: [{ rel: "canonical", href: "/contact" }],
  }),
  component: Contact,
});

const interests = [
  "Branding",
  "Website",
  "Mobile App",
  "Web Application",
  "Lead Generation",
  "Ad Shoot",
];

const inputCls =
  "w-full rounded-xl border border-glass-border bg-white/5 px-4 py-3 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground focus:border-teal/60";

function Contact() {
  const [sent, setSent] = useState(false);

  return (
    <>
      <Section className="pt-10">
        <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr]">
          <Reveal>
            <Eyebrow>Let's Talk</Eyebrow>
            <Heading as="h1" className="mt-6 text-4xl md:text-5xl">
              Let's Build Something Valuable.
            </Heading>
            <div className="mt-7 space-y-2 text-base text-muted-foreground">
              <p>Have a brand to build?</p>
              <p>A software idea to develop?</p>
              <p>A business to digitise?</p>
              <p>Or a growth challenge to solve?</p>
              <p className="pt-3 text-teal">Let's start with a conversation.</p>
            </div>

            <GlassCard hover={false} className="mt-10 p-7">
              <p className="font-display text-lg uppercase tracking-[0.1em]">
                Intellectsera Technologies
              </p>
              <p className="eyebrow mt-3">Technology. Branding. Growth.</p>
              <p className="mt-5 text-sm leading-relaxed text-muted-foreground">
                Send us a note using the form and tell us what you're trying to achieve.
                We'll explore the right digital direction with you.
              </p>
            </GlassCard>
          </Reveal>

          <Reveal delay={120}>
            <GlassCard hover={false} className="md:p-10">
              {sent ? (
                <div className="py-16 text-center">
                  <p className="font-display text-2xl text-teal">Thank you.</p>
                  <p className="mt-4 text-sm text-muted-foreground">
                    Your message has been noted. Our team will get back to you.
                  </p>
                </div>
              ) : (
                <form
                  className="space-y-5"
                  onSubmit={(e) => {
                    e.preventDefault();
                    setSent(true);
                  }}
                >
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="name" className="eyebrow">
                        Name
                      </label>
                      <input id="name" name="name" required className={`${inputCls} mt-3`} />
                    </div>
                    <div>
                      <label htmlFor="company" className="eyebrow">
                        Company
                      </label>
                      <input id="company" name="company" className={`${inputCls} mt-3`} />
                    </div>
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="email" className="eyebrow">
                        Email
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        required
                        className={`${inputCls} mt-3`}
                      />
                    </div>
                    <div>
                      <label htmlFor="phone" className="eyebrow">
                        Phone
                      </label>
                      <input id="phone" name="phone" className={`${inputCls} mt-3`} />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="interest" className="eyebrow">
                      What can we help with
                    </label>
                    <select id="interest" name="interest" className={`${inputCls} mt-3`}>
                      {interests.map((i) => (
                        <option key={i} value={i} className="bg-background">
                          {i}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="message" className="eyebrow">
                      Tell us about your project
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={5}
                      required
                      className={`${inputCls} mt-3 resize-none`}
                    />
                  </div>

                  <button
                    type="submit"
                    className="inline-flex w-full items-center justify-center rounded-full bg-teal px-7 py-4 font-display text-xs font-semibold uppercase tracking-[0.18em] text-primary-foreground transition-shadow hover:teal-glow"
                  >
                    Contact Our Team
                  </button>
                </form>
              )}
            </GlassCard>
          </Reveal>
        </div>
      </Section>
    </>
  );
}
