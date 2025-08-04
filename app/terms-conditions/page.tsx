import type { Metadata } from 'next';
import { Container } from '../../components/container';
import { GradientBackground } from '../../components/gradient';
import { Navbar } from '@/shared/navbar';
import { Footer } from '@/shared/footer';
import { Heading, Lead, Subheading } from '../../components/text';

export const metadata: Metadata = {
  title: 'Terms & Conditions | IntellectsEra Technologies',
  description:
    'Read the terms and conditions of using IntellectsEra Technologies’ website, services, and digital products. Stay informed about your rights and responsibilities.',
};

export default function TermsConditions() {
  return (
    <main className='overflow-hidden'>
      <GradientBackground />
      <Container>
        <Navbar />

        <Subheading className='mt-16'>Terms & Conditions</Subheading>
        <Heading as='h1' className='mt-2'>
          Please Read These Carefully Before Using Our Services
        </Heading>
        <Lead className='mt-6 max-w-[90%]'>
          This page outlines the legal terms that govern your use of{' '}
          <span className='font-mono'>IntellectsEra Technologies Pvt Ltd.</span>{' '}
          By using our website or services, you agree to comply with these
          terms.
        </Lead>
        <div className='mt-16 grid grid-cols-1 gap-8 pb-24 lg:grid-cols-[15rem_1fr] xl:grid-cols-[15rem_1fr_15rem]'>
          <div className='flex flex-wrap items-center gap-8 max-lg:justify-between lg:flex-col lg:items-start'></div>
          <div className='text-gray-700'>
            <div className='max-w-2xl xl:mx-auto'>
              <h2 className='mt-12 mb-10 text-2xl/8 font-medium tracking-tight text-gray-950'>
                1. Acceptance of Terms
              </h2>
              <p className='my-10 text-base/8'>
                By accessing or using services from IntellectsEra Technologies
                Pvt Ltd, you agree to be bound by these Terms and Conditions. If
                you do not agree to any part of the terms, please refrain from
                using our website or services.
              </p>

              <h2 className='mt-12 mb-10 text-2xl/8 font-medium tracking-tight text-gray-950'>
                2. Use of Services and Content
              </h2>
              <p className='my-10 text-base/8'>
                All services, software, and content provided by IntellectsEra
                are protected by intellectual property rights. You may not use
                our content for any unauthorized or commercial purpose without
                express written consent.
              </p>

              <h2 className='mt-12 mb-10 text-2xl/8 font-medium tracking-tight text-gray-950'>
                3. Client Responsibilities
              </h2>
              <p className='my-10 text-base/8'>
                Clients are responsible for maintaining accurate information
                during engagements. Any credentials or sensitive data provided
                should be protected. Misuse or negligence may result in service
                suspension.
              </p>

              <h2 className='mt-12 mb-10 text-2xl/8 font-medium tracking-tight text-gray-950'>
                4. Project Engagements
              </h2>
              <p className='my-10 text-base/8'>
                Upon confirmation and agreement of deliverables, we initiate
                your project. Delays in providing necessary information from
                your side may affect timelines. All intellectual property
                remains with IntellectsEra unless agreed otherwise.
              </p>

              <h2 className='mt-12 mb-10 text-2xl/8 font-medium tracking-tight text-gray-950'>
                5. Payments and Refunds
              </h2>
              <p className='my-10 text-base/8'>
                Payments must be made according to the mutually agreed schedule.
                We reserve the right to pause or terminate work in the event of
                non-payment. Refunds, if applicable, are processed based on our
                project-specific agreements.
              </p>

              <h2 className='mt-12 mb-10 text-2xl/8 font-medium tracking-tight text-gray-950'>
                6. Changes to Terms
              </h2>
              <p className='my-10 text-base/8'>
                We may revise these terms occasionally. Updated versions will be
                posted on this page. Continued use of our services after changes
                indicates acceptance of the revised terms.
              </p>

              <h2 className='mt-12 mb-10 text-2xl/8 font-medium tracking-tight text-gray-950'>
                7. Professional Conduct
              </h2>
              <p className='my-10 text-base/8'>
                We expect courteous, respectful communication throughout all
                interactions. Any abusive, discriminatory, or disruptive
                behavior may lead to immediate termination of services.
              </p>

              <h2 className='mt-12 mb-10 text-2xl/8 font-medium tracking-tight text-gray-950'>
                8. Intellectual Property Rights
              </h2>
              <p className='my-10 text-base/8'>
                All branding, design assets, code, and deliverables created by
                IntellectsEra remain our intellectual property unless a separate
                agreement states otherwise. Unauthorized use is strictly
                prohibited.
              </p>

              <h2 className='mt-12 mb-10 text-2xl/8 font-medium tracking-tight text-gray-950'>
                9. Limitation of Liability
              </h2>
              <p className='my-10 text-base/8'>
                IntellectsEra Technologies Pvt Ltd is not liable for any
                indirect, incidental, or consequential damages that arise from
                your use of our website or services.
              </p>

              <h2 className='mt-12 mb-10 text-2xl/8 font-medium tracking-tight text-gray-950'>
                10. Contact Us
              </h2>
              <p className='my-10 text-base/8'>
                If you have any questions or concerns regarding these Terms &
                Conditions, please write to us at{' '}
                <a
                  className='text-indigo-600 font-mono'
                  href='mailto:support@intellectsera.com'
                >
                  support@intellectsera.com
                </a>
                . We’re here to help.
              </p>
            </div>
          </div>
        </div>
      </Container>
      <Footer />
    </main>
  );
}
