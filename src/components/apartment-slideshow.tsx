import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLang } from "@/lib/i18n";
import balconyBack from "@/assets/photos/BalconyBack.png";
import bathSinkBR from "@/assets/photos/BathSinkBR.png";
import bathSinkToiletBR from "@/assets/photos/BathSinkTolietBR.png";
import blackTableCorner from "@/assets/photos/BlackTableCorner.png";
import bothBunksWindow from "@/assets/photos/BothBunksWindow.png";
import bunkRoomThruWindow from "@/assets/photos/BuckRoomThruWindow.png";
import bureau from "@/assets/photos/Bureau.png";
import dblBedThruWindow from "@/assets/photos/DblBedAndThruTheWindow.png";
import dblBedAsItIs from "@/assets/photos/DblBedAsItIs.png";
import justTheBunks from "@/assets/photos/JustTheBunks.png";
import justTheSettee from "@/assets/photos/JustTheSettee.png";
import justTheShowerES from "@/assets/photos/JustTheShowerES.png";
import livingRoomCorner from "@/assets/photos/LivingRoomCornerAngle.png";
import longBalcony from "@/assets/photos/LongBalcony.png";
import loungeSpread from "@/assets/photos/LoungeSpread.png";
import mirrorSinkShowerES from "@/assets/photos/MirrorSinkShowerES.png";
import moodyBunksMirror from "@/assets/photos/MoodyBunksMirror.png";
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
  // Exterior & Entrance
  { src: theWholeBlock, en: "Welcome to Les Cyclamens", fr: "Bienvenue aux Cyclamens" },
  { src: sceneOfTheBlock, en: "Peaceful Alpine Surroundings", fr: "Cadre alpin paisible" },
  { src: theFrontDoor, en: "Private Mountain Retreat", fr: "Refuge de montagne privé" },
  { src: theFrontDoor, en: "Step Into Your Chalet Escape", fr: "Entrez dans votre chalet d'évasion" },

  // Living & Dining
  { src: livingRoomCorner, en: "Warm, Wood-Panelled Living Space", fr: "Espace de vie chaleureux boisé" },
  {
    src: loungeSpread,
    en: "Sun-Drenched Lounge with Mountain Views",
    fr: "Salon baigné de soleil avec vue sur les montagnes",
  },
  { src: justTheSettee, en: "Cosy Up After a Day Outdoors", fr: "Détente au chaud après le grand air" },
  { src: justTheSettee, en: "Inviting Seating to Unwind", fr: "Assises confortables pour se relaxer" },
  { src: tableChairsTelly, en: "Entertainment & Dining Hub", fr: "Espace repas et divertissement" },
  { src: tableChairsTelly, en: "Gather Round for Alpine Feasts", fr: "Table conviviale pour vos repas alpins" },
  { src: tableTellyBureau, en: "Après-Ski Drinks & Dining Corner", fr: "Coin apéritif et repas après-ski" },
  { src: blackTableCorner, en: "Al Fresco Balcony Dining", fr: "Repas en plein air sur le balcon" },
  { src: bureau, en: "Stocked & Ready for Hosting", fr: "Équipé et prêt à vous recevoir" },

  // Kitchen
  { src: utensilsRack, en: "Fully Equipped Modern Kitchen", fr: "Cuisine moderne entièrement équipée" },
  { src: kitchenSink, en: "Sleek & Practical Prep Space", fr: "Plan de travail fonctionnel et soigné" },

  // Double Bedroom
  { src: dblBedThruWindow, en: "Wake Up to Mountain Light", fr: "Réveil face à la lumière des montagnes" },
  { src: moreDblBedWindow, en: "Serene Primary Bedroom", fr: "Chambre principale paisible" },
  {
    src: moreDblBedWindow,
    en: "Direct Balcony Access & Forest Views",
    fr: "Accès direct au balcon et vue sur la forêt",
  },

  // Bunk Room
  { src: justTheBunks, en: "Cosy Alpine Bunk Room", fr: "Chambre cabine alpine chaleureuse" },
  { src: bothBunksWindow, en: "Bright, Wood-Clad Kids' Quarters", fr: "Chambre lumineuse habillée de bois" },
  { src: bunkRoomThruWindow, en: "Snug Sleeping Space for Guests", fr: "Espace nuit douillet pour les invités" },

  // Bathroom & Ensuite
  { src: bathSinkBR, en: "Fresh & Modern Family Bathroom", fr: "Salle de bains familiale moderne" },
  { src: bathSinkToiletBR, en: "Full Bath for Post-Slope Soaks", fr: "Baignoire idéale après le ski" },
  { src: bathSinkToiletBR, en: "Bright, Tiled Family Suite", fr: "Salle de bains carrelée et lumineuse" },
  { src: justTheShowerES, en: "Sleek Walk-In Ensuite Shower", fr: "Douche à l'italienne privative" },
  { src: showerHeadES, en: "Contemporary Chrome Fixtures", fr: "Robinetterie chromée contemporaine" },
  { src: sinkMirrorWallES, en: "Illuminated Ensuite Vanity", fr: "Meuble vasque éclairé" },
  { src: mirrorSinkShowerES, en: "Private Ensuite Shower Room", fr: "Salle d'eau privative" },

  // Balconies & Mountain Views
  { src: longBalcony, en: "Expansive South-Facing Sun Terrace", fr: "Vaste terrasse ensoleillée plein sud" },
  { src: tableChairsBalcony, en: "Dine Outdoors Against Mountain Views", fr: "Repas en extérieur face aux montagnes" },
  { src: tableChairsClouds, en: "Soak Up the Panoramic Alpine Vistas", fr: "Profitez des panoramas alpins" },
  { src: balconyBack, en: "Tranquil Forest-Facing Rear Balcony", fr: "Balcon arrière paisible face à la forêt" },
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
