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

const slides = [
  { src: living, en: "Living and dining room", fr: "Séjour et salle à manger" },
  { src: lounge, en: "Armchairs and dresser", fr: "Fauteuils et commode" },
  { src: sofabed, en: "Sofa bed made up", fr: "Canapé-lit déplié" },
  { src: kitchen, en: "Kitchen", fr: "Cuisine" },
  { src: master, en: "Double bedroom", fr: "Chambre double" },
  { src: bunkroom, en: "Bunk beds", fr: "Lits superposés" },
  { src: shower, en: "Shower room", fr: "Salle d’eau" },
  { src: bath, en: "Bathroom", fr: "Salle de bains" },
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
