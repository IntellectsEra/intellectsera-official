'use client';

import {
  Disclosure,
  DisclosureButton,
  DisclosurePanel,
} from '@headlessui/react';
import { Bars2Icon } from '@heroicons/react/24/solid';
import { motion } from 'framer-motion';
import { Link } from '../components/link';
import { Logo } from '../components/logo';
import { PlusGrid, PlusGridItem, PlusGridRow } from '../components/plus-grid';
import { Button } from '@/components/button';
import { usePathname } from 'next/navigation';

const links = [
  { href: 'company', label: 'Company' },
  { href: 'services', label: 'Services' },
  { href: 'features', label: 'Features' },
  { href: 'blog', label: 'Blog' },
];

function DesktopNav() {
  return (
    <nav className='relative hidden lg:flex'>
      {links.map(({ href, label }, i) => (
        <PlusGridItem className='relative h-full flex items-center' key={href}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: i * 0.1, ease: 'easeOut' }}
          >
            {' '}
            <Link
              href={`/#${href}`}
              onClick={(e) => {
                e.preventDefault();
                const section = document.getElementById(href);
                section?.scrollIntoView({ behavior: 'smooth' });
              }}
              className='flex items-center px-4 py-3 text-base font-medium text-gray-950 bg-blend-multiply data-hover:bg-black/[2.5%] cursor-pointer'
            >
              {label}
            </Link>
          </motion.div>
        </PlusGridItem>
      ))}
    </nav>
  );
}

function MobileNavButton() {
  return (
    <DisclosureButton
      className='flex size-12 items-center justify-center self-center rounded-lg data-hover:bg-black/5 lg:hidden'
      aria-label='Open main menu'
    >
      <Bars2Icon className='size-6' />
    </DisclosureButton>
  );
}

function MobileNav() {
  return (
    <DisclosurePanel className='lg:hidden'>
      <div className='flex flex-col gap-6 py-4'>
        {links.map(({ href, label }, linkIndex) => (
          <motion.div
            initial={{ opacity: 0, rotateX: -90 }}
            animate={{ opacity: 1, rotateX: 0 }}
            transition={{
              duration: 0.3,
              delay: linkIndex * 0.08,
              ease: 'easeOut',
            }}
            key={href}
          >
            <Link
              href={`/#${href}`}
              className='text-base font-medium text-gray-950'
            >
              {label}
            </Link>
          </motion.div>
        ))}

        <motion.div
          initial={{ opacity: 0, rotateX: -90 }}
          animate={{ opacity: 1, rotateX: 0 }}
          transition={{
            duration: 0.3,
            delay: links.length * 0.08,
            ease: 'easeOut',
          }}
          key={'contact'}
        >
          <Link
            href={'/contact'}
            className='text-base font-medium text-gray-950'
          >
            Contact Us
          </Link>
        </motion.div>
      </div>

      <div className='absolute left-1/2 w-screen -translate-x-1/2'>
        <div className='absolute inset-x-0 top-0 border-t border-black/5' />
        <div className='absolute inset-x-0 top-2 border-t border-black/5' />
      </div>
    </DisclosurePanel>
  );
}

export function Navbar() {
  const location = usePathname();

  return (
    <Disclosure as='header' className='pt-12 sm:pt-12'>
      <PlusGrid>
        <PlusGridRow className='relative flex justify-between'>
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className='relative flex gap-6'
          >
            <PlusGridItem className='py-3'>
              <Link href='/' title='Home' className='flex h-full items-center'>
                <Logo />
              </Link>
            </PlusGridItem>
          </motion.div>

          {location === '/' && <DesktopNav />}

          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.6 }}
            className='relative hidden lg:flex'
          >
            <PlusGridItem className='py-3'>
              <Link href='/contact' title='Contact'>
                <Button
                  variant='secondary'
                  className='font-mono cursor-pointer'
                >
                  Contact Us
                </Button>
              </Link>
            </PlusGridItem>
          </motion.div>

          <MobileNavButton />
        </PlusGridRow>
      </PlusGrid>

      <MobileNav />
    </Disclosure>
  );
}
