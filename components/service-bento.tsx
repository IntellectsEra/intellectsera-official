import Image from 'next/image';
import ServiceImage1 from '../public/assets/services/service-1.jpg';
import ServiceImage2 from '../public/assets/services/service-2.jpg';
import ServiceImage3 from '../public/assets/services/service-3.jpg';

export default function ServiceBentoCards() {
  return (
    <div className='grid grid-cols-1 gap-4 sm:mt-16 lg:grid-cols-6'>
      <div className='relative lg:col-span-2'>
        <div className='absolute inset-px rounded-lg bg-white lg:rounded-bl-[2rem]' />
        <div className='relative flex h-full flex-col overflow-hidden rounded-[calc(var(--radius-lg)+1px)] lg:rounded-bl-[calc(2rem+1px)]'>
          {/* <img
            alt=''
            src="../public/assets/services/service-1.jpg"
            className='h-80 object-cover object-left'
          /> */}
          <Image src={ServiceImage1} alt='service-1' width={400} height={300} />
          <div className='p-10 pt-4'>
            <h3 className='font-mono text-sm/4 font-semibold text-indigo-600'>
              Engineering
            </h3>
            <p className='mt-2 text-lg font-medium tracking-tight text-gray-950'>
              Software Development Services
            </p>
            <p className='mt-2 max-w-lg text-sm/6 text-gray-600'>
              From responsive websites to custom AI tools, our development is
              designed for performance and growth.
            </p>
          </div>
        </div>
        <div className='pointer-events-none absolute inset-px rounded-lg ring-1 shadow-sm ring-black/5 lg:rounded-bl-[2rem]' />
      </div>
      <div className='relative lg:col-span-2'>
        <div className='absolute inset-px rounded-lg bg-white' />
        <div className='relative flex h-full flex-col overflow-hidden rounded-[calc(var(--radius-lg)+1px)]'>
          <Image src={ServiceImage2} alt='service-1' width={400} height={300} />

          <div className='p-10 pt-4'>
            <h3 className='font-mono text-sm/4 font-semibold text-indigo-600'>
              Marketing
            </h3>
            <p className='mt-2 text-lg font-medium tracking-tight text-gray-950'>
              Digital Marketing Services
            </p>
            <p className='mt-2 max-w-lg text-sm/6 text-gray-600'>
              We help brands grow through SEO, social media, ads, and powerful
              content strategies.
            </p>
          </div>
        </div>
        <div className='pointer-events-none absolute inset-px rounded-lg ring-1 shadow-sm ring-black/5' />
      </div>
      <div className='relative lg:col-span-2'>
        <div className='absolute inset-px rounded-lg bg-white max-lg:rounded-b-[2rem] lg:rounded-br-[2rem]' />
        <div className='relative flex h-full flex-col overflow-hidden rounded-[calc(var(--radius-lg)+1px)] max-lg:rounded-b-[calc(2rem+1px)] lg:rounded-br-[calc(2rem+1px)]'>
          <Image src={ServiceImage3} alt='service-1' width={400} height={300} />

          <div className='p-10 pt-4'>
            <h3 className='font-mono text-sm/4 font-semibold text-indigo-600'>
              Identity
            </h3>
            <p className='mt-2 text-lg font-medium tracking-tight text-gray-950'>
              Branding Services
            </p>
            <p className='mt-2 max-w-lg text-sm/6 text-gray-600'>
              From logos to story, we craft brand identities that connect
              emotionally and stand the test of time.
            </p>
          </div>
        </div>
        <div className='pointer-events-none absolute inset-px rounded-lg ring-1 shadow-sm ring-black/5 max-lg:rounded-b-[2rem] lg:rounded-br-[2rem]' />
      </div>
    </div>
  );
}
