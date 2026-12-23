import { FormEvent, useEffect, useState } from 'react';
import {
  Clock,
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  AlertCircle,
  CheckCircle2,
} from 'lucide-react';
import { BUSINESS_INFO, buildWhatsAppUrl } from '../data/clubData';
import { getClubStatus } from '../utils/clubHours';
import { Reveal } from './Reveal';

interface ContactProps {
  prefilledSubject?: string;
  phoneDisplayOverride?: string;
}

interface FormValues {
  name: string;
  phone: string;
  email: string;
  message: string;
}

interface FormErrors {
  name?: string;
  phone?: string;
  email?: string;
  message?: string;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function Contact({ prefilledSubject, phoneDisplayOverride }: ContactProps) {
  const activePhoneDisplay = phoneDisplayOverride || BUSINESS_INFO.phoneDisplay;
  const activePhoneHref = `tel:${activePhoneDisplay.replace(/[^\d+]/g, '')}`;
  const [values, setValues] = useState<FormValues>({
    name: '',
    phone: '',
    email: '',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [formState, setFormState] = useState<'idle' | 'error' | 'ready'>('idle');
  const [clubStatus, setClubStatus] = useState(() => getClubStatus());

  useEffect(() => {
    const interval = window.setInterval(() => {
      setClubStatus(getClubStatus());
    }, 60_000);
    return () => window.clearInterval(interval);
  }, []);

  useEffect(() => {
    if (prefilledSubject) {
      setValues((prev) => ({
        ...prev,
        message: `Hi Base Fit Club, I would like to enquire about ${prefilledSubject}.`,
      }));
      setFormState('idle');
    }
  }, [prefilledSubject]);

  const validate = (data: FormValues): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!data.name.trim() || data.name.trim().length < 2) {
      nextErrors.name = 'Please enter your full name.';
    }
    const cleanPhone = data.phone.replace(/[^\d+]/g, '');
    if (!cleanPhone || cleanPhone.replace(/\D/g, '').length < 10) {
      nextErrors.phone = 'Please enter a valid 10-digit phone number.';
    }
    if (!EMAIL_REGEX.test(data.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!data.message.trim() || data.message.trim().length < 10) {
      nextErrors.message = 'Please include a short message (at least 10 characters).';
    }
    return nextErrors;
  };

  const handleChange = (field: keyof FormValues, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (formState !== 'idle') {
      setFormState('idle');
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validate(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setFormState('error');
      return;
    }
    setErrors({});
    setFormState('ready');
  };

  const formattedMessage = [
    'Hello BASE FIT CLUB,',
    '',
    `Name: ${values.name.trim()}`,
    `Phone: ${values.phone.trim()}`,
    `Email: ${values.email.trim()}`,
    '',
    `Enquiry: ${values.message.trim()}`,
  ].join('\n');

  const whatsappDirectHref = buildWhatsAppUrl(
    'Hello BASE FIT CLUB, I would like to enquire about membership and training options in Thudiyalur.'
  );
  const whatsappPreparedHref = buildWhatsAppUrl(formattedMessage);
  const mailtoPreparedHref = `mailto:${BUSINESS_INFO.email}?subject=${encodeURIComponent(
    `Website Enquiry — ${values.name.trim()}`
  )}&body=${encodeURIComponent(formattedMessage)}`;

  return (
    <section
      id="contact"
      className="relative bg-[#090909] border-t border-[#292929] py-20 sm:py-28 lg:py-32"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <Reveal>
            <p className="text-[12px] font-bold uppercase tracking-[0.24em] text-[#C8FF00] mb-4">
              Visit Or Enquire
            </p>
            <h2 className="font-display-tight text-[clamp(2.8rem,5.8vw,5.25rem)] uppercase text-white text-balance">
              Let&apos;s Get You Started.
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <a
              href={whatsappDirectHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 bg-[#C8FF00] text-[#090909] text-[12px] font-extrabold uppercase tracking-[0.14em] hover:bg-[#d7ff40] transition-colors whitespace-nowrap shrink-0"
            >
              <MessageCircle className="w-4 h-4" strokeWidth={2.2} />
              Chat On WhatsApp
            </a>
          </Reveal>
        </div>

        {/* Contact Info Strip */}
        <Reveal>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-l border-[#292929] mb-12">
            {/* Address */}
            <div className="p-6 sm:p-7 border-r border-b border-[#292929] bg-[#141414]">
              <MapPin className="w-5 h-5 text-[#C8FF00] mb-4" strokeWidth={1.7} />
              <h3 className="text-[12px] font-bold uppercase tracking-[0.18em] text-[#A1A1A1] mb-2">
                Location
              </h3>
              <address className="not-italic text-[14px] leading-relaxed text-white">
                {BUSINESS_INFO.addressLines.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </address>
            </div>

            {/* Phone */}
            <div className="p-6 sm:p-7 border-r border-b border-[#292929] bg-[#141414]">
              <Phone className="w-5 h-5 text-[#C8FF00] mb-4" strokeWidth={1.7} />
              <h3 className="text-[12px] font-bold uppercase tracking-[0.18em] text-[#A1A1A1] mb-2">
                Phone
              </h3>
              <a
                href={activePhoneHref}
                className="text-[18px] font-bold text-white hover:text-[#C8FF00] transition-colors tabular-nums inline-block"
              >
                {activePhoneDisplay}
              </a>
              <p className="mt-2 text-[13px] text-[#A1A1A1]">
                Tap to call during club hours.
              </p>
            </div>

            {/* Email */}
            <div className="p-6 sm:p-7 border-r border-b border-[#292929] bg-[#141414]">
              <Mail className="w-5 h-5 text-[#C8FF00] mb-4" strokeWidth={1.7} />
              <h3 className="text-[12px] font-bold uppercase tracking-[0.18em] text-[#A1A1A1] mb-2">
                Email
              </h3>
              <a
                href={BUSINESS_INFO.emailHref}
                className="text-[15px] font-semibold text-white hover:text-[#C8FF00] transition-colors break-all"
              >
                {BUSINESS_INFO.email}
              </a>
              <p className="mt-2 text-[13px] text-[#A1A1A1]">
                General &amp; membership enquiries.
              </p>
            </div>

            {/* Opening Hours */}
            <div className="p-6 sm:p-7 border-r border-b border-[#292929] bg-[#141414]">
              <Clock className="w-5 h-5 text-[#C8FF00] mb-4" strokeWidth={1.7} />
              <div className="flex items-center justify-between gap-2 mb-2">
                <h3 className="text-[12px] font-bold uppercase tracking-[0.18em] text-[#A1A1A1]">
                  Opening Hours
                </h3>
                <span
                  className={`text-[11px] font-bold uppercase tracking-[0.12em] ${
                    clubStatus.isOpen ? 'text-[#C8FF00]' : 'text-white'
                  }`}
                >
                  {clubStatus.label}
                </span>
              </div>
              <div className="space-y-2.5">
                {BUSINESS_INFO.hours.map((row) => (
                  <div key={row.days}>
                    <p className="text-[13px] font-semibold text-white">{row.days}</p>
                    <p className="text-[13px] text-[#A1A1A1] tabular-nums">{row.time}</p>
                  </div>
                ))}
              </div>
              <p className="mt-3 text-[12px] text-[#D4D4D4] tabular-nums">
                {clubStatus.detail}
              </p>
            </div>
          </div>
        </Reveal>

        {/* Form + Google Maps Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Contact Form */}
          <Reveal className="lg:col-span-6 flex">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="w-full border border-[#292929] bg-[#141414] p-7 sm:p-10 flex flex-col justify-between"
            >
              <div>
                <h3 className="font-display-tight text-3xl sm:text-4xl uppercase text-white">
                  Send An Enquiry
                </h3>
                <p className="mt-2 text-[14px] text-[#A1A1A1]">
                  Fill in your details below to validate and prepare your enquiry for WhatsApp or email delivery.
                </p>

                <div className="mt-7 space-y-5">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-[11px] font-bold uppercase tracking-[0.18em] text-[#D4D4D4] mb-2"
                    >
                      Full Name *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={values.name}
                      onChange={(e) => handleChange('name', e.target.value)}
                      placeholder="Enter your name"
                      aria-invalid={Boolean(errors.name)}
                      className={`w-full px-4 py-3.5 bg-[#090909] border text-[14px] text-white placeholder:text-[#666666] transition-colors focus:border-[#C8FF00] focus:outline-none ${
                        errors.name ? 'border-red-400' : 'border-[#292929]'
                      }`}
                    />
                    {errors.name && (
                      <p className="mt-1.5 text-xs text-red-400 flex items-center gap-1.5">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{errors.name}</span>
                      </p>
                    )}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="contact-phone"
                        className="block text-[11px] font-bold uppercase tracking-[0.18em] text-[#D4D4D4] mb-2"
                      >
                        Phone Number *
                      </label>
                      <input
                        id="contact-phone"
                        type="tel"
                        value={values.phone}
                        onChange={(e) => handleChange('phone', e.target.value)}
                        placeholder="+91 9XXXXXXXXX"
                        aria-invalid={Boolean(errors.phone)}
                        className={`w-full px-4 py-3.5 bg-[#090909] border text-[14px] text-white placeholder:text-[#666666] transition-colors focus:border-[#C8FF00] focus:outline-none tabular-nums ${
                          errors.phone ? 'border-red-400' : 'border-[#292929]'
                        }`}
                      />
                      {errors.phone && (
                        <p className="mt-1.5 text-xs text-red-400 flex items-center gap-1.5">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                          <span>{errors.phone}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-[11px] font-bold uppercase tracking-[0.18em] text-[#D4D4D4] mb-2"
                      >
                        Email Address *
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        value={values.email}
                        onChange={(e) => handleChange('email', e.target.value)}
                        placeholder="you@example.com"
                        aria-invalid={Boolean(errors.email)}
                        className={`w-full px-4 py-3.5 bg-[#090909] border text-[14px] text-white placeholder:text-[#666666] transition-colors focus:border-[#C8FF00] focus:outline-none ${
                          errors.email ? 'border-red-400' : 'border-[#292929]'
                        }`}
                      />
                      {errors.email && (
                        <p className="mt-1.5 text-xs text-red-400 flex items-center gap-1.5">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                          <span>{errors.email}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-[11px] font-bold uppercase tracking-[0.18em] text-[#D4D4D4] mb-2"
                    >
                      Message *
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      value={values.message}
                      onChange={(e) => handleChange('message', e.target.value)}
                      placeholder="Tell us about your fitness goals, preferred timings, or questions..."
                      aria-invalid={Boolean(errors.message)}
                      className={`w-full px-4 py-3.5 bg-[#090909] border text-[14px] text-white placeholder:text-[#666666] transition-colors focus:border-[#C8FF00] focus:outline-none resize-y ${
                        errors.message ? 'border-red-400' : 'border-[#292929]'
                      }`}
                    />
                    {errors.message && (
                      <p className="mt-1.5 text-xs text-red-400 flex items-center gap-1.5">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{errors.message}</span>
                      </p>
                    )}
                  </div>
                </div>

                {/* Honest Submission Feedback States */}
                {formState === 'error' && (
                  <div
                    role="alert"
                    className="mt-5 p-4 border border-red-400/50 bg-red-950/20 text-[13px] text-red-300 flex items-start gap-2.5"
                  >
                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                    <span>Please fix the highlighted fields before preparing your enquiry.</span>
                  </div>
                )}

                {formState === 'ready' && (
                  <div
                    role="status"
                    className="mt-6 p-5 border border-[#C8FF00] bg-[#1B1B1B] space-y-3"
                  >
                    <div className="flex items-start gap-2.5 text-white">
                      <CheckCircle2 className="w-5 h-5 text-[#C8FF00] shrink-0 mt-0.5" />
                      <div>
                        <p className="text-[14px] font-bold">
                          Your enquiry is validated and ready to send.
                        </p>
                        <p className="mt-1 text-[13px] text-[#A1A1A1] leading-relaxed">
                          Direct web-form delivery is not connected to a backend mail server yet. Send this pre-filled message straight to Base Fit Club via WhatsApp or your email app:
                        </p>
                      </div>
                    </div>
                    <div className="flex flex-col sm:flex-row gap-3 pt-1">
                      <a
                        href={whatsappPreparedHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 bg-[#C8FF00] text-[#090909] text-[12px] font-extrabold uppercase tracking-[0.12em] hover:bg-[#d7ff40] transition-colors"
                      >
                        <MessageCircle className="w-4 h-4" />
                        Send via WhatsApp
                      </a>
                      <a
                        href={mailtoPreparedHref}
                        className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 border border-white/25 text-white text-[12px] font-bold uppercase tracking-[0.12em] hover:border-[#C8FF00] hover:text-[#C8FF00] transition-colors"
                      >
                        <Mail className="w-4 h-4" />
                        Send via Email
                      </a>
                    </div>
                  </div>
                )}
              </div>

              <button
                type="submit"
                className="mt-7 w-full py-4 bg-[#C8FF00] text-[#090909] text-[13px] font-extrabold uppercase tracking-[0.14em] hover:bg-[#d7ff40] transition-colors cursor-pointer"
              >
                Prepare Enquiry
              </button>
            </form>
          </Reveal>

          {/* Google Maps Embed */}
          <Reveal delay={0.1} className="lg:col-span-6 flex flex-col">
            <div className="flex-1 min-h-[380px] sm:min-h-[440px] border border-[#292929] bg-[#141414] flex flex-col overflow-hidden">
              <div className="flex-1 relative bg-[#090909]">
                <iframe
                  title="BASE FIT CLUB Location — Om Towers, Thudiyalur, Coimbatore"
                  src={BUSINESS_INFO.mapsEmbedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="w-full h-full min-h-[340px] border-0 grayscale contrast-125 brightness-90"
                  allowFullScreen
                />
              </div>
              <div className="p-5 sm:p-6 border-t border-[#292929] flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-[#141414]">
                <div>
                  <p className="text-[12px] font-bold uppercase tracking-[0.18em] text-[#C8FF00]">
                    Find Us In Thudiyalur
                  </p>
                  <p className="text-[13px] text-[#A1A1A1] mt-1">
                    Om Towers, Opposite Pazhamudir Nilayam · Near VG Hospital
                  </p>
                </div>
                <a
                  href={BUSINESS_INFO.mapsExternalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-[12px] font-bold uppercase tracking-[0.14em] text-white hover:text-[#C8FF00] transition-colors whitespace-nowrap shrink-0"
                >
                  Open In Maps
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
