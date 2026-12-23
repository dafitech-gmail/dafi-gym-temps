import { useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { DemoNoticeBar } from './components/DemoNoticeBar';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { ManifestoBand } from './components/ManifestoBand';
import { Programs } from './components/Programs';
import { ProgramFinder } from './components/ProgramFinder';
import { NutritionCalculator } from './components/NutritionCalculator';
import { WhyChooseUs } from './components/WhyChooseUs';
import { Trainers } from './components/Trainers';
import { Gallery } from './components/Gallery';
import { Memberships } from './components/Memberships';
import { FaqSection } from './components/FaqSection';
import { Testimonials } from './components/Testimonials';
import { CtaBanner } from './components/CtaBanner';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { FloatingActions } from './components/FloatingActions';
import { TrialBookingContext, TrialBookingModal } from './components/TrialBookingModal';
import { useProposalConfig } from './hooks/useProposalConfig';

export default function App() {
  const [enquirySubject, setEnquirySubject] = useState<string>('');
  const [bookingOpen, setBookingOpen] = useState(false);
  const [bookingContext, setBookingContext] = useState<TrialBookingContext | undefined>(
    undefined
  );

  const { overrides } = useProposalConfig();

  const scrollToSection = (selector: string) => {
    const target = document.querySelector(selector);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const openTrialBooking = (context?: TrialBookingContext) => {
    setBookingContext(context);
    setBookingOpen(true);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#090909] text-white overflow-x-clip">
        <DemoNoticeBar />
        <Navbar onJoinClick={() => openTrialBooking()} />

        <main>
          <Hero
            onJoinClick={() => openTrialBooking()}
            onExploreClick={() => scrollToSection('#programs')}
            subtitleOverride={overrides.heroSubtitle}
          />

          <About />

          <ManifestoBand />

          <Programs
            onEnquireProgram={(programTitle) =>
              openTrialBooking({ program: programTitle })
            }
          />

          <ProgramFinder
            onBookProgram={(programTitle, goal) =>
              openTrialBooking({ program: programTitle, goal })
            }
          />

          <NutritionCalculator
            onBookNutrition={(goal, summaryNote) =>
              openTrialBooking({
                program: 'Nutrition Guidance',
                goal: goal === 'Muscle Building' ? 'Strength & Muscle' : goal,
                prefilledNote: summaryNote,
              })
            }
          />

          <WhyChooseUs />

          <Trainers />

          <Gallery />

          <Memberships
            plans={overrides.plans}
            onSelectPlan={(planName) =>
              openTrialBooking({ plan: planName })
            }
          />

          <FaqSection />

          <Testimonials items={overrides.testimonials} />

          <CtaBanner
            onJoinClick={() => openTrialBooking()}
            onContactClick={() => {
              setEnquirySubject('joining Base Fit Club');
              scrollToSection('#contact');
            }}
          />

          <Contact
            prefilledSubject={enquirySubject}
            phoneDisplayOverride={overrides.phoneDisplay}
          />
        </main>

        <Footer
          phoneDisplayOverride={overrides.phoneDisplay}
          socialOverrides={{
            instagram: overrides.instagramUrl,
            facebook: overrides.facebookUrl,
            youtube: overrides.youtubeUrl,
          }}
        />

        <FloatingActions
          onBookTrial={() => openTrialBooking()}
          phoneDisplay={overrides.phoneDisplay}
        />

        <TrialBookingModal
          isOpen={bookingOpen}
          initialContext={bookingContext}
          onClose={() => setBookingOpen(false)}
        />
      </div>
    </MotionConfig>
  );
}
