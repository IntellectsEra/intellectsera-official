import IntellectsLogo from "/branding/Intellects-logo.png";
import IntellectsTypo from "/branding/Intellects-typo.png";

export function Logo() {
  return (
    <>
      {/* <h1 className='text-lg font-mono font-semibold tracking-tight text-gray-950 sm:text-2xl'>
        IntellectsEra
      </h1> */}
      <div className="flex items-center gap-2">
        <img src={IntellectsLogo} alt="Intellects Era Logo" className="w-auto h-8 object-contain invert" />
        <img src={IntellectsTypo} alt="Intellects Era Logo" className="w-auto h-8 object-contain invert" />
      </div>
    </>
  );
}
