import { SITE } from '@/lib/site';

const MESSAGE = 'Bonjour Maison Cool, je souhaite obtenir un devis rapide pour une prestation de nettoyage.';

export default function WhatsAppButton() {
  return (
    <a href={`${SITE.whatsapp}?text=${encodeURIComponent(MESSAGE)}`} target="_blank" rel="noopener noreferrer"
      aria-label="Demander un devis rapide sur WhatsApp"
      className="fixed bottom-6 right-6 z-50 rounded-full bg-[#25D366] p-4 text-white shadow-soft transition-transform hover:scale-105">
      <svg viewBox="0 0 32 32" className="h-7 w-7" fill="currentColor" aria-hidden="true">
        <path d="M16.04 3C9.4 3 4 8.4 4 15.03c0 2.12.56 4.18 1.6 6L4 28l7.17-1.88a12.03 12.03 0 0 0 4.87 1.03C22.68 27.15 28 21.7 28 15.07 28 8.4 22.68 3 16.04 3Zm0 21.9c-1.74 0-3.44-.47-4.93-1.35l-.35-.2-4.26 1.12 1.14-4.15-.23-.37a9.9 9.9 0 0 1-1.52-5.3c0-5.5 4.5-9.98 10.06-9.98 5.52 0 10.02 4.47 10.02 9.98 0 5.5-4.5 10.25-9.93 10.25Zm5.5-7.46c-.3-.15-1.78-.88-2.05-.98-.28-.1-.48-.15-.68.15-.2.3-.78.98-.95 1.18-.18.2-.35.22-.65.07-.3-.15-1.27-.47-2.42-1.5-.9-.8-1.5-1.78-1.67-2.08-.18-.3-.02-.46.13-.6.13-.14.3-.35.45-.52.15-.18.2-.3.3-.5.1-.2.05-.38-.03-.53-.07-.15-.68-1.64-.93-2.25-.24-.58-.5-.5-.68-.5h-.58c-.2 0-.53.08-.8.38-.28.3-1.05 1.02-1.05 2.5s1.08 2.9 1.23 3.1c.15.2 2.1 3.2 5.1 4.5.72.3 1.28.5 1.7.63.72.23 1.37.2 1.88.12.58-.08 1.78-.73 2.03-1.43.25-.7.25-1.3.18-1.43-.08-.12-.28-.2-.58-.35Z" />
      </svg>
    </a>
  );
}
