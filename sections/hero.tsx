'use client';
import React from 'react';
import { motion } from 'framer-motion';
import { Gradient } from '../components/gradient';
import { Container } from '../components/container';
import { Button } from '../components/button';
import { Navbar } from '@/shared/navbar';

export default function Hero() {
  return (
    <div className='relative overflow-hidden'>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 0.2 }}
      >
        <Gradient className='absolute inset-2 bottom-0 rounded-4xl ring-1 ring-black/5 ring-inset' />
      </motion.div>

      <Container className='relative'>
        <Navbar />

        <div className='pt-16 pb-16 sm:pt-24 sm:pb-24 md:pt-32 md:pb-48'>
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className='font-display text-6xl/[0.9] font-medium tracking-tight text-balance text-gray-950 sm:text-8xl/[0.8] md:text-9xl/[0.8]'
          >
            Build. Brand. Grow.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4, ease: 'easeOut' }}
            className='mt-8 ml-2 max-w-lg text-xl/7 font-medium text-gray-950/75 sm:text-2xl/10'
          >
            Bringing ideas to life through purposeful design and intelligent
            development.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.7, ease: 'easeOut' }}
            className='mt-12 sm:ml-3 flex flex-col gap-x-6 gap-y-4 sm:flex-row'
          >
            <Button href='#' className='font-mono'>
              Let’s Create Something Great
            </Button>
          </motion.div>
        </div>
      </Container>
    </div>
  );
}
