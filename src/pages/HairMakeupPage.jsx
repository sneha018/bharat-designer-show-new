import React from 'react';
import Meta from '../components/Meta.jsx';

const PHOTO = '/hero/s3r6.JPG'; // the wide photo at the top: any wide photo from the public folder
const LOGO = '/logo/Lakme-logo.png'; // white logo, so it always sits on black

function HairAndMakeupPage() {
  return (
    <>
      <Meta title="Hair and Makeup | Bharat Designer Show" description="Hair and makeup at Bharat Designer Show with Lakmé Academy, powered by Aptech." />

      <main className="bg-white text-black">
        {/* ═════ HERO: one bright photo, edge to edge ═════ */}
        <section className="bg-black pt-[72px] md:pt-0">
          <img src={PHOTO} alt="Three models in retro looks on the Bharat Designer Show runway" className="aspect-[3/2] w-full object-cover object-top md:aspect-auto md:h-[60svh] md:min-h-[340px]" />
        </section>

        {/* ═════ TITLE + LOGO: the black block steps up over the photo ═════ */}
        <section className="grid pb-10 md:grid-cols-[1fr_min(44vw,600px)]">
          <div className="px-5 py-10 md:px-10 md:py-8 lg:px-16">
            <h1 className="text-[clamp(3.2rem,min(6.6vw,13svh),6.5rem)] font-bold leading-[0.95] tracking-tighter">
              Hair and
              <br />
              Makeup
            </h1>
            <p className="mt-4 text-base text-black/70 md:text-lg">The finishing touch behind every runway look.</p>
          </div>
          <div className="flex items-center justify-center bg-black px-8 py-14 md:-mt-14 md:px-12 md:py-12">
            <img src={LOGO} alt="Lakmé Academy, powered by Aptech" width="398" height="166" className="h-auto w-full max-w-[400px]" />
          </div>
        </section>
      </main>
    </>
  );
}

export default HairAndMakeupPage;