import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { useLang } from "@/lib/i18n";
import galleryIcon from "@/assets/navigation-gallery.png";

export function GalleryLink({ className = "" }: { className?: string }) {
  const { tr } = useLang();
  const label = tr("Open Photo Gallery", "Ouvrir la galerie photos");

  return (
    <Button
      asChild
      variant="outline"
      size="icon"
      className={`size-8 rounded-full border border-border bg-card/95 p-1 shadow-sm transition-transform hover:scale-110 hover:bg-card ${className}`}
    >
      <Link to="/gallery" aria-label={label} title={label}>
        <img src={galleryIcon} alt="" className="size-full rounded-full object-contain" />
      </Link>
    </Button>
  );
}
