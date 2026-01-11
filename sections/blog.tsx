'use client';

import { Container } from '../components/container';
import { Heading, Lead, Subheading } from '../components/text';
import { motion, Variants } from 'framer-motion';

const blogPosts = [
  {
    id: 1,
    title:
      'Why Today’s Graduates Must Rethink Their Career Path in the Era of AI',
    href: '/blog/post-IEB01',
    description:
      'From voice assistants to smart recommendations, AI is silently transforming how we live, work, and connect. This post explores the subtle yet powerful integration of artificial intelligence in our daily routines.',
    imageUrl:
      'https://images.unsplash.com/photo-1629872928185-171e13c8e58b?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8aW5kaWFuJTIwZWR1Y2F0aW9ufGVufDB8fDB8fHww',
    date: 'July 30, 2025',
    datetime: '2025-07-30',
    author: {
      name: 'Tamil Maran',
      imageUrl:
        'https://cdn.sanity.io/images/ssqh4ksj/production/cd1ee59e9e4c2ff30c303de6c7d1066c057419d5-7952x5304.jpg?rect=2370,0,5304,5304&w=64&h=64&auto=format',
    },
  },
  {
    id: 2,
    title: 'Why Design and UI Matter More Than Ever in the Digital World',
    href: '/blog/post-IEB01',
    description:
      'Sustainability is no longer just about the environment—it’s shaping the future of digital experiences. Learn how designers are adopting green principles in tech and UI/UX.',
    imageUrl:
      'https://images.unsplash.com/photo-1587440871875-191322ee64b0?q=80&w=871&auto=format&fit=crop&w=3600&q=80&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    date: 'July 31, 2025',
    datetime: '2025-07-31',
    author: {
      name: 'Priya Nair',
      imageUrl:
        'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?ixlib=rb-4.0.3&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
    },
  },
  {
    id: 3,
    title: 'The Real ROI of Investing in Custom Software for Your Business',
    href: '/blog/post-IEB01',
    description:
      'As companies embrace flexible work environments, culture and collaboration have been redefined. Discover the strategies successful teams use to stay connected and productive.',
    imageUrl:
      'https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=872&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    date: 'June 25, 2025',
    datetime: '2025-06-25',
    author: {
      name: 'James Carter',
      imageUrl:
        'https://images.unsplash.com/photo-1544723795-3fb6469f5b39?ixlib=rb-4.0.3&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
    },
  },
];

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 50 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.2,
      duration: 0.6,
      ease: 'easeOut',
    },
  }),
};

function FeaturedPosts() {
  return (
    <div className='mt-16 pb-14'>
      <Container>
        <div className='mt-6 grid grid-cols-1 gap-8 lg:grid-cols-3'>
          {blogPosts.map((post, index) => (
            <motion.article
              key={post.id}
              className='relative isolate flex flex-col justify-end overflow-hidden rounded-2xl bg-gray-900 px-8 pt-80 pb-8 sm:pt-48 lg:pt-80'
              initial='hidden'
              whileInView='visible'
              viewport={{ once: true, amount: 0.3 }}
              variants={cardVariants}
              custom={index}
            >
              <img
                alt=''
                src={post.imageUrl}
                className='absolute inset-0 -z-10 size-full object-cover'
              />
              <div className='absolute inset-0 -z-10 bg-gradient-to-t from-gray-900 via-gray-900/40' />
              <div className='absolute inset-0 -z-10 rounded-2xl ring-1 ring-gray-900/10 ring-inset' />
              <div className='flex flex-wrap items-center gap-y-1 overflow-hidden text-sm/6 text-gray-300'>
                <time dateTime={post.datetime} className='mr-8'>
                  {post.date}
                </time>
              </div>
              <h3 className='mt-3 text-lg/6 font-semibold text-white'>
                <a href={post.href}>
                  <span className='absolute inset-0' />
                  {post.title}
                </a>
              </h3>
            </motion.article>
          ))}
        </div>
      </Container>
    </div>
  );
}

export default function Blog() {
  return (
    <main className='overflow-hidden' id='blog'>
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
        >
          <Subheading className='mt-16'>Blog</Subheading>
          <Heading as='h1' className='mt-2'>
            Insights, Ideas & Innovations.
          </Heading>
          <Lead className='mt-6 max-w-3xl'>
            Thoughts on tech, design, education, and digital growth that inspire
            and inform.
          </Lead>
        </motion.div>
      </Container>

      <FeaturedPosts />
    </main>
  );
}
