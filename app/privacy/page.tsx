import type { Metadata } from 'next';
import { Container } from '../../components/container';
import { GradientBackground } from '../../components/gradient';
import { Navbar } from '@/shared/navbar';
import { Footer } from '@/shared/footer';
import { Heading, Lead, Subheading } from '../../components/text';

export const metadata: Metadata = {
  title: 'Privacy Policy | IntellectsEra Technologies',
  description:
    'Learn how IntellectsEra Technologies collects, uses, and protects your personal information across our website, services, and digital products.',
};

export default function Privacy() {
  return (
    <main className='overflow-hidden'>
      <GradientBackground />
      <Container>
        <Navbar />

        <Subheading className='mt-16'>Privacy Policy</Subheading>
        <Heading as='h1' className='mt-2'>
          How We Protect Your Data at IntellectsEra Technologies Pvt Ltd
        </Heading>
        <Lead className='mt-6 max-w-3xl'>
          Your privacy is important to us. This policy outlines how we collect,
          use, and safeguard your personal information when you use our website
          or services.
        </Lead>
        <div className='text-gray-700'>
          <div className='max-w-2xl xl:mx-auto'>
            <h2 className='mt-12 mb-10 text-2xl/8 font-medium tracking-tight text-gray-950'>
              1. Information We Collect
            </h2>
            <p className='my-10 text-base/8'>
              We collect personal information such as your name, email, phone
              number, and company details when you fill out forms on our site or
              engage with our services. We also collect usage data like browser
              type and IP address to improve our platform.
            </p>

            <h2 className='mt-12 mb-10 text-2xl/8 font-medium tracking-tight text-gray-950'>
              2. How We Use Your Data
            </h2>
            <p className='my-10 text-base/8'>
              Your data is used to deliver services, respond to inquiries,
              process payments, and enhance your experience with IntellectsEra.
              We may also use it for analytics, marketing (with consent), and
              service improvements.
            </p>

            <h2 className='mt-12 mb-10 text-2xl/8 font-medium tracking-tight text-gray-950'>
              3. Sharing of Information
            </h2>
            <p className='my-10 text-base/8'>
              We do not sell or rent your personal information. We may share
              data with trusted partners who help us operate our services, as
              long as they adhere to confidentiality and security obligations.
            </p>

            <h2 className='mt-12 mb-10 text-2xl/8 font-medium tracking-tight text-gray-950'>
              4. Data Security
            </h2>
            <p className='my-10 text-base/8'>
              We implement technical and organizational measures to protect your
              data from unauthorized access, disclosure, alteration, or
              destruction.
            </p>

            <h2 className='mt-12 mb-10 text-2xl/8 font-medium tracking-tight text-gray-950'>
              5. Cookies and Tracking
            </h2>
            <p className='my-10 text-base/8'>
              Our website uses cookies to improve functionality and user
              experience. You can control cookie preferences through your
              browser settings.
            </p>

            <h2 className='mt-12 mb-10 text-2xl/8 font-medium tracking-tight text-gray-950'>
              6. Your Rights
            </h2>
            <p className='my-10 text-base/8'>
              You have the right to access, update, or request deletion of your
              personal data. Contact us if you wish to exercise these rights.
            </p>

            <h2 className='mt-12 mb-10 text-2xl/8 font-medium tracking-tight text-gray-950'>
              7. Data Retention
            </h2>
            <p className='my-10 text-base/8'>
              We retain your personal data only as long as necessary to fulfill
              the purposes outlined in this policy or comply with legal
              obligations.
            </p>

            <h2 className='mt-12 mb-10 text-2xl/8 font-medium tracking-tight text-gray-950'>
              8. Policy Updates
            </h2>
            <p className='my-10 text-base/8'>
              This Privacy Policy may be updated from time to time. The latest
              version will always be posted on this page with the effective
              date.
            </p>

            <h2 className='mt-12 mb-10 text-2xl/8 font-medium tracking-tight text-gray-950'>
              9. Contact Us
            </h2>
            <p className='my-10 text-base/8'>
              For any questions or concerns about your privacy, please contact
              us at{' '}
              <a
                className='text-indigo-600 font-mono'
                href='mailto:support@intellectsera.com'
              >
                support@intellectsera.com
              </a>
              . We take your concerns seriously and will respond promptly.
            </p>
          </div>
        </div>
      </Container>
      <Footer />
    </main>
  );
}
