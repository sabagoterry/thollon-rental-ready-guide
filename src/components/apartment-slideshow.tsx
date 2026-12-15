import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLang } from "@/lib/i18n";
import living from "@/assets/photos/living.jpg";
import lounge from "@/assets/photos/lounge.jpg";
import sofabed from "@/assets/photos/sofabed.jpg";
import kitchen from "@/assets/photos/kitchen.jpg";
import master from "@/assets/photos/master.jpg";
import bunkroom from "@/assets/photos/BunkRoom.jpg";
import shower from "@/assets/photos/shower-without-air-freshener.jpg";
import bath from "@/assets/photos/bath-sharp.jpg";
import balconyBack from "@/assets/photos/BalconyBack.png";
import bathSinkBR from "@/assets/photos/BathSinkBR.png";
import bathSinkToiletBR from "@/assets/photos/BathSinkTolietBR.png";
import blackTableCorner from "@/assets/photos/BlackTableCorner.png";
import bothBunksWindow from "@/assets/photos/BothBunksWindow.png";
import bunkRoomThruWindow from "@/assets/photos/BuckRoomThruWindow.png";
import bureau from "@/assets/photos/Bureau.png";
import dblBedThruWindow from "@/assets/photos/DblBedAndThruTheWindow.png";
import dblBedAsItIs from "@/assets/photos/DblBedAsItIs.png";
import frontDoor from "@/assets/photos/FrontDoor.png";
import justTheBunks from "@/assets/photos/JustTheBunks.png";
import justTheSettee from "@/assets/photos/JustTheSettee.png";
import justTheShowerES from "@/assets/photos/JustTheShowerES.png";
import livingRoomCorner from "@/assets/photos/LivingRoomCornerAngle.png";
import longBalcony from "@/assets/photos/LongBalcony.png";
import loungeSpread from "@/assets/photos/LoungeSpread.png";
import mirrorSinkShowerES from "@/assets/photos/MirrorSinkShowerES.png";
import moodyBunksMirror from "@/assets/photos/MoodyBunksMirror.png";
import moodyBunksStepLadder from "@/assets/photos/MoodyBunksStepLadder.png";
import moreDblBedWindow from "@/assets/photos/MoreDblBedAndThruTheWindow.png";
import sceneOfTheBlock from "@/assets/photos/SceneOfTheBlock.png";
import showerHeadES from "@/assets/photos/ShowerHeadES.png";
import kitchenSink from "@/assets/photos/Sink.png";
import sinkMirrorWallES from "@/assets/photos/SinkMirrorWallES.png";
import tableChairsBalcony from "@/assets/photos/TableChairsBalcony.png";
import tableChairsClouds from "@/assets/photos/TableChairsClouds.png";
import tableChairsTelly from "@/assets/photos/TableChairsTellyWindow.png";
import tableTellyBureau from "@/assets/photos/TableTellyBureauMirror.png";
import theFrontDoor from "@/assets/photos/TheFrontDoor.png";
import theWholeBlock from "@/assets/photos/TheWholeBlock.png";
import utensilsRack from "@/assets/photos/UtensilsRack.png";

];

const slides = [
  // Exterior & Entrance
  { src: theWholeBlock, en: "Les Cyclamens chalet building", fr: "Le bâtiment des Cyclamens" },
  { src: sceneOfTheBlock, en: "Residence and grounds", fr: "La résidence et ses abords" },
  { src: theFrontDoor, en: "Front entrance", fr: "Entrée principale" },

  // Living & Dining
  { src: livingRoomCorner, en: "Living and dining area", fr: "Séjour et coin repas" },
  { src: loungeSpread, en: "Lounge with picture window", fr: "Salon avec grande baie vitrée" },
  { src: justTheSettee, en: "Comfortable sofa seating", fr: "Canapé confortable" },
  { src: tableChairsTelly, en: "Dining table and TV corner", fr: "Table à manger et coin télévision" },
  { src: tableTellyBureau, en: "Dining area and bureau", fr: "Espace repas et secrétaire" },
  { src: blackTableCorner, en: "Dining corner detail", fr: "Détail du coin repas" },
  { src: bureau, en: "Writing bureau and mirror", fr: "Secrétaire et miroir" },

  // Kitchen
  { src: utensilsRack, en: "Kitchen cookware and equipment", fr: "Batterie de cuisine et équipements" },
  { src: kitchenSink, en: "Kitchen sink and worktop", fr: "Évier et plan de travail" },

  // Double Bedroom
  { src: dblBedAsItIs, en: "Master double bedroom", fr: "Chambre double principale" },
  { src: dblBedThruWindow, en: "Double bed with mountain light", fr: "Lit double baigné de lumière" },
  { src: moreDblBedWindow, en: "Bedroom aspect", fr: "Vue d'ensemble de la chambre" },

  // Bunk Room
  { src: justTheBunks, en: "Bunk beds", fr: "Lits superposés" },
  { src: bothBunksWindow, en: "Bunk bedroom with window", fr: "Chambre avec lits superposés et fenêtre" },
  { src: bunkRoomThruWindow, en: "Bunk room view", fr: "Perspective chambre lits superposés" },
  { src: moodyBunksStepLadder, en: "Bunk bed access ladder", fr: "Échelle d'accès aux lits superposés" },
  { src: moodyBunksMirror, en: "Bunk room dresser & mirror", fr: "Miroir et rangements" },

  // Bathroom & Ensuite
  { src: bathSinkBR, en: "Family bathroom vanity", fr: "Vasque de la salle de bains" },
  { src: bathSinkToiletBR, en: "Family bathroom", fr: "Salle de bains familiale" },
  { src: justTheShowerES, en: "Ensuite shower", fr: "Douche de la salle d’eau privative" },
  { src: showerHeadES, en: "Shower detail", fr: "Détail de la douche" },
  { src: sinkMirrorWallES, en: "Ensuite basin and mirror", fr: "Vasque et miroir attenants" },
  { src: mirrorSinkShowerES, en: "Ensuite shower room overview", fr: "Vue d'ensemble de la salle d’eau" },

  // Balconies & Mountain Views
  { src: longBalcony, en: "South-facing front balcony", fr: "Balcon avant exposé sud" },
  { src: tableChairsBalcony, en: "Balcony dining with mountain views", fr: "Repas sur le balcon face aux montagnes" },
  { src: tableChairsClouds, en: "Alpine cloudscape from the balcony", fr: "Vue sur les sommets depuis le balcon" },
  { src: balconyBack, en: "North-facing rear balcony", fr: "Balcon arrière exposé nord" },
];

export function ApartmentSlideshow() {
  const { tr } = useLang();
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const timer = window.setTimeout(() => setIndex((current) => (current + 1) % slides.length), 4000);
    return () => window.clearTimeout(timer);
  }, [index, paused]);

  function move(direction: number) {
    setIndex((current) => (current + direction + slides.length) % slides.length);
  }

  return (
    <section
      aria-label={tr("Apartment photo slideshow", "Diaporama de l’appartement")}
      aria-roledescription={tr("carousel", "carrousel")}
      className="bg-foreground"
    >
      <div className="bar-flow h-1.5" />
      <div className="relative mx-auto max-w-6xl">
        <div className="relative aspect-[4/3] max-h-[640px] overflow-hidden md:aspect-[16/9]">
          {slides.map((slide, position) => (
            <img
              key={slide.src}
              src={slide.src}
              alt={tr(slide.en, slide.fr)}
              aria-hidden={position !== index}
              loading={position < 2 ? "eager" : "lazy"}
              className={`absolute inset-0 h-full w-full object-contain transition-opacity duration-700 motion-reduce:transition-none ${position === index ? "opacity-100" : "opacity-0"}`}
            />
          ))}
          <p
            aria-live={paused ? "polite" : "off"}
            className="slideshow-caption pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 px-16 text-center font-gallery text-2xl font-semibold leading-tight text-gallery-caption md:px-24 md:text-5xl"
          >
            {tr(slides[index]?.en ?? "", slides[index]?.fr ?? "")}
          </p>
          <Button
            variant="outline"
            size="icon"
            onClick={() => move(-1)}
            aria-label={tr("Previous photo", "Photo précédente")}
            title={tr("Previous photo", "Photo précédente")}
            className="absolute left-3 top-1/2 size-11 -translate-y-1/2 rounded-full bg-card/95 shadow-md md:left-6"
          >
            <ChevronLeft />
          </Button>
          <Button
            variant="outline"
            size="icon"
            onClick={() => move(1)}
            aria-label={tr("Next photo", "Photo suivante")}
            title={tr("Next photo", "Photo suivante")}
            className="absolute right-3 top-1/2 size-11 -translate-y-1/2 rounded-full bg-card/95 shadow-md md:right-6"
          >
            <ChevronRight />
          </Button>
          <div className="absolute right-3 top-3 flex items-center gap-3 md:right-6 md:top-6">
            <span className="slideshow-caption text-sm font-semibold tabular-nums text-sunshine">
              {index + 1} / {slides.length}
            </span>
            <Button
              variant="outline"
              size="icon"
              onClick={() => setPaused((current) => !current)}
              aria-label={
                paused
                  ? tr("Resume slideshow", "Reprendre le diaporama")
                  : tr("Pause slideshow", "Mettre le diaporama en pause")
              }
              title={
                paused
                  ? tr("Resume slideshow", "Reprendre le diaporama")
                  : tr("Pause slideshow", "Mettre le diaporama en pause")
              }
            >
              {paused ? <Play /> : <Pause />}
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
