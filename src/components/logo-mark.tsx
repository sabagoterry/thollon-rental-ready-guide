import { Link, useNavigate } from '@tanstack/react-router';
import logo from '@/assets/les-cyclamens-owner-logo.jpg';

const SIZES = {
  sm: 'size-8',
  md: 'size-11',
  lg: 'size-20 ring-4 md:size-24',
} as const;

/**
 * The apartment logo. It is always the link back to the home screen: clicking
 * it from any page opens the home screen, and clicking it while already on the
 * home screen takes the visitor back to the top of it.
 */
export function LogoMark({ size = 'lg' }: { size?: keyof typeof SIZES }) {
  const navigate = useNavigate();

  return <Link to="/" aria-label="Les Cyclamens home" title="Home" onClick={(event) => {
    // Keep the browser's own behaviour for new tabs, background tabs and copies
    // of the link; only a plain click is handled here.
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
    event.preventDefault();
    void navigate({ to: '/' }).then(() => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }} className={`grid shrink-0 place-items-center overflow-hidden rounded-full border-2 border-accent bg-card shadow-lg ring-primary/10 transition hover:ring-accent/30 focus-visible:outline-none focus-visible:ring-ring ${SIZES[size]}`}>
    <img src={logo} alt="Les Cyclamens flower and mountains logo" width={96} height={96} className="size-full rounded-full object-contain" />
  </Link>;
}
