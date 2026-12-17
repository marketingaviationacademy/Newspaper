/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState } from 'react';
import { ArrowUpRight, Check } from 'lucide-react';
import { aviationAudio } from './utils/aviationAudio';
import {
  AircraftBlueprintDrawing,
  CockpitInstrumentBlueprint,
  FlyingAircraftBackdrop,
  RunwayMarkingsMotif,
} from './components/AviationIllustrations';
import { AviationPhotoFrame } from './components/AviationPhotoFrame';

const ACADEMY_WEBSITE_URL =
  'https://airways-aviation-india.marketing-aviationacademy.workers.dev/';
const REGISTRATION_FORM_URL =
  'https://docs.google.com/forms/d/e/1FAIpQLSd96U1uqzp5_mrlZp0EwHAgAqkiPscraQ4JrkQ1KtS5-H578w/viewform?usp=header';

const OFFICIAL_LOGO_SRC = '/assets/aistudio/images__1__521a170a.png';
const STEP_ONE_FLEET_IMG =
  '/src/assets/images/step_one_academy_fleet_1797498882768.jpg';
const STEP_TWO_COCKPIT_IMG =
  '/src/assets/images/step_two_student_cockpit_1797498883222.jpg';

const LEGACY_VISITED_STORAGE_KEY = 'airways_aviation_hyd_step1_visited';

export default function App() {
  // Always start fresh on every page load or refresh (temporary in-memory state only)
  const [stepOneVisited, setStepOneVisited] = useState<boolean>(false);
  const [activeCta, setActiveCta] = useState<'step1' | 'step2' | null>(null);

  useEffect(() => {
    // Clear any previously saved visited status so reloads always start clean
    try {
      window.sessionStorage.removeItem(LEGACY_VISITED_STORAGE_KEY);
      window.localStorage.removeItem(LEGACY_VISITED_STORAGE_KEY);
    } catch {
      // Ignore storage errors in restricted browsing modes
    }

    // Initialize subtle aviation cabin ambience and opening chime with autoplay fallback
    const cleanupAudio = aviationAudio.init();

    // Keep canonical URL and og:url synchronized with the live deployment URL
    try {
      const currentUrl = window.location.origin + window.location.pathname;
      let canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
      if (!canonical) {
        canonical = document.createElement('link');
        canonical.rel = 'canonical';
        document.head.appendChild(canonical);
      }
      canonical.href = currentUrl;

      let ogUrl = document.querySelector<HTMLMetaElement>('meta[property="og:url"]');
      if (!ogUrl) {
        ogUrl = document.createElement('meta');
        ogUrl.setAttribute('property', 'og:url');
        document.head.appendChild(ogUrl);
      }
      ogUrl.content = currentUrl;
    } catch {
      // Ignore DOM metadata errors in restricted contexts
    }

    return () => {
      cleanupAudio();
    };
  }, []);

  const triggerCtaFeedback = (step: 'step1' | 'step2') => {
    setActiveCta(step);
    window.setTimeout(() => {
      setActiveCta((prev) => (prev === step ? null : prev));
    }, 320);
  };

  const handleStepOneClick = () => {
    aviationAudio.playStepOneConfirmation();
    setStepOneVisited(true);
    triggerCtaFeedback('step1');
  };

  const handleStepOneAuxClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
    if (event.button === 1) {
      aviationAudio.playStepOneConfirmation();
      setStepOneVisited(true);
    }
  };

  const handleStepTwoClick = () => {
    aviationAudio.playStepTwoConfirmation();
    triggerCtaFeedback('step2');
  };

  return (
    <div className="relative flex min-h-[100dvh] w-full flex-col justify-between bg-white text-[#22292F] overflow-x-clip [@media(min-width:768px)_and_(min-height:620px)]:h-[100dvh] [@media(min-width:768px)_and_(min-height:620px)]:overflow-hidden">
      {/* Subtle animated single-engine aircraft flying across the pure white backdrop */}
      <FlyingAircraftBackdrop />

      {/* Subtle low-opacity technical aviation blueprints in open margins */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed -left-28 bottom-12 hidden w-[320px] opacity-[0.11] xl:block animate-blueprint-drift"
      >
        <AircraftBlueprintDrawing />
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none fixed -right-24 top-20 hidden w-[250px] opacity-[0.11] xl:block"
      >
        <CockpitInstrumentBlueprint />
      </div>

      {/* =====================================================================
          TOP HEADER: OFFICIAL LOGO & CENTRAL THEME
         ===================================================================== */}
      <header className="relative z-10 shrink-0 px-4 pt-4 pb-2 sm:px-8 sm:pt-5 sm:pb-3 lg:pt-6">
        <div className="mx-auto max-w-5xl text-center">
          {/* Official Airways Aviation Academy Logo (unmodified proportions & colours) */}
          <div className="animate-logo-in flex justify-center">
            <img
              src={OFFICIAL_LOGO_SRC}
              alt="Airways Aviation Academy"
              decoding="sync"
              className="h-8 w-auto object-contain sm:h-9 lg:h-11"
            />
          </div>

          <h1 className="animate-heading-up mx-auto mt-2.5 max-w-2xl text-[20px] font-semibold tracking-[0.025em] leading-[1.22] text-[#22292F] [text-wrap:balance] sm:mt-3.5 sm:text-[25px] lg:text-[30px]">
            YOUR PILOT JOURNEY STARTS HERE.
          </h1>

          <p className="animate-subcopy-up mx-auto mt-1 max-w-xl text-[13px] font-normal leading-[1.5] text-[#55606A] sm:mt-1.5 sm:text-[14.5px]">
            Every great pilot begins with a first step. Discover your
            possibilities and take your first step towards the skies.
          </p>
        </div>
      </header>

      {/* =====================================================================
          MAIN TWO SIDE-BY-SIDE EQUAL-HEIGHT STEPS
         ===================================================================== */}
      <main className="relative z-10 flex flex-1 items-center px-4 py-2 sm:px-8 sm:py-3">
        <div className="mx-auto grid w-full max-w-5xl grid-cols-1 items-stretch gap-3.5 sm:gap-5 md:grid-cols-2 md:gap-7 lg:gap-9">
          {/* -----------------------------------------------------------------
              STEP 01 – EXPLORE THE ACADEMY (LEFT)
             ----------------------------------------------------------------- */}
          <section
            id="step-01"
            aria-labelledby="step-01-heading"
            data-visited={stepOneVisited ? 'true' : 'false'}
            className={`animate-step-one flex h-full flex-col rounded-sm p-3.5 transition-colors duration-500 ease-out sm:p-5 lg:p-6 ${
              stepOneVisited ? 'bg-[#EEF6F1]' : 'bg-[#FAFBFD]'
            }`}
          >
            {/* Academy Fleet & Hangar Photography */}
            <AviationPhotoFrame
              src={STEP_ONE_FLEET_IMG}
              alt="Modern single-engine training aircraft lined up outside an international aviation academy hangar"
              aspectClass="h-[112px] sm:h-[150px] md:h-[clamp(130px,22vh,220px)]"
              priority
              fallbackLabel="Academy Aircraft Fleet & Training Facilities"
            />

            {/* Step 01 Copy & Action */}
            <div className="flex flex-1 flex-col pt-3 sm:pt-4 lg:pt-5">
              <div className="flex items-center justify-between gap-3">
                <span
                  className={`text-[11px] font-semibold tracking-[0.18em] tabular-nums transition-colors duration-500 ease-out sm:text-[12px] ${
                    stepOneVisited ? 'text-[#236546]' : 'text-[#E32619]'
                  }`}
                >
                  STEP 01
                </span>

                {stepOneVisited && (
                  <span
                    className="animate-visited-in inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-[0.14em] text-[#1F5C3F] sm:text-[11.5px]"
                    aria-live="polite"
                  >
                    <Check size={14} strokeWidth={2.4} aria-hidden="true" />
                    <span>VISITED</span>
                  </span>
                )}
              </div>

              <h2
                id="step-01-heading"
                className={`mt-1.5 text-[17.5px] font-semibold tracking-[0.015em] leading-[1.26] transition-colors duration-500 ease-out sm:mt-2 sm:text-[20px] lg:text-[22px] ${
                  stepOneVisited ? 'text-[#1B4D36]' : 'text-[#22292F]'
                }`}
              >
                EXPLORE THE ACADEMY
              </h2>

              <p className="mt-1.5 text-[13.5px] font-normal leading-[1.55] text-[#55606A] sm:mt-2 sm:text-[14px] lg:text-[15px]">
                Discover our training programmes, aircraft fleet, facilities and
                global opportunities.
              </p>

              <div className="mt-auto pt-3.5 sm:pt-5">
                <a
                  href={ACADEMY_WEBSITE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-aviation-step-cta="true"
                  onClick={handleStepOneClick}
                  onAuxClick={handleStepOneAuxClick}
                  className={`group inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-sm px-5 py-2.5 text-[12px] font-semibold tracking-[0.1em] text-white transition-all duration-300 ease-out active:scale-[0.985] focus-visible:outline-2 focus-visible:outline-offset-2 sm:min-h-[48px] sm:px-6 sm:py-3 sm:text-[13px] ${
                    stepOneVisited
                      ? 'bg-[#1F5C3F] hover:bg-[#174830] focus-visible:outline-[#1F5C3F]'
                      : 'bg-[#2B343B] hover:bg-[#1E252A] focus-visible:outline-[#E32619]'
                  } ${activeCta === 'step1' ? 'animate-btn-confirm' : ''}`}
                >
                  <span className="whitespace-nowrap">EXPLORE OUR WEBSITE</span>
                  <ArrowUpRight
                    size={16}
                    strokeWidth={2}
                    className="shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </a>
              </div>
            </div>
          </section>

          {/* -----------------------------------------------------------------
              STEP 02 – STUDENT REGISTRATION (RIGHT)
             ----------------------------------------------------------------- */}
          <section
            id="step-02"
            aria-labelledby="step-02-heading"
            className="animate-step-two flex h-full flex-col rounded-sm bg-[#FAFBFD] p-3.5 sm:p-5 lg:p-6"
          >
            {/* Student Pilot & Glass Cockpit Photography */}
            <AviationPhotoFrame
              src={STEP_TWO_COCKPIT_IMG}
              alt="Student pilot in uniform inside a modern glass-cockpit training aircraft aligned with the runway"
              aspectClass="h-[112px] sm:h-[150px] md:h-[clamp(130px,22vh,220px)]"
              priority
              fallbackLabel="Student Pilot Cockpit Training Environment"
            />

            {/* Step 02 Copy & Action */}
            <div className="flex flex-1 flex-col pt-3 sm:pt-4 lg:pt-5">
              <div className="flex items-center justify-between gap-3">
                <span className="text-[11px] font-semibold tracking-[0.18em] text-[#E32619] tabular-nums sm:text-[12px]">
                  STEP 02
                </span>
              </div>

              <h2
                id="step-02-heading"
                className="mt-1.5 text-[17.5px] font-semibold tracking-[0.015em] leading-[1.26] text-[#22292F] sm:mt-2 sm:text-[20px] lg:text-[22px]"
              >
                TAKE YOUR FIRST STEP
              </h2>

              <p className="mt-1.5 text-[13.5px] font-normal leading-[1.55] text-[#55606A] sm:mt-2 sm:text-[14px] lg:text-[15px]">
                Share your details with us and let our academy team guide you
                towards your pilot training journey.
              </p>

              <div className="mt-auto pt-3.5 sm:pt-5">
                <a
                  href={REGISTRATION_FORM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-aviation-step-cta="true"
                  onClick={handleStepTwoClick}
                  className={`group inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-sm bg-[#E32619] px-5 py-2.5 text-[12px] font-semibold tracking-[0.1em] text-white transition-all duration-200 hover:bg-[#C61F14] active:scale-[0.985] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#22292F] sm:min-h-[48px] sm:px-6 sm:py-3 sm:text-[13px] ${
                    activeCta === 'step2' ? 'animate-btn-confirm' : ''
                  }`}
                >
                  <span className="whitespace-nowrap">REGISTER YOUR INTEREST</span>
                  <ArrowUpRight
                    size={16}
                    strokeWidth={2}
                    className="shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </a>
              </div>
            </div>
          </section>
        </div>
      </main>

      {/* =====================================================================
          COMPACT MINIMAL FOOTER
         ===================================================================== */}
      <footer className="relative z-10 shrink-0 px-4 pt-1.5 pb-4 sm:px-8 sm:pt-2 sm:pb-5">
        <div className="mx-auto flex max-w-5xl flex-col items-center text-center">
          <RunwayMarkingsMotif className="mb-1 h-5 w-32 sm:mb-1.5 sm:h-6 sm:w-36" />
          <p className="text-[12.5px] font-semibold tracking-[0.03em] text-[#22292F] sm:text-[14px]">
            THE SKY IS NOT THE LIMIT. IT&apos;S YOUR BEGINNING.
          </p>
          <p className="mt-0.5 text-[11.5px] font-normal tracking-[0.04em] text-[#5C6770] sm:mt-1 sm:text-[12.5px]">
            Airways Aviation Academy | Hyderabad
          </p>
        </div>
      </footer>
    </div>
  );
}
