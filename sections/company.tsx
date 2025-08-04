'use client';

import { Subheading } from '../components/text';
import { motion } from 'framer-motion';

export default function Company() {
  return (
    <main className='isolate' id='company'>
      <div className='relative isolate -z-10'>
        <svg
          aria-hidden='true'
          className='absolute inset-x-0 top-0 -z-10 h-[64rem] w-full stroke-gray-200 [mask-image:radial-gradient(32rem_32rem_at_center,white,transparent)]'
        >
          <defs>
            <pattern
              x='50%'
              y={-1}
              id='1f932ae7-37de-4c0a-a8b0-a6e3b4d44b84'
              width={200}
              height={200}
              patternUnits='userSpaceOnUse'
            >
              <path d='M.5 200V.5H200' fill='none' />
            </pattern>
          </defs>
          <svg x='50%' y={-1} className='overflow-visible fill-gray-50'>
            <path
              d='M-200 0h201v201h-201Z M600 0h201v201h-201Z M-400 600h201v201h-201Z M200 800h201v201h-201Z'
              strokeWidth={0}
            />
          </svg>
          <rect
            fill='url(#1f932ae7-37de-4c0a-a8b0-a6e3b4d44b84)'
            width='100%'
            height='100%'
            strokeWidth={0}
          />
        </svg>

        {/* Gradient Shape */}
        <div
          aria-hidden='true'
          className='absolute top-0 right-0 left-1/2 -z-10 -ml-24 transform-gpu overflow-hidden blur-3xl lg:ml-24 xl:ml-48'
        >
          <div
            style={{
              clipPath:
                'polygon(63.1% 29.5%, 100% 17.1%, 76.6% 3%, 48.4% 0%, 44.6% 4.7%, 54.5% 25.3%, 59.8% 49%, 55.2% 57.8%, 44.4% 57.2%, 27.8% 47.9%, 35.1% 81.5%, 0% 97.7%, 39.2% 100%, 35.2% 81.4%, 97.2% 52.8%, 63.1% 29.5%)',
            }}
            className='aspect-801/1036 w-[50.0625rem] bg-linear-to-tr from-[#ff80b5] to-[#9089fc] opacity-30'
          />
        </div>

        {/* Content */}
        <div className='overflow-hidden'>
          <div className='mx-auto max-w-7xl px-6 pt-36 pb-14 sm:pt-60 lg:px-8 lg:pt-32'>
            <div className='mx-auto max-w-2xl gap-x-14 lg:mx-0 lg:flex lg:max-w-none lg:items-center'>
              {/* Left Text Block */}
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: 'easeOut' }}
                viewport={{ once: true }}
                className='relative w-full lg:max-w-xl lg:shrink-0 xl:max-w-2xl'
              >
                <Subheading className='mt-16'>About Us</Subheading>

                <motion.h1
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
                  viewport={{ once: true }}
                  className='text-5xl font-semibold tracking-tight text-pretty text-gray-900 sm:text-7xl'
                >
                  We speak design, think in code, and deliver results.
                </motion.h1>

                <motion.p
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.4, ease: 'easeOut' }}
                  viewport={{ once: true }}
                  className='mt-8 text-lg font-medium text-pretty text-gray-500 sm:max-w-md sm:text-lg/9 lg:max-w-none'
                >
                  We’re a multi-disciplinary team of designers, developers, and
                  strategists crafting digital solutions that are as thoughtful
                  as they are powerful. We don’t just support innovation, We
                  build it ourselves. As the creators behind one of the
                  next-generation EdTech platforms transforming how students
                  learn, we know what it takes to turn ideas into impactful
                  realities. Whether it’s a brand identity or a full-scale
                  digital product, we partner deeply, design with intent, and
                  build with clarity, scale, and strategy at the core.
                </motion.p>
              </motion.div>

              {/* Right Image Group */}
              <motion.div
                initial='hidden'
                whileInView='visible'
                viewport={{ once: true }}
                variants={{
                  hidden: {},
                  visible: {
                    transition: {
                      staggerChildren: 0.2,
                      delayChildren: 0.5,
                    },
                  },
                }}
                className='mt-14 flex justify-end gap-8 sm:-mt-44 sm:justify-start sm:pl-20 lg:mt-0 lg:pl-0'
              >
                {/* Column 1 */}
                <motion.div
                  variants={{
                    hidden: { opacity: 0, y: 40 },
                    visible: { opacity: 1, y: 0 },
                  }}
                  transition={{ duration: 0.6, ease: 'easeOut' }}
                  className='ml-auto w-44 flex-none space-y-8 pt-32 sm:ml-0 sm:pt-80 lg:order-last lg:pt-36 xl:order-none xl:pt-80'
                >
                  <div className='relative'>
                    <img
                      alt=''
                      src='https://images.unsplash.com/photo-1557804506-669a67965ba0?...'
                      className='aspect-2/3 w-full rounded-xl bg-gray-900/5 object-cover shadow-lg'
                    />
                    <div className='pointer-events-none absolute inset-0 rounded-xl ring-1 ring-gray-900/10 ring-inset' />
                  </div>
                </motion.div>

                {/* Column 2 */}
                <motion.div
                  variants={{
                    hidden: { opacity: 0, y: 40 },
                    visible: { opacity: 1, y: 0 },
                  }}
                  transition={{ duration: 0.6, ease: 'easeOut' }}
                  className='mr-auto w-44 flex-none space-y-8 sm:mr-0 sm:pt-52 lg:pt-36'
                >
                  {[...Array(2)].map((_, i) => (
                    <div className='relative' key={i}>
                      <img
                        alt=''
                        src={
                          i === 0
                            ? 'https://images.unsplash.com/photo-1485217988980-11786ced9454?...'
                            : 'https://images.unsplash.com/photo-1559136555-9303baea8ebd?...'
                        }
                        className='aspect-2/3 w-full rounded-xl bg-gray-900/5 object-cover shadow-lg'
                      />
                      <div className='pointer-events-none absolute inset-0 rounded-xl ring-1 ring-gray-900/10 ring-inset' />
                    </div>
                  ))}
                </motion.div>

                {/* Column 3 */}
                <motion.div
                  variants={{
                    hidden: { opacity: 0, y: 40 },
                    visible: { opacity: 1, y: 0 },
                  }}
                  transition={{ duration: 0.6, ease: 'easeOut' }}
                  className='w-44 flex-none space-y-8 pt-32 sm:pt-0'
                >
                  {[...Array(2)].map((_, i) => (
                    <div className='relative' key={i}>
                      <img
                        alt=''
                        src={
                          i === 0
                            ? 'https://images.unsplash.com/photo-1670272504528-790c24957dda?...'
                            : 'https://images.unsplash.com/photo-1670272505284-8faba1c31f7d?...'
                        }
                        className='aspect-2/3 w-full rounded-xl bg-gray-900/5 object-cover shadow-lg'
                      />
                      <div className='pointer-events-none absolute inset-0 rounded-xl ring-1 ring-gray-900/10 ring-inset' />
                    </div>
                  ))}
                </motion.div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
