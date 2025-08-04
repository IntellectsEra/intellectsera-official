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
        <Subheading className='mt-16'>Services</Subheading>
        <Heading as='h1' className='mt-2'>
          Solutions That Shape the Future.
        </Heading>
        <Lead className='mt-6 max-w-3xl'>
          We deliver solutions across today’s most in-demand digital spaces like
          learning, technology, marketing, and brand building.
        </Lead>
      </Container>

      <ServicesList />
    </main>
  );
}
