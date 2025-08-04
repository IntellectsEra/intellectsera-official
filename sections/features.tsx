'use client';
import {
  ChatBubbleOvalLeftEllipsisIcon,
  HeartIcon,
  PencilSquareIcon,
  TrashIcon,
} from '@heroicons/react/24/outline';
import { Container } from '../components/container';
import { Heading, Subheading } from '../components/text';
import { motion } from 'framer-motion';

const features = [
  {
    name: 'Founders-led approach',
    description:
      'We’re hands-on. No middle layers. You work directly with the people who build and ship.',
    icon: PencilSquareIcon,
  },
  {
    name: 'Fast and fearless',
    description:
      'Speed matters. We iterate fast, launch early, and optimize relentlessly.',
    icon: ChatBubbleOvalLeftEllipsisIcon,
  },
  {
    name: 'Ideas into impact',
    description:
      'We turn raw ideas into usable, scalable products with clarity and purpose.',
    icon: HeartIcon,
  },
  {
    name: 'Zero-fluff communication',
    description:
      'We don’t do corporate jargon. We say what we mean, build what we promise.',
    icon: TrashIcon,
  },
];

export default function Features() {
  return (
    <div className='bg-white py-24 sm:py-32' id='features'>
      <Container>
        <div className='mx-auto grid items-start max-w-2xl grid-cols-1 gap-16 sm:gap-y-20 lg:mx-0 lg:max-w-none lg:grid-cols-5'>
          {/* Heading Section */}
          <motion.div
            className='col-span-2'
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            viewport={{ once: true }}
          >
            <Subheading>We are Different</Subheading>
            <Heading as='h1' className='mt-2'>
              Real Partnerships. Real Progress.
            </Heading>
          </motion.div>

          {/* Feature Cards */}
          <dl className='col-span-3 grid grid-cols-1 gap-x-8 gap-y-16 sm:grid-cols-2'>
            {features.map((feature, index) => (
              <motion.div
                key={feature.name}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{
                  delay: index * 0.15,
                  duration: 0.6,
                  ease: 'easeOut',
                }}
                viewport={{ once: true }}
              >
                <dt className='font-mono text-base/7 font-semibold text-gray-900'>
                  <div className='mb-6 flex size-10 items-center justify-center rounded-lg bg-indigo-600'>
                    <feature.icon
                      aria-hidden='true'
                      className='size-6 text-white'
                    />
                  </div>
                  {feature.name}
                </dt>
                <dd className='mt-1 text-base/7 text-gray-600'>
                  {feature.description}
                </dd>
              </motion.div>
            ))}
          </dl>
        </div>
      </Container>
    </div>
  );
}
