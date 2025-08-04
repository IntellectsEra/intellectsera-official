import { Container } from '../components/container';

export default function ContactInfo() {
  return (
    <div className='relative isolate bg-white px-6 py-24 sm:py-32 lg:px-8'>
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
      <Container>
        <div className='mx-auto max-w-2xl divide-y divide-gray-100 lg:mx-0 lg:max-w-none'>
          <div className='grid grid-cols-1 gap-10 py-16 lg:grid-cols-3'>
            <div>
              <h2 className='text-4xl font-semibold tracking-tight text-pretty text-gray-900'>
                Get in touch
              </h2>
              <p className='mt-4 text-base/7 text-gray-600'>
                Quam nunc nunc eu sed. Sed rhoncus quis ultricies ac
                pellentesque.
              </p>
            </div>
            <div className='grid grid-cols-1 gap-6 sm:grid-cols-2 lg:col-span-2 lg:gap-8'>
              <div className='rounded-2xl bg-gray-50 p-10'>
                <h3 className='text-base/7 font-semibold text-gray-900'>
                  Collaborate
                </h3>
                <dl className='mt-3 space-y-1 text-sm/6 text-gray-600'>
                  <div>
                    <dt className='sr-only'>Contact Us</dt>
                    <dd>
                      <a
                        href='mailto:collaborate@example.com'
                        className='font-semibold text-indigo-600'
                      >
                        contact@intellectsera.com
                      </a>
                    </dd>
                  </div>
                </dl>
              </div>
              <div className='rounded-2xl bg-gray-50 p-10'>
                <h3 className='text-base/7 font-semibold text-gray-900'>
                  Sales
                </h3>
                <dl className='mt-3 space-y-1 text-sm/6 text-gray-600'>
                  <div>
                    <dt className='sr-only'>Email</dt>
                    <dd>
                      <a
                        href='mailto:press@example.com'
                        className='font-semibold text-indigo-600'
                      >
                        sales@intellectsera.com
                      </a>
                    </dd>
                  </div>
                </dl>
              </div>
              <div className='rounded-2xl bg-gray-50 p-10'>
                <h3 className='text-base/7 font-semibold text-gray-900'>
                  Join our team
                </h3>
                <dl className='mt-3 space-y-1 text-sm/6 text-gray-600'>
                  <div>
                    <dt className='sr-only'>Email</dt>
                    <dd>
                      <a
                        href='mailto:careers@example.com'
                        className='font-semibold text-indigo-600'
                      >
                        hr@intellectsera.com
                      </a>
                    </dd>
                  </div>
                </dl>
              </div>
              <div className='rounded-2xl bg-gray-50 p-10'>
                <h3 className='text-base/7 font-semibold text-gray-900'>
                  Support
                </h3>
                <dl className='mt-3 space-y-1 text-sm/6 text-gray-600'>
                  <div>
                    <dt className='sr-only'>Email</dt>
                    <dd>
                      <a
                        href='mailto:hello@example.com'
                        className='font-semibold text-indigo-600'
                      >
                        support@intellectsera.com
                      </a>
                    </dd>
                  </div>
                </dl>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
}
