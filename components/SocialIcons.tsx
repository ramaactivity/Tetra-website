import { INSTAGRAM_URL, TIKTOK_URL, THREADS_URL } from "@/lib/site";
import { WaButton } from "./Wa";

// Shared inline SVGs so the social links render consistently in the header,
// the Kilas Momen band, and the footer without an icon-font dependency.

export function IgIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden focusable="false">
      <rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="17.2" cy="6.8" r="1.1" fill="currentColor" />
    </svg>
  );
}

export function TiktokIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden focusable="false">
      <path
        d="M13.2 3h2.2c.2 1.7 1.2 3.1 2.9 3.6.6.2 1.2.3 1.8.3v2.3c-1.2 0-2.4-.3-3.4-.9v5.9c0 3-2.4 5.5-5.4 5.5S6 17.2 6 14.3s2.4-5.4 5.4-5.4c.3 0 .6 0 .8.1v2.4c-.3-.1-.5-.1-.8-.1-1.7 0-3.1 1.4-3.1 3.1s1.4 3.1 3.1 3.1 3.1-1.4 3.1-3.1V3z"
        fill="currentColor"
      />
    </svg>
  );
}

// Glyph "@" bergaya Threads, digambar dengan garis yang sama tebalnya dengan ikon lain.
export function ThreadsIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden focusable="false">
      <path
        d="M16.4 11.2c-.4-2.6-2-3.9-4.3-3.9-2.4 0-4 1.7-4 4.6 0 2.8 1.5 4.5 3.8 4.5 2 0 3.3-1.2 3.3-2.9 0-1.6-1.2-2.6-3.4-2.6-1.6 0-2.6.8-2.6 1.9M16.4 11.2c1.9.7 3 2.2 3 4 0 3-2.8 5.3-7.2 5.3-4.8 0-7.9-3.3-7.9-8.5S7.4 3.5 12.2 3.5c3.8 0 6.4 1.9 7.3 5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function WaIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden focusable="false">
      <path
        d="M12 3.6a8.4 8.4 0 0 0-7.2 12.7L3.6 20.4l4.2-1.1A8.4 8.4 0 1 0 12 3.6Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path
        d="M9.3 8.1c.2 0 .4 0 .5.4l.7 1.6c.1.2.1.4 0 .6l-.5.7c-.1.2-.1.3 0 .5.4.7.9 1.3 1.4 1.8.6.5 1.2.9 1.9 1.2.2.1.4.1.5-.1l.6-.8c.2-.2.3-.2.5-.1l1.6.8c.2.1.4.2.4.4 0 .4-.1 1-.5 1.4-.5.5-1.2.8-1.9.8-.9 0-2-.4-3.2-1.1-1.4-.9-2.6-2.1-3.3-3.5-.5-1-.7-1.9-.5-2.6.1-.6.5-1.1.8-1.3.2-.1.4-.2.6-.2h.4Z"
        fill="currentColor"
      />
    </svg>
  );
}

/** The three social links, used in the header and footer. */
/** `threads` hanya di footer: baris header sudah penuh di layar ±1230 px. */
export function SocialLinks({ className = "", threads = false }: { className?: string; threads?: boolean }) {
  return (
    <div className={`socials${className ? ` ${className}` : ""}`}>
      <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" aria-label="Instagram Tetra Photobooth">
        <IgIcon />
      </a>
      <a href={TIKTOK_URL} target="_blank" rel="noopener noreferrer" aria-label="TikTok Tetra Photobooth">
        <TiktokIcon />
      </a>
      {threads && (
        <a href={THREADS_URL} target="_blank" rel="noopener noreferrer" aria-label="Threads Tetra Photobooth">
          <ThreadsIcon />
        </a>
      )}
      <WaButton label="" asal="ikon-sosial" className="" ariaLabel="Chat Admin Tetra di WhatsApp">
        <WaIcon />
      </WaButton>
    </div>
  );
}
