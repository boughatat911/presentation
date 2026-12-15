// Everything you are likely to change before presenting lives here.
export const PRODUCT = {
  name: 'SellerFlow',
  project: 'ft_transcendence',
  tagline: 'Every dirham accounted for.',
  promise: 'Run your whole shop from one dashboard.',
};

// Set VITE_DEMO_URL (see README) when the app is deployed somewhere else.
export const DEMO_URL: string = import.meta.env.VITE_DEMO_URL || 'https://localhost:8443';

export const asset = (p: string) => `./${p}`;
