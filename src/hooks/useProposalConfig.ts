import { useCallback, useEffect, useState } from 'react';
import {
  BUSINESS_INFO,
  MEMBERSHIP_PLANS,
  MembershipPlan,
  TESTIMONIAL_PLACEHOLDERS,
  TestimonialPlaceholder,
} from '../data/clubData';

const STORAGE_KEY = 'bfc_proposal_preview_v1';

export interface ProposalOverrides {
  heroSubtitle: string;
  phoneDisplay: string;
  instagramUrl: string;
  facebookUrl: string;
  youtubeUrl: string;
  plans: MembershipPlan[];
  testimonials: TestimonialPlaceholder[];
}

export function getDefaultOverrides(): ProposalOverrides {
  return {
    heroSubtitle:
      'Train harder. Get stronger. Become the best version of yourself. Your fitness journey starts at Base Fit Club.',
    phoneDisplay: BUSINESS_INFO.phoneDisplay,
    instagramUrl: BUSINESS_INFO.socialLinks[0].href,
    facebookUrl: BUSINESS_INFO.socialLinks[1].href,
    youtubeUrl: BUSINESS_INFO.socialLinks[2].href,
    plans: MEMBERSHIP_PLANS.map((plan) => ({
      ...plan,
      benefits: [...plan.benefits],
    })),
    testimonials: TESTIMONIAL_PLACEHOLDERS.map((slot) => ({ ...slot })),
  };
}

function loadStoredOverrides(): ProposalOverrides {
  const defaults = getDefaultOverrides();
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaults;
    const parsed = JSON.parse(raw) as Partial<ProposalOverrides>;

    return {
      heroSubtitle:
        typeof parsed.heroSubtitle === 'string' ? parsed.heroSubtitle : defaults.heroSubtitle,
      phoneDisplay:
        typeof parsed.phoneDisplay === 'string' ? parsed.phoneDisplay : defaults.phoneDisplay,
      instagramUrl:
        typeof parsed.instagramUrl === 'string' ? parsed.instagramUrl : defaults.instagramUrl,
      facebookUrl:
        typeof parsed.facebookUrl === 'string' ? parsed.facebookUrl : defaults.facebookUrl,
      youtubeUrl:
        typeof parsed.youtubeUrl === 'string' ? parsed.youtubeUrl : defaults.youtubeUrl,
      plans:
        Array.isArray(parsed.plans) && parsed.plans.length === defaults.plans.length
          ? parsed.plans.map((p, idx) => ({
              ...defaults.plans[idx],
              ...p,
              benefits: Array.isArray(p?.benefits) ? p.benefits : defaults.plans[idx].benefits,
            }))
          : defaults.plans,
      testimonials:
        Array.isArray(parsed.testimonials) &&
        parsed.testimonials.length === defaults.testimonials.length
          ? parsed.testimonials.map((t, idx) => ({
              ...defaults.testimonials[idx],
              ...t,
            }))
          : defaults.testimonials,
    };
  } catch {
    return defaults;
  }
}

export function useProposalConfig() {
  const [overrides, setOverrides] = useState<ProposalOverrides>(() => loadStoredOverrides());

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(overrides));
    } catch {
      // Ignore storage quota errors in restricted iframe environments
    }
  }, [overrides]);

  const updateField = useCallback(
    <K extends keyof ProposalOverrides>(field: K, value: ProposalOverrides[K]) => {
      setOverrides((prev) => ({ ...prev, [field]: value }));
    },
    []
  );

  const updatePlan = useCallback(
    (index: number, patch: Partial<MembershipPlan>) => {
      setOverrides((prev) => ({
        ...prev,
        plans: prev.plans.map((plan, i) => (i === index ? { ...plan, ...patch } : plan)),
      }));
    },
    []
  );

  const updateTestimonial = useCallback(
    (index: number, patch: Partial<TestimonialPlaceholder>) => {
      setOverrides((prev) => ({
        ...prev,
        testimonials: prev.testimonials.map((slot, i) =>
          i === index ? { ...slot, ...patch } : slot
        ),
      }));
    },
    []
  );

  const resetAll = useCallback(() => {
    const fresh = getDefaultOverrides();
    setOverrides(fresh);
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore
    }
  }, []);

  const hasCustomEdits = (() => {
    try {
      return JSON.stringify(overrides) !== JSON.stringify(getDefaultOverrides());
    } catch {
      return false;
    }
  })();

  return {
    overrides,
    updateField,
    updatePlan,
    updateTestimonial,
    resetAll,
    hasCustomEdits,
  };
}
