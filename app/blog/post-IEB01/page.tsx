import { Button } from '@/components/button';
import { Container } from '@/components/container';
import { GradientBackground } from '@/components/gradient';
import { Heading, Subheading } from '@/components/text';
import { Footer } from '@/shared/footer';
import { Navbar } from '@/shared/navbar';
import { ChevronLeftIcon } from '@heroicons/react/16/solid';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title:
    'Why Today’s Graduates Must Rethink Their Career Path in the Era of AI',
  description:
    'Explore why traditional career paths no longer work for modern graduates. Learn how AI is changing the future of work and what skills truly matter now.',
};

export default function BlogPost() {
  return (
    <main className='overflow-hidden'>
      <GradientBackground />
      <Container>
        <Navbar />
        <Subheading className='mt-16'>Wednesday, July 30, 2025</Subheading>
        <Heading as='h1' className='mt-2'>
          Why Today’s Graduates Must Rethink Their Career Path in the Era of AI
        </Heading>
        <div className='mt-16 grid grid-cols-1 gap-8 pb-24 lg:grid-cols-[15rem_1fr] xl:grid-cols-[15rem_1fr_15rem]'>
          <div className='flex flex-wrap items-center gap-8 max-lg:justify-between lg:flex-col lg:items-start'></div>
          <div className='text-gray-700'>
            <div className='max-w-2xl xl:mx-auto'>
              <img
                src={
                  'https://images.unsplash.com/photo-1629872928185-171e13c8e58b?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8aW5kaWFuJTIwZWR1Y2F0aW9ufGVufDB8fDB8fHww'
                }
                className='mb-10 aspect-3/2 w-full rounded-2xl object-cover shadow-xl'
              />

              <p className='my-10 text-base/8'>
                Over the past few years, a growing number of science and
                engineering graduates have found themselves accepting any job
                they can get — often in fields completely unrelated to their
                education. The market's unpredictability, combined with the
                surge of startups and MSMEs, has created only marginal
                sustainable opportunities. Many graduates have been pushed into
                professional directions they never intended.
              </p>

              <p className='my-10 text-base/8'>
                The real challenge for today’s graduates lies in navigating a
                world flooded with information and transformed by the rapid
                acceleration of artificial intelligence. AI has become so
                embedded in our daily lives that generative content now
                dominates nearly every platform.
              </p>

              <p className='my-10 text-base/8'>
                At this critical juncture, final-year students must pause and
                ask themselves difficult but necessary questions:
              </p>

              <ul className='list-disc pl-4 text-base/8 marker:text-gray-400 my-10'>
                <li>What’s my next step?</li>
                <li>What truly drives me?</li>
                <li>
                  How do I shape a career that defines the next 40 years of my
                  life?
                </li>
              </ul>

              <p className='my-10 text-base/8'>
                Sadly, many students skip this reflection. Instead, they follow
                market trends blindly — learning tools they don’t care about,
                taking jobs that don’t inspire them. After a few years, they
                feel stuck, unfulfilled, and begin searching again, lost and
                back at square one.
              </p>

              <p className='my-10 text-base/8'>
                The prevailing mindset is to grab a job quickly, collect a
                predictable salary, climb the corporate ladder, and settle for
                standard annual increments. But where’s the creativity in that?
                Where’s the passion to build something truly disruptive? To
                solve real-world problems?
              </p>

              <blockquote className='my-10 border-l-2 border-l-gray-300 pl-6 text-base/8 text-gray-950'>
                Passion fuels progress. Without it, even the most talented minds
                get lost in routine.
              </blockquote>

              <p className='my-10 text-base/8'>
                Let’s take a cue from the world’s innovation leaders — nations
                like the United States. How do they keep producing pioneers in
                quantum computing, holography, nanotech, and now AGI? It’s
                simple: they chase passion. They identify real problems and
                build impactful solutions, turning them into world-changing
                products.
              </p>

              <h2 className='mt-12 mb-10 text-2xl/8 font-medium tracking-tight text-gray-950'>
                Enter Smart Hours — A Learning Platform Built for the AI
                Generation
              </h2>

              <p className='my-10 text-base/8'>
                At Smart Hours, we don’t just teach skills — we equip learners
                with AI-first capabilities and real-world agility. Our ecosystem
                empowers students in Data Science, Full Stack Development, Full
                Stack Marketing, and Generative AI.
              </p>

              <p className='my-10 text-base/8'>
                What sets us apart? We build professionals who cannot be
                replaced by AI — because they learn how to master it. Our
                courses are led by industry mentors, packed with hands-on
                projects, and designed to make learners not just employable —
                but unforgettable.
              </p>

              <h3 className='mt-12 mb-10 text-xl/8 font-medium tracking-tight text-gray-950'>
                World-First Learning Tracks
              </h3>

              <ul className='list-disc pl-4 text-base/8 marker:text-gray-400 my-10'>
                <li>
                  <strong>Freelance Program</strong> — Learn how to monetize
                  your skills and work globally.
                </li>
                <li>
                  <strong>Startup Program</strong> — Build and launch your own
                  idea with structured mentorship.
                </li>
                <li>
                  <strong>Project Management in IT</strong> — Lead, strategize,
                  and deliver complex software projects.
                </li>
              </ul>

              <p className='my-10 text-base/8'>
                These aren’t just add-ons — they’re strategic paths toward
                future leadership. With resume optimization, LinkedIn grooming,
                and interview prep built in, learners exit the program ready to
                thrive.
              </p>

              <blockquote className='my-10 border-l-2 border-l-gray-300 pl-6 text-base/8 text-gray-950'>
                The future doesn’t belong to followers. It belongs to creators,
                coders, and builders who shape what’s next.
              </blockquote>

              <p className='my-10 text-base/8'>
                Smart Hours is more than a course — it's a launchpad. Whether
                you aim to be an employee, a freelancer, or an entrepreneur,
                we’re here to support your journey every step of the way.
              </p>

              <h2 className='mt-12 mb-10 text-2xl/8 font-medium tracking-tight text-gray-950'>
                Final Thoughts
              </h2>

              <p className='my-10 text-base/8'>
                In a time ruled by AI, don’t let trends define your future. Let
                passion, curiosity, and bold thinking guide you. The world
                doesn’t need more job-seekers. It needs builders.
              </p>

              <p className='my-10 text-base/8'>
                Congratulations to the next generation of tech trendsetters. The
                future is waiting — are you ready to shape it?
              </p>

              <div className='mt-10'>
                <Button variant='outline' href='/'>
                  <ChevronLeftIcon className='size-4' />
                  Back to Home
                </Button>
              </div>
            </div>
          </div>
        </div>
      </Container>
      <Footer />
    </main>
  );
}
