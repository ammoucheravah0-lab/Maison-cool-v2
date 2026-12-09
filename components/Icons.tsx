import type { SVGProps } from 'react';
type P = SVGProps<SVGSVGElement>;
const S = (p: P) => ({ viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const, 'aria-hidden': true, ...p });

export const PhoneIcon = (p: P) => <svg {...S(p)}><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z" /></svg>;
export const MailIcon = (p: P) => <svg {...S(p)}><rect x="2" y="4" width="20" height="16" rx="2" /><path d="m22 7-10 6L2 7" /></svg>;
export const CheckIcon = (p: P) => <svg {...S(p)}><path d="M20 6 9 17l-5-5" /></svg>;
export const ArrowIcon = (p: P) => <svg {...S(p)}><path d="M5 12h14M12 5l7 7-7 7" /></svg>;
export const HomeIcon = (p: P) => <svg {...S(p)}><path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z" /></svg>;
export const BuildingIcon = (p: P) => <svg {...S(p)}><rect x="4" y="2" width="16" height="20" rx="2" /><path d="M9 22v-4h6v4M8 6h.01M12 6h.01M16 6h.01M8 10h.01M12 10h.01M16 10h.01M8 14h.01M12 14h.01M16 14h.01" /></svg>;
export const WindowIcon = (p: P) => <svg {...S(p)}><rect x="3" y="3" width="18" height="18" rx="2" /><path d="M12 3v18M3 12h18" /></svg>;
export const StoreIcon = (p: P) => <svg {...S(p)}><path d="M3 9l1.5-5h15L21 9M3 9v11h18V9M3 9c0 1.7 1.3 3 3 3s3-1.3 3-3c0 1.7 1.3 3 3 3s3-1.3 3-3c0 1.7 1.3 3 3 3s3-1.3 3-3M9 20v-5h6v5" /></svg>;
export const KeyIcon = (p: P) => <svg {...S(p)}><circle cx="7.5" cy="15.5" r="5.5" /><path d="m21 2-9.6 9.6M15.5 7.5l3 3L22 7l-3-3" /></svg>;
export const FacebookIcon = (p: P) => <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...p}><path d="M22 12a10 10 0 1 0-11.56 9.88v-6.99H7.9V12h2.54V9.8c0-2.5 1.49-3.89 3.77-3.89 1.09 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56V12h2.78l-.44 2.89h-2.34v6.99A10 10 0 0 0 22 12z" /></svg>;
export const InstagramIcon = (p: P) => <svg {...S(p)}><rect x="2" y="2" width="20" height="20" rx="5" /><circle cx="12" cy="12" r="4" /><path d="M17.5 6.5h.01" /></svg>;
export const TikTokIcon = (p: P) => <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...p}><path d="M16.6 2h-3.2v12.4a2.8 2.8 0 1 1-2.8-2.8c.3 0 .6.05.9.14V8.5a6 6 0 1 0 5.1 5.9V8.7a8 8 0 0 0 4.4 1.4V6.9a4.8 4.8 0 0 1-4.4-4.9z" /></svg>;

export const SERVICE_ICONS = { home: HomeIcon, building: BuildingIcon, window: WindowIcon, store: StoreIcon, key: KeyIcon } as const;
