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
      className={`size-12 rounded-full border border-border bg-card/95 shadow-md transition-transform hover:scale-105 hover:bg-card ${className}`}
    >
      <Link to="/gallery" aria-label={label} title={label}>
        <img src={galleryIcon} alt="" className="size-10 rounded-full object-contain" />
      </Link>
    </Button>
  );
}
