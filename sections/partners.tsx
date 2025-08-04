import React from 'react';
import { Container } from '../components/container';

import Image from 'next/image';

import Partner1 from '../public/assets/partner/p-1.webp';
import Partner2 from '../public/assets/partner/p-2.webp';
import Partner3 from '../public/assets/partner/p-3.png';

export default function Partners() {
  return (
    <div className='relative isolate -z-10 my-32 sm:my-48'>
      <div className='absolute inset-x-0 top-1/2 -z-10 flex -translate-y-1/2 justify-center overflow-hidden [mask-image:radial-gradient(50%_45%_at_50%_55%,white,transparent)]'>
        <svg
          aria-hidden='true'
          className='h-[40rem] w-[80rem] flex-none stroke-gray-200'
        >
          <defs>
            <pattern
              x='50%'
              y='50%'
              id='e9033f3e-f665-41a6-84ef-756f6778e6fe'
              width={200}
              height={200}
              patternUnits='userSpaceOnUse'
              patternTransform='translate(-100 0)'
            >
              <path d='M.5 200V.5H200' fill='none' />
            </pattern>
          </defs>
          <svg x='50%' y='50%' className='overflow-visible fill-gray-50'>
            <path
              d='M-300 0h201v201h-201Z M300 200h201v201h-201Z'
              strokeWidth={0}
            />
          </svg>
          <rect
            fill='url(#e9033f3e-f665-41a6-84ef-756f6778e6fe)'
            width='100%'
            height='100%'
            strokeWidth={0}
          />
        </svg>
      </div>

      <Container>
        <h2 className='text-center text-lg/8 font-semibold text-gray-900'>
          The Choice of Creators, Builders, and Trailblazers
        </h2>
        <div className='mx-auto mt-10 grid max-w-lg grid-cols-4 items-center gap-x-8 gap-y-10 sm:max-w-xl sm:grid-cols-6 sm:gap-x-10 lg:mx-0 lg:max-w-none lg:grid-cols-4'>
          <Image
            alt='Transistor'
            src={Partner1}
            width={158}
            height={48}
            className='col-span-2 max-h-12 w-full object-contain lg:col-span-1 filter grayscale'
          />

          <div className='col-span-2 col-start-2 max-h-12 w-full object-contain sm:col-start-auto lg:col-span-1'>
            <h1 className='text-2xl font-extrabold text-gray-950'>
              Maxelerators
            </h1>
          </div>
          <div className='col-span-2 lg:col-span-1'>
            <div className='flex items-center gap-2'>
              <Image
                alt='Reform'
                src={Partner2}
                width={158}
                height={48}
                className='h-auto max-w-16 object-contain filter grayscale'
              />
              <h1 className='text-2xl font-bold text-gray-950'>GK Exporters</h1>
            </div>
          </div>

          <Image
            alt='Tuple'
            src={Partner3}
            width={158}
            height={48}
            className='col-span-2 max-h-14 w-full object-contain lg:col-span-1 filter grayscale'
          />
        </div>
      </Container>
    </div>
  );
}
