'use client';

import Image from 'next/image';
import { motion, Variants } from 'framer-motion';
import ServiceImage1 from '../public/assets/services/service-1.jpg';
import ServiceImage2 from '../public/assets/services/service-2.jpg';
import ServiceImage3 from '../public/assets/services/service-3.jpg';

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 50 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.2,
      duration: 0.6,
      ease: 'easeOut',
    },
  }),
};

export default function ServiceBentoCards() {
  const services = [
    {
      image: ServiceImage1,
      title: 'Engineering',
      subtitle: 'Software Development Services',
      description:
        'From responsive websites to custom AI tools, our development is designed for performance and growth.',
      className: 'lg:col-span-2 lg:rounded-bl-[2rem]',
    },
    {
      image: ServiceImage2,
      title: 'Marketing',
      subtitle: 'Digital Marketing Services',
      description:
        'We help brands grow through SEO, social media, ads, and powerful content strategies.',
      className: 'lg:col-span-2',
    },
    {
      image: ServiceImage3,
      title: 'Identity',
      subtitle: 'Branding Services',
      description:
        'From logos to story, we craft brand identities that connect emotionally and stand the test of time.',
      className: 'lg:col-span-2 lg:rounded-br-[2rem]',
    },
  ];

  return (
    <div className='grid grid-cols-1 gap-4 sm:mt-16 lg:grid-cols-6'>
      {services.map((service, index) => (
        <motion.div
          key={index}
          className={`relative ${service.className}`}
          initial='hidden'
          whileInView='visible'
          viewport={{ once: true, amount: 0.3 }}
          variants={cardVariants}
          custom={index}
        >
          <div className='absolute inset-px rounded-lg bg-white lg:rounded-none' />
          <div className='relative flex h-full flex-col overflow-hidden rounded-[calc(var(--radius-lg)+1px)]'>
            <Image
              src={service.image}
              alt={service.title}
              width={400}
              height={300}
            />
            <div className='p-10 pt-4'>
              <h3 className='font-mono text-sm/4 font-semibold text-indigo-600'>
                {service.title}
              </h3>
              <p className='mt-2 text-lg font-medium tracking-tight text-gray-950'>
                {service.subtitle}
              </p>
              <p className='mt-2 max-w-lg text-sm/6 text-gray-600'>
                {service.description}
              </p>
            </div>
          </div>
          <div className='pointer-events-none absolute inset-px rounded-lg ring-1 shadow-sm ring-black/5' />
        </motion.div>
      ))}
    </div>
  );
}
