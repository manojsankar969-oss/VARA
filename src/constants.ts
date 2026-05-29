function env(key: string, fallback: string): string {
  return (import.meta.env[key] as string | undefined) || fallback;
}

export const CONTACT = {
  PHONE: '+919989988998',
  PHONE_DISPLAY: '+91 99899 88998',
  EMAIL: 'admissions@varagrand.com',
  WHATSAPP_NUMBER: env('VITE_WHATSAPP_NUMBER', '919989988998'),
};

export const SOCIAL_LINKS = {
  INSTAGRAM: 'https://www.instagram.com/varagrand/',
  FACEBOOK: 'https://www.facebook.com/varagrand',
  LINKEDIN: 'https://www.linkedin.com/company/varagrand',
} as const;

export const WHATSAPP_MESSAGES = {
  DEFAULT: "Hi Vara Grand! I'm interested in booking a visit. Please share more details.",
  BOOKING: "Hi Vara Grand! I want to confirm room availability and book a bed.",
  INQUIRY: "Hi Vara Grand Management! I would like to submit a premium booking inquiry:",
} as const;

export const MAP_CONFIG = {
  EMBED_URL: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3806.273763806274!2d78.44479381531644!3d17.441163188048256!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb91004c3af85b%3A0x3b25a69b4ef47b64!2sVARA%20GRAND%20ULTRA%20PREMIUM%20WOMEN\'S%20PG%2FHOSTEL!5e0!3m2!1sen!2sin!4v',
  DIRECTIONS_URL: 'https://maps.app.goo.gl/8p6AdnWMvbfQ1h1j8',
} as const;
