import { ArrowRight } from 'lucide-react';
import { ABOUT_FEATURES, CLUB_IMAGES } from '../data/clubData';
import { MediaImage } from './MediaImage';
import { ParallaxFrame } from './ParallaxLayer';
import { Reveal } from './Reveal';

export function About() {
  const handleDiscoverClick = () => {
    document.querySelector('#why-us')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="about"
      className="relative bg-[#141414] border-t border-[#292929] py-16 sm:py-24 lg:py-32 overflow-x-clip"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-stretch">
          {/* Left: Architectural gym photography with scroll parallax */}
          <Reveal className="lg:col-span-6 flex flex-col">
            <div className="relative flex-1 min-h-[300px] sm:min-h-[440px] lg:min-h-full border border-[#292929] bg-[#090909] group overflow-hidden">
              <ParallaxFrame
                offset={28}
                scale={1.12}
                className="w-full h-full min-h-[300px] sm:min-h-[440px] lg:min-h-full"
              >
                <MediaImage
                  src={CLUB_IMAGES.gymInterior}
                  alt="Dark modern gym interior featuring power racks and chrome dumbbells"
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  containerClassName="w-full h-full"
                />
              </ParallaxFrame>
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#090909]/85 via-transparent to-transparent" />
              <div className="pointer-events-none absolute bottom-4 sm:bottom-5 left-4 sm:left-5 right-4 sm:right-5">
                <p className="text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.16em] text-[#D4D4D4]">
                  Representative Visual · Club Photography Replaceable
                </p>
              </div>
            </div>
          </Reveal>

          {/* Right: Editorial About Narrative + Feature Grid */}
          <div className="lg:col-span-6 flex flex-col justify-between">
            <Reveal delay={0.08}>
              <p className="text-[12px] font-bold uppercase tracking-[0.24em] text-[#C8FF00] mb-4">
                Who We Are
              </p>
              <h2 className="font-display-tight text-[clamp(2.5rem,7vw,4.75rem)] uppercase text-white text-balance">
                More Than A Gym.
                <br />
                It&apos;s A Movement.
              </h2>
              <p className="mt-5 sm:mt-6 text-[15px] sm:text-[16px] leading-[1.7] text-[#A1A1A1] max-w-xl">
                At Base Fit Club, we believe fitness is more than lifting weights. It&apos;s about building confidence, discipline, strength and a healthier lifestyle. We provide a motivating training environment with guidance to help every individual reach their fitness goals.
              </p>
            </Reveal>

            <Reveal delay={0.14} className="mt-8 sm:mt-10">
              <div className="grid grid-cols-1 sm:grid-cols-2 border-t border-l border-[#292929]">
                {ABOUT_FEATURES.map((feature, index) => (
                  <div
                    key={feature.title}
                    className="p-5 sm:p-6 border-r border-b border-[#292929] bg-[#141414] hover:bg-[#1B1B1B] transition-colors"
                  >
                    <span className="block text-[11px] font-bold tracking-[0.18em] text-[#C8FF00] tabular-nums mb-2.5">
                      0{index + 1}
                    </span>
                    <h3 className="text-[14px] sm:text-[15px] font-bold uppercase tracking-[0.06em] text-white">
                      {feature.title}
                    </h3>
                    <p className="mt-2 text-[13px] sm:text-[14px] leading-relaxed text-[#A1A1A1]">
                      {feature.description}
                    </p>
                  </div>
                ))}
              </div>
            </Reveal>

            <Reveal delay={0.2} className="mt-8 sm:mt-9">
              <button
                type="button"
                onClick={handleDiscoverClick}
                className="group inline-flex items-center gap-3 text-[13px] font-extrabold uppercase tracking-[0.16em] text-white hover:text-[#C8FF00] transition-colors cursor-pointer min-h-[44px]"
              >
                <span className="pb-1 border-b border-[#C8FF00]">Discover Our Story</span>
                <ArrowRight className="w-4 h-4 text-[#C8FF00] transition-transform duration-200 group-hover:translate-x-1" />
              </button>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
