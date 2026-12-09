import { siteContact } from "../lib/contact";

export default function InstagramLink() {
  return (
    <a
      className="instagram-link"
      href={siteContact.instagramUrl}
      aria-label={`Instagram: ${siteContact.instagramHandle}`}
      target="_blank"
      rel="noopener noreferrer"
    >
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4.2" />
        <circle cx="17.6" cy="6.6" r="1" fill="currentColor" stroke="none" />
      </svg>
      {siteContact.instagramHandle}
    </a>
  );
}
