'use client';
import { motion } from 'framer-motion';
import { Container } from '../components/container';

import { Heading, Lead, Subheading } from '../components/text';

import ServiceBentoCards from '../components/service-bento';

function ServicesList() {
  return (
    <div className='mt-16 bg-linear-to-t from-gray-100 pb-14'>
      <Container>
        <ServiceBentoCards />
      </Container>
    </div>
  );
}

export default function Services() {
  return (
    <main className='overflow-hidden' id='services'>
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        >
          <Subheading className='mt-16'>Services</Subheading>
          <Heading as='h1' className='mt-2'>
            Solutions That Shape the Future.
          </Heading>
          <Lead className='mt-6 max-w-3xl'>
            We deliver solutions across today’s most in-demand digital spaces
            like learning, technology, marketing, and brand building.
          </Lead>
        </motion.div>
      </Container>

      <ServicesList />
    </main>
  );
}
