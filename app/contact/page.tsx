import type { Metadata } from 'next';
import { Container } from '../../components/container';
import { GradientBackground } from '../../components/gradient';
import { Navbar } from '@/shared/navbar';
import { Footer } from '@/shared/footer';

import ContactForm from '../../sections/contact-form';
import MapLocation from '../../components/map-location';

export const metadata: Metadata = {
  title: 'Contact Us | IntellectsEra – IT Solutions & Digital Agency',
  description:
    'Get in touch with IntellectsEra Technologies for custom software, digital marketing, EdTech solutions, or UI/UX design. Let’s build your next big idea together.',
};

export default function Contact() {
  return (
    <main className='overflow-hidden'>
      <GradientBackground />
      <Container>
        <Navbar />
      </Container>
      <ContactForm />
      <MapLocation />
      <Footer />
    </main>
  );
}
