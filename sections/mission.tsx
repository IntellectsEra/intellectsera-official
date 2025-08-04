'use client';
import React from 'react';
import { motion } from 'framer-motion';
import { Container } from '../components/container';

const stats = [
  { label: 'Lines of handcrafted code', value: '50,000 +' },
  { label: 'Passion & Focus', value: '100%' },
  { label: 'Projects in motion', value: '5 + ' },
];

export default function Mission() {
  return (
    <div>
      <Container>
        <div className='mx-auto max-w-2xl lg:mx-0 lg:max-w-none'>
          {/* Section Title */}
          <motion.h2
            className='text-4xl font-semibold tracking-tight text-pretty text-gray-900 sm:text-5xl'
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            viewport={{ once: true }}
          >
            What Drives Us
          </motion.h2>

          <div className='mt-6 flex flex-col gap-x-8 gap-y-20 lg:flex-row'>
            {/* Text Content */}
            <motion.div
              className='lg:w-full lg:max-w-2xl lg:flex-auto'
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: 'easeOut', delay: 0.2 }}
              viewport={{ once: true }}
            >
              <p className='text-xl/9 text-gray-600'>
                Our mission is to build thoughtful, future-ready digital
                experiences that solve real problems for learners, businesses,
                and brands alike. We believe that great design and smart
                technology can spark growth, unlock opportunities, and empower
                people across industries.
              </p>
              <p className='mt-10 max-w-xl text-base/9 text-gray-700'>
                We exist to push boundaries. Whether we’re developing
                intelligent learning systems, engineering custom platforms, or
                helping a brand find its voice. Everything we create is rooted
                in clarity, functionality, and long-term impact. We're not here
                to follow trends, we're here to set new standards.
              </p>
            </motion.div>

            {/* Stats Section */}
            <motion.div
              className='lg:flex lg:flex-auto lg:justify-center'
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, ease: 'easeOut', delay: 0.3 }}
              viewport={{ once: true }}
            >
              <dl className='w-64 space-y-8 xl:w-80'>
                {stats.map((stat, i) => (
                  <motion.div
                    key={stat.label}
                    className='flex flex-col-reverse gap-y-4'
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.4,
                      ease: 'easeOut',
                      delay: 0.4 + i * 0.15,
                    }}
                    viewport={{ once: true }}
                  >
                    <dt className='text-base/7 text-gray-600'>{stat.label}</dt>
                    <dd className='text-5xl font-semibold tracking-tight text-gray-900'>
                      {stat.value}
                    </dd>
                  </motion.div>
                ))}
              </dl>
            </motion.div>
          </div>
        </div>
      </Container>
    </div>
  );
}
