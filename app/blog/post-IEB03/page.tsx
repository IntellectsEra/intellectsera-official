import { Button } from '@/components/button';
import { Container } from '@/components/container';
import { GradientBackground } from '@/components/gradient';
import { Heading, Subheading } from '@/components/text';
import { Footer } from '@/shared/footer';
import { Navbar } from '@/shared/navbar';
import { ChevronLeftIcon } from '@heroicons/react/16/solid';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'The Real ROI of Investing in Custom Software for Your Business',
  description:
    'Learn how custom software delivers long-term ROI by streamlining operations, reducing costs, and scaling with your business. Discover why it’s worth the investment.',
};

export default function BlogPost() {
  return (
    <main className='overflow-hidden'>
      <GradientBackground />
      <Container>
        <Navbar />
        <Subheading className='mt-16'>Wednesday, June 25, 2025</Subheading>
        <Heading as='h1' className='mt-2'>
          The Real ROI of Investing in Custom Software for Your Business
        </Heading>
        <div className='mt-16 grid grid-cols-1 gap-8 pb-24 lg:grid-cols-[15rem_1fr] xl:grid-cols-[15rem_1fr_15rem]'>
          <div className='flex flex-wrap items-center gap-8 max-lg:justify-between lg:flex-col lg:items-start'></div>
          <div className='text-gray-700'>
            <div className='max-w-2xl xl:mx-auto'>
              <img
                src={
                  'https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=872&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'
                }
                className='mb-10 aspect-3/2 w-full rounded-2xl object-cover shadow-xl'
              />

              <p className='my-10 text-base/8'>
                In an age where digital transformation is more than just a
                buzzword, off-the-shelf software often fails to deliver the
                flexibility and performance modern businesses need. That’s where
                custom software comes in — not just as a solution, but as a
                competitive advantage.
              </p>

              <p className='my-10 text-base/8'>
                While many decision-makers see custom software as expensive or
                risky, the truth is this: **custom solutions, when done right,
                produce significantly higher ROI** over time than generic tools.
                Why? Because they’re built around your exact business needs,
                workflows, and growth goals.
              </p>

              <h2 className='mt-12 mb-10 text-2xl/8 font-medium tracking-tight text-gray-950'>
                Custom Software Solves *Your* Problems — Not Someone Else’s
              </h2>

              <p className='my-10 text-base/8'>
                Unlike off-the-shelf products that try to serve the masses,
                custom applications are designed specifically for your
                operations. Whether it’s automating a bottleneck, streamlining
                internal processes, or creating unique customer experiences —
                **every feature is purposeful**.
              </p>

              <p className='my-10 text-base/8'>
                You’re not paying for unused features. You’re investing in
                outcomes: better efficiency, reduced errors, faster onboarding,
                improved data visibility, and ultimately — better business
                decisions.
              </p>

              <blockquote className='my-10 border-l-2 border-l-gray-300 pl-6 text-base/8 text-gray-950'>
                Custom software doesn’t just adapt to your business — it evolves
                with it.
              </blockquote>

              <h2 className='mt-12 mb-10 text-2xl/8 font-medium tracking-tight text-gray-950'>
                The Real Numbers Behind the ROI
              </h2>

              <ul className='list-disc pl-4 text-base/8 marker:text-gray-400 my-10'>
                <li>
                  <strong>50–70% efficiency gains</strong> in operations via
                  automation & custom workflows
                </li>
                <li>
                  <strong>2x faster employee onboarding</strong> with systems
                  built around your process
                </li>
                <li>
                  <strong>30–60% savings</strong> in long-term licensing fees
                  vs. SaaS platforms
                </li>
                <li>
                  <strong>Higher customer retention</strong> through seamless
                  digital experiences
                </li>
              </ul>

              <p className='my-10 text-base/8'>
                These aren’t hypothetical figures — they’re real outcomes we’ve
                delivered for clients across industries.
              </p>

              <h2 className='mt-12 mb-10 text-2xl/8 font-medium tracking-tight text-gray-950'>
                Custom Software = Long-Term Asset, Not a One-Time Cost
              </h2>

              <p className='my-10 text-base/8'>
                One of the biggest misconceptions is viewing custom software as
                a one-time expense. But in reality, **it’s a digital asset**
                that grows more valuable as your business scales. With proper
                architecture, modular development, and scalable infrastructure,
                your software becomes the foundation on which your digital
                strategy stands.
              </p>

              <p className='my-10 text-base/8'>
                Unlike subscription-based SaaS tools, custom platforms don't
                come with arbitrary feature limits or rising costs as your team
                grows. You own the IP, the data, and the roadmap.
              </p>

              <blockquote className='my-10 border-l-2 border-l-gray-300 pl-6 text-base/8 text-gray-950'>
                When you own your software, you own your growth.
              </blockquote>

              <h3 className='mt-12 mb-10 text-xl/8 font-medium tracking-tight text-gray-950'>
                A Smart Investment for Forward-Thinking Brands
              </h3>

              <p className='my-10 text-base/8'>
                Whether you’re a growing EdTech startup, an enterprise looking
                to digitize internal systems, or a services firm building a
                client portal — custom software empowers you to differentiate.
                In today’s saturated digital space, **differentiation drives
                conversion**.
              </p>

              <p className='my-10 text-base/8'>
                You also gain freedom. No vendor lock-in. No waiting for generic
                updates. No bloated interfaces. Just solutions that work — the
                way you work.
              </p>

              <h2 className='mt-12 mb-10 text-2xl/8 font-medium tracking-tight text-gray-950'>
                Final Thoughts
              </h2>

              <p className='my-10 text-base/8'>
                Custom software isn’t for everyone — and that’s the point. It’s
                for businesses that think long-term, value control, and believe
                in building tailored experiences for their teams and customers.
              </p>

              <p className='my-10 text-base/8'>
                If you're ready to move beyond generic tools and start building
                scalable digital infrastructure, it’s time to talk. At
                IntellectsEra Technologies, we design and develop high-impact
                software that’s made to fit your vision — not the other way
                around.
              </p>

              <blockquote className='my-10 border-l-2 border-l-gray-300 pl-6 text-base/8 text-gray-950'>
                The best investment isn’t just in software — it’s in software
                that fits you.
              </blockquote>

              <Button variant='outline' href='/'>
                <ChevronLeftIcon className='size-4' />
                Back to Home
              </Button>
            </div>
          </div>
        </div>
      </Container>
      <Footer />
    </main>
  );
}
