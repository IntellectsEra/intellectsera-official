import React from 'react';
import { Gradient } from './gradient';
import { Container } from './container';

export default function MapLocation() {
  return (
    <div className='z-50 relative '>
      <Gradient className='relative'>
        {/* <div className='absolute inset-2 rounded-4xl bg-white/80' /> */}
        <div className='w-full h-[510px]'></div>

        <div className='absolute inset-2 rounded-4xl bg-white/80'>
          <iframe
            src='https://www.google.com/maps?q=10.0162221,77.9681626&z=18&output=embed'
            width='100%'
            height='500'
            style={{ border: 0 }}
            allowFullScreen
            loading='lazy'
          ></iframe>
        </div>
      </Gradient>
    </div>
  );
}
