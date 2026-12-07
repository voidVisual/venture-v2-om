import { SITE } from '@/data/site';

export function FloatingActions() {
  const whatsappUrl = `https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(
    'Hello Venture Civil Services, I would like to discuss my project.'
  )}`;

  return (
    <aside className="fab-bar" aria-label="Quick WhatsApp contact">
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="fab-btn wa"
        aria-label="Chat on WhatsApp"
      >
        <span className="fab-tooltip" aria-hidden="true">Chat with us on WhatsApp</span>
        <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M12.031 2c-5.516 0-9.969 4.453-9.969 9.969 0 1.766.469 3.484 1.344 5l-1.406 5.156 5.281-1.391c1.469.797 3.109 1.219 4.75 1.219 5.516 0 9.969-4.453 9.969-9.969S17.547 2 12.031 2zm0 18.234c-1.5 0-2.969-.406-4.266-1.172l-.313-.188-3.141.828.844-3.063-.203-.313c-.844-1.344-1.297-2.891-1.297-4.484 0-4.625 3.766-8.391 8.391-8.391 4.625 0 8.375 3.766 8.375 8.391s-3.75 8.391-8.391 8.391zm4.609-6.281c-.25-.125-1.484-.734-1.719-.813-.234-.094-.406-.125-.578.125s-.656.813-.813.984c-.141.172-.297.188-.547.063-.25-.125-1.063-.391-2.031-1.25-.75-.672-1.25-1.5-1.406-1.75-.141-.25-.016-.391.109-.516.109-.109.25-.297.375-.438.125-.141.172-.25.25-.422.078-.172.047-.313-.016-.438-.063-.125-.578-1.391-.781-1.906-.203-.5-.422-.438-.578-.438h-.5c-.172 0-.453.063-.688.313-.234.25-.906.891-.906 2.156s.938 2.5 1.063 2.672c.125.172 1.828 2.797 4.438 3.922.625.266 1.109.422 1.484.547.625.203 1.188.172 1.641.109.5-.078 1.484-.609 1.703-1.203.203-.594.203-1.094.141-1.203-.063-.109-.234-.172-.484-.297z" />
        </svg>
      </a>
    </aside>
  );
}
