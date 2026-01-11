'use client';

import { motion } from 'framer-motion';
import { PlusGrid, PlusGridItem, PlusGridRow } from '@/components/plus-grid';
import { Button } from '../components/button';
import { Container } from '../components/container';
import { Gradient } from '../components/gradient';
import { Link } from '../components/link';
import { Logo } from '../components/logo';
import { Subheading } from '../components/text';

function CallToAction() {
  return (
    <motion.div
      className='relative pt-20 pb-16 text-center sm:py-24'
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: 'easeOut' }}
      viewport={{ once: true }}
    >
      <motion.hgroup>
        <Subheading>We’re Hiring</Subheading>
        <motion.p
          className='mt-6 text-3xl font-medium tracking-tight text-gray-950 sm:text-5xl'
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.6 }}
          viewport={{ once: true }}
        >
          Build with purpose.
          <br />
          Join and Grow with us.
        </motion.p>
      </motion.hgroup>
      <motion.p
        className='mx-auto mt-6 md:max-w-[38%] text-sm/6 text-gray-500'
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.6 }}
        viewport={{ once: true }}
      >
        If you’re passionate about design, development, or storytelling. Then
        share your profile to{' '}
        <strong className='font-mono'>hr@intellectsera.com</strong>
      </motion.p>
      <motion.div
        className='mt-6'
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.6 }}
        viewport={{ once: true }}
      >
        <Button
          className='w-full sm:w-auto font-mono'
          href='mailto:hr@intellectsera.com'
          target='_blank'
        >
          🚀 Send Your Story
        </Button>
      </motion.div>
    </motion.div>
  );
}

function SitemapLinks({ children }: { children: React.ReactNode }) {
  return <ul className='space-y-4 font-mono text-sm/6'>{children}</ul>;
}

function SitemapLink(props: React.ComponentPropsWithoutRef<typeof Link>) {
  return (
    <li>
      <Link
        {...props}
        className='font-medium text-gray-950 data-hover:text-gray-950/75'
      />
    </li>
  );
}

function Sitemap() {
  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.5 }}
        viewport={{ once: true }}
      >
        <SitemapLinks>
          <SitemapLink href='/terms-conditions'>Terms of service</SitemapLink>
        </SitemapLinks>
      </motion.div>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.5 }}
        viewport={{ once: true }}
      >
        <SitemapLinks>
          <SitemapLink href='/privacy'>Privacy policy</SitemapLink>
        </SitemapLinks>
      </motion.div>
    </>
  );
}

function SocialIconX(props: React.ComponentPropsWithoutRef<'svg'>) {
  return (
    <svg viewBox='0 0 16 16' fill='currentColor' {...props}>
      <path d='M12.6 0h2.454l-5.36 6.778L16 16h-4.937l-3.867-5.594L2.771 16H.316l5.733-7.25L0 0h5.063l3.495 5.114L12.6 0zm-.86 14.376h1.36L4.323 1.539H2.865l8.875 12.837z' />
    </svg>
  );
}

function SocialIconFacebook(props: React.ComponentPropsWithoutRef<'svg'>) {
  return (
    <svg viewBox='0 0 16 16' fill='currentColor' {...props}>
      <path
        fillRule='evenodd'
        clipRule='evenodd'
        d='M16 8.05C16 3.603 12.418 0 8 0S0 3.604 0 8.05c0 4.016 2.926 7.346 6.75 7.95v-5.624H4.718V8.05H6.75V6.276c0-2.017 1.194-3.131 3.022-3.131.875 0 1.79.157 1.79.157v1.98h-1.008c-.994 0-1.304.62-1.304 1.257v1.51h2.219l-.355 2.326H9.25V16c3.824-.604 6.75-3.934 6.75-7.95z'
      />
    </svg>
  );
}

function SocialIconLinkedIn(props: React.ComponentPropsWithoutRef<'svg'>) {
  return (
    <svg viewBox='0 0 16 16' fill='currentColor' {...props}>
      <path d='M14.82 0H1.18A1.169 1.169 0 000 1.154v13.694A1.168 1.168 0 001.18 16h13.64A1.17 1.17 0 0016 14.845V1.15A1.171 1.171 0 0014.82 0zM4.744 13.64H2.369V5.996h2.375v7.644zm-1.18-8.684a1.377 1.377 0 11.52-.106 1.377 1.377 0 01-.527.103l.007.003zm10.075 8.683h-2.375V9.921c0-.885-.015-2.025-1.234-2.025-1.218 0-1.425.966-1.425 1.968v3.775H6.233V5.997H8.51v1.05h.032c.317-.601 1.09-1.235 2.246-1.235 2.405-.005 2.851 1.578 2.851 3.63v4.197z' />
    </svg>
  );
}

function SocialLinks() {
  return (
    <>
      {['https://facebook.com', 'https://x.com', 'https://linkedin.com'].map(
        (url, index) => (
          <motion.div
            key={url}
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 + index * 0.1, duration: 0.5 }}
            viewport={{ once: true }}
          >
            <Link
              href={url}
              target='_blank'
              aria-label={`Visit us on ${url}`}
              className='text-gray-950 data-hover:text-gray-950/75'
            >
              {url.includes('facebook') && (
                <SocialIconFacebook className='size-4' />
              )}
              {url.includes('x.com') && <SocialIconX className='size-4' />}
              {url.includes('linkedin') && (
                <SocialIconLinkedIn className='size-4' />
              )}
            </Link>
          </motion.div>
        )
      )}
    </>
  );
}

function Copyright() {
  return (
    <motion.div
      className='text-sm/6 font-mono text-gray-950 text-center sm:text-left'
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.4, duration: 0.5 }}
      viewport={{ once: true }}
    >
      &copy; {new Date().getFullYear()} IntellectsEra Technologies Pvt Ltd. All
      rights reserved.
    </motion.div>
  );
}

export function Footer() {
  return (
    <footer>
      <Gradient className='relative'>
        <div className='absolute inset-2 rounded-4xl bg-white/80' />
        <Container>
          <CallToAction />
          <PlusGrid className='pb-16'>
            <PlusGridRow>
              <div className='flex items-center justify-center sm:justify-between flex-wrap gap-y-10 lg:gap-8'>
                <div className='col-span-2 flex'>
                  <PlusGridItem className='py-3'>
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.1, duration: 0.5 }}
                      viewport={{ once: true }}
                    >
                      <Logo />
                    </motion.div>
                  </PlusGridItem>
                </div>
                <div className='flex items-center gap-x-8 gap-y-12'>
                  <Sitemap />
                </div>
              </div>
            </PlusGridRow>
            <PlusGridRow className='flex items-center justify-center sm:justify-between flex-wrap gap-3'>
              <div>
                <PlusGridItem className='py-3'>
                  <Copyright />
                </PlusGridItem>
              </div>
              <div className='flex'>
                <PlusGridItem className='flex items-center gap-8 py-3'>
                  <SocialLinks />
                </PlusGridItem>
              </div>
            </PlusGridRow>
          </PlusGrid>
        </Container>
      </Gradient>
    </footer>
  );
}
