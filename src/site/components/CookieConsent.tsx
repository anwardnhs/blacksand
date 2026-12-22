import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { X } from 'lucide-react';
import './cookie-consent.css';

const cookieName = 'blacksand_cookie_preferences_v1';
const cookieLifetime = 180 * 24 * 60 * 60;
function hasPreference() {
  try {
    return document.cookie.split(';').some(cookie => {
      const entry = cookie.trim();
      return entry === cookieName + '=essential' || entry === cookieName + '=all';
    });
  } catch { return false; }
}

export function CookieConsent({ settingsOpen, onOpenSettings, onCloseSettings }: {
  settingsOpen: boolean;
  onOpenSettings: () => void;
  onCloseSettings: () => void;
}) {
  const [acknowledged, setAcknowledged] = useState(() => typeof document !== 'undefined' && hasPreference());
  const [status, setStatus] = useState('');
  const banner = useRef<HTMLElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    if (settingsOpen && dialog.current && !dialog.current.open) dialog.current.showModal();
  }, [settingsOpen]);
  function acknowledge() {
    try {
      const secure = window.location.protocol === 'https:' ? '; Secure' : '';
      document.cookie = cookieName + '=essential; Max-Age=' + cookieLifetime + '; Path=/; SameSite=Lax' + secure;
    } catch { /* The notice can still be dismissed for this visit. */ }
    const returnToPage = banner.current?.contains(document.activeElement);
    dialog.current?.close();
    setAcknowledged(true);
    setStatus(hasPreference() ? 'Cookie notice acknowledged.' : 'Cookie notice dismissed for this visit.');
    if (returnToPage) document.getElementById('main-content')?.focus({ preventScroll: true });
  }
  return <>
    {!acknowledged && <section ref={banner} className="cookie-banner" aria-labelledby="cookie-banner-title">
      <h2 id="cookie-banner-title">Cookie notice</h2>
      <p>We use an essential cookie to remember that you’ve seen this notice. <Link to="/privacy#cookies">Privacy notice</Link></p>
      <div className="cookie-actions">
        <button type="button" className="cookie-button" onClick={acknowledge}>Got it</button>
        <button type="button" className="cookie-settings-link" aria-haspopup="dialog" aria-controls="cookie-settings" onClick={onOpenSettings}>Cookie settings</button>
      </div>
    </section>}
    <dialog ref={dialog} id="cookie-settings" className="cookie-dialog" aria-labelledby="cookie-settings-title" onClose={onCloseSettings}>
      <div className="cookie-dialog-inner">
        <div className="cookie-dialog-header">
          <h2 id="cookie-settings-title">Cookie settings</h2>
          <button type="button" className="icon-button" aria-label="Close cookie settings" onClick={() => dialog.current?.close()}><X aria-hidden="true" size={22} /></button>
        </div>
        <div className="cookie-option">
          <h3>Essential storage</h3><span className="cookie-option-status">Always on</span>
          <p>Remembers this notice and whether you’ve seen the welcome animation this session.</p>
        </div>
        <div className="cookie-actions"><button type="button" className="cookie-button cookie-button-save" onClick={acknowledge}>Done</button></div>
      </div>
    </dialog>
    <span className="sr-only" role="status">{status}</span>
  </>;
}
