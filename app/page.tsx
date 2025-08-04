import { Footer } from '@/shared/footer';
import Hero from '../sections/hero';
import Company from '../sections/company';
import Mission from '../sections/mission';
import Partners from '../sections/partners';
import Features from '../sections/features';
import Services from '../sections/services';
import Blog from '../sections/blog';

export default function Home() {
  return (
    <div className='overflow-hidden'>
      <Hero />
      <Company />
      <Mission />
      <Partners />
      <Services />
      <Blog />
      <Features />
      <Footer />
    </div>
  );
}
