import { clsx } from 'clsx';

// === MANUAL SWITCH: Change this to 1, 2, or 3 to apply a different gradient ===
const GRADIENT_VARIANT = 2;

// === Centralized gradient map ===
const gradientMap: Record<number, string> = {
  1: 'from-[#fff1be] from-28% via-[#ee87cb] via-70% to-[#b060ff]',
  2: 'from-[#a1ffce] from-20% via-[#00d2ff] via-70% to-[#2193b0]',
  3: 'from-[#d4fc79] from-20% via-[#96e6a1] via-65% to-[#00c9a7]',
};

const gradientClass = clsx(
  'bg-linear-115',
  gradientMap[GRADIENT_VARIANT],
  'sm:bg-linear-145'
);

// === Gradient Block Component ===
export function Gradient({
  className,
  ...props
}: React.ComponentPropsWithoutRef<'div'>) {
  return <div {...props} className={clsx(className, gradientClass)} />;
}

// === Background Glow Component ===
export function GradientBackground() {
  return (
    <div className='relative mx-auto max-w-7xl'>
      <div
        className={clsx(
          'absolute -top-44 -right-60 h-60 w-[36rem] transform-gpu md:right-0',
          gradientClass,
          'rotate-[-10deg] rounded-full blur-3xl'
        )}
      />
    </div>
  );
}
