import Link from 'next/link';
import { Button } from '../components/button';
import { Heading, Lead, Subheading } from '../components/text';

import Wave from '../public/assets/branding/wave.png';
import Image from 'next/image';

export default function ContactForm() {
  return (
    <div className='relative  pb-14  px-6 pt-6 lg:px-8'>
      <svg
        aria-hidden='true'
        className='absolute inset-0 -z-10 size-full stroke-gray-200 [mask-image:radial-gradient(100%_100%_at_top_right,white,transparent)]'
      >
        <defs>
          <pattern
            x='50%'
            y={-64}
            id='83fd4e5a-9d52-42fc-97b6-718e5d7ee527'
            width={200}
            height={200}
            patternUnits='userSpaceOnUse'
          >
            <path d='M100 200V.5M.5 .5H200' fill='none' />
          </pattern>
        </defs>
        <svg x='50%' y={-64} className='overflow-visible fill-gray-50'>
          <path
            d='M-100.5 0h201v201h-201Z M699.5 0h201v201h-201Z M499.5 400h201v201h-201Z M299.5 800h201v201h-201Z'
            strokeWidth={0}
          />
        </svg>
        <rect
          fill='url(#83fd4e5a-9d52-42fc-97b6-718e5d7ee527)'
          width='100%'
          height='100%'
          strokeWidth={0}
        />
      </svg>
      <div className='mx-auto max-w-xl lg:max-w-4xl'>
        <Subheading className='mt-16'>Contact</Subheading>
        <Heading as='h1'>Let’s build something extraordinary.</Heading>
        <Lead className='mt-6 max-w-3xl'>
          Whether you’re looking to launch a product, grow your brand, or
          explore new ideas. We’d love to hear from you. Drop us a message and
          let’s start a conversation.
        </Lead>

        <div className='mt-16 flex flex-col gap-16 sm:gap-y-20 lg:flex-row'>
          <form action='#' method='POST' className='lg:flex-auto'>
            <div className='grid grid-cols-1 gap-x-5 gap-y-4 sm:grid-cols-2'>
              <div>
                <label
                  htmlFor='first-name'
                  className='block text-sm/6 font-mono font-semibold text-gray-900'
                >
                  First name
                </label>
                <div className='mt-2.5'>
                  <input
                    id='first-name'
                    name='first-name'
                    type='text'
                    autoComplete='given-name'
                    className='block w-full rounded-md bg-white px-3.5 py-2 text-base text-gray-900 outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600'
                  />
                </div>
              </div>
              <div>
                <label
                  htmlFor='last-name'
                  className='block text-sm/6 font-mono font-semibold text-gray-900'
                >
                  Last name
                </label>
                <div className='mt-2.5'>
                  <input
                    id='last-name'
                    name='last-name'
                    type='text'
                    autoComplete='family-name'
                    className='block w-full rounded-md bg-white px-3.5 py-2 text-base text-gray-900 outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600'
                  />
                </div>
              </div>
              <div>
                <label
                  htmlFor='budget'
                  className='block text-sm/6 font-mono font-semibold text-gray-900'
                >
                  Email
                </label>
                <div className='mt-2.5'>
                  <input
                    id='budget'
                    name='budget'
                    type='text'
                    className='block w-full rounded-md bg-white px-3.5 py-2 text-base text-gray-900 outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600'
                  />
                </div>
              </div>
              <div>
                <label
                  htmlFor='website'
                  className='block text-sm/6 font-mono font-semibold text-gray-900'
                >
                  Phone
                </label>
                <div className='mt-2.5'>
                  <input
                    id='website'
                    name='website'
                    type='url'
                    className='block w-full rounded-md bg-white px-3.5 py-2 text-base text-gray-900 outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600'
                  />
                </div>
              </div>
              <div className='sm:col-span-2'>
                <label
                  htmlFor='website'
                  className='block text-sm/6 font-mono font-semibold text-gray-900'
                >
                  Subject
                </label>
                <div className='mt-2.5'>
                  <input
                    id='website'
                    name='website'
                    type='url'
                    className='block w-full rounded-md bg-white px-3.5 py-2 text-base text-gray-900 outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600'
                  />
                </div>
              </div>
              <div className='sm:col-span-2'>
                <label
                  htmlFor='message'
                  className='block text-sm/6 font-mono font-semibold text-gray-900'
                >
                  Message
                </label>
                <div className='mt-2.5'>
                  <textarea
                    id='message'
                    name='message'
                    rows={4}
                    className='block w-full rounded-md bg-white px-3.5 py-2 text-base text-gray-900 outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600 resize-none'
                    defaultValue={''}
                  />
                </div>
              </div>
            </div>
            <div className='mt-10'>
              <Button href='#' className='font-mono'>
                Let’s Create Something Great
              </Button>
            </div>
            <p className='mt-4 text-xs/6 text-gray-500'>
              By submitting this form, I agree to the{' '}
              <Link
                href='/privacy'
                className='font-semibold font-mono text-indigo-600'
              >
                privacy&nbsp;policy
              </Link>{' '}
              and{' '}
              <Link
                href='/terms-conditions'
                className='font-semibold font-mono text-indigo-600'
              >
                terms of service
              </Link>
              .
            </p>
          </form>
          <div className='lg:mt-6 lg:w-[24rem]  lg:flex-none'>
            <Image alt='' src={Wave} className='h-16 w-auto' />
            <figure className='mt-10'>
              <blockquote className='text-lg/8 font-semibold text-gray-900'>
                <p>
                  Not sure what to say? Just send us a Hello, We’ll take it from
                  there. Ideas, questions, or memes. We’re here to help.
                </p>
              </blockquote>

              <figcaption className='mt-10 flex gap-x-6'>
                <div className='size-12 flex items-center justify-center rounded-full bg-indigo-600 text-indigo-50'>
                  <svg
                    xmlns='http://www.w3.org/2000/svg'
                    fill='none'
                    viewBox='0 0 24 24'
                    strokeWidth={1.5}
                    stroke='currentColor'
                    className='size-6'
                  >
                    <path
                      strokeLinecap='round'
                      strokeLinejoin='round'
                      d='M21.75 6.75v10.5a2.25 2.25 0 0 1-2.25 2.25h-15a2.25 2.25 0 0 1-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25m19.5 0v.243a2.25 2.25 0 0 1-1.07 1.916l-7.5 4.615a2.25 2.25 0 0 1-2.36 0L3.32 8.91a2.25 2.25 0 0 1-1.07-1.916V6.75'
                    />
                  </svg>
                </div>

                <div className='cursor-pointer'>
                  <div className='text-base font-semibold text-gray-900'>
                    MAIL US
                  </div>
                  <div className='text-base/6 font-mono text-gray-600'>
                    contact@intellectsera.com
                  </div>
                </div>
              </figcaption>
              <figcaption className='mt-10 flex gap-x-6'>
                <div className='size-12 flex items-center justify-center rounded-full bg-indigo-600 text-indigo-50'>
                  <svg
                    xmlns='http://www.w3.org/2000/svg'
                    fill='none'
                    viewBox='0 0 24 24'
                    strokeWidth={1.5}
                    stroke='currentColor'
                    className='size-6'
                  >
                    <path
                      strokeLinecap='round'
                      strokeLinejoin='round'
                      d='M4.26 10.147a60.438 60.438 0 0 0-.491 6.347A48.62 48.62 0 0 1 12 20.904a48.62 48.62 0 0 1 8.232-4.41 60.46 60.46 0 0 0-.491-6.347m-15.482 0a50.636 50.636 0 0 0-2.658-.813A59.906 59.906 0 0 1 12 3.493a59.903 59.903 0 0 1 10.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.717 50.717 0 0 1 12 13.489a50.702 50.702 0 0 1 7.74-3.342M6.75 15a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5Zm0 0v-3.675A55.378 55.378 0 0 1 12 8.443m-7.007 11.55A5.981 5.981 0 0 0 6.75 15.75v-1.5'
                    />
                  </svg>
                </div>

                <div className='cursor-pointer'>
                  <div className='text-base font-semibold text-gray-900'>
                    JOIN US
                  </div>
                  <div className='text-base/6 font-mono text-gray-600'>
                    hr@intellectsera.com
                  </div>
                </div>
              </figcaption>

              <figcaption className='mt-10 flex gap-x-6'>
                <div className='size-12 flex items-center justify-center rounded-full bg-indigo-600 text-indigo-50'>
                  <svg
                    xmlns='http://www.w3.org/2000/svg'
                    fill='none'
                    viewBox='0 0 24 24'
                    strokeWidth={1.5}
                    stroke='currentColor'
                    className='size-5'
                  >
                    <path
                      strokeLinecap='round'
                      strokeLinejoin='round'
                      d='M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 0 0 2.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 0 1-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 0 0-1.091-.852H4.5A2.25 2.25 0 0 0 2.25 4.5v2.25Z'
                    />
                  </svg>
                </div>

                <div className='cursor-pointer'>
                  <div className='text-base font-semibold text-gray-900'>
                    CONTACT US
                  </div>
                  <Link href='tel:+918754324990'>
                    <div className='text-base/6 font-mono text-gray-600'>
                      +91 87543 24990
                    </div>
                  </Link>
                </div>
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </div>
  );
}
