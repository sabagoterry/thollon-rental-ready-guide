import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, Car, Bus, Footprints, type LucideIcon } from "lucide-react"; // Added missing icons and type
import { LogoMark } from "@/components/logo-mark";
import { SiteFooter } from "@/components/site-footer";
import { LanguageToggle } from "@/components/language-toggle";
import { MobileMenu } from "@/components/mobile-menu";
import { useLang } from "@/lib/i18n";
import { dayTrips } from "@/lib/local-links";

// --- 1. All Image Imports Consolidated at the Top ---
import GolfImg from "@/assets/photos/EvianGolf.png";
import genericBunazImg from "@/assets/photos/generic Bunaz.png";
import bunazImg from "@/assets/photos/Bunaz.png";
import EvianLidoImg from "@/assets/photos/EvianLido.png";
import genericCinemaImg from "@/assets/photos/generic Cinema.png";
import cinemaImg from "@/assets/photos/Cinema.png";
import genericBowlingImg from "@/assets/photos/generic bowling.png";
import genericWaterparkImg from "@/assets/photos/generic waterpark.png";
import aquaParcPicImg from "@/assets/photos/AquaParcPic.jpg";
import aquaParcLandImg from "@/assets/photos/AquaParcLand.png";

// Ski
import avoriazImg from "@/assets/photos/Avoriaz.jpg";
import grandMassifImg from "@/assets/photos/GrandMassif.png";
import chatelImg from "@/assets/photos/Chatel.png";
import lesGetsImg from "@/assets/photos/LesGets.png";
import bernexImg from "@/assets/photos/Bernex.png";
import morzineImg from "@/assets/photos/Morzine.png";
import PortesDuSoleilImg from "@/assets/photos/PortesDuSoleil.png";

// Places
import evianImg from "@/assets/photos/Evian.png";
import genevaImg from "@/assets/photos/Geneva.png";
import montreuxImg from "@/assets/photos/Montreux.jpg";
import yvoireImg from "@/assets/photos/Yvoire.png";
import veveyImg from "@/assets/photos/vevey.png";

// --- 2. Route Definition ---
export const Route = createFileRoute("/explore")({
  head: () => ({
    meta: [
      { title: "Explore Close By — Activities, Days Out & Skiing | Les Cyclamens" },
      {
        name: "description",
        content:
          "Activities, days out around Lake Geneva, and nearby ski resorts within easy reach of Thollon-les-Mémises.",
      },
    ],
  }),
  component: ExplorePage,
});

// --- 3. Data Structures ---

const OtherActivitiesIcons: Array<{
  icon: string | LucideIcon;
  en: string;
  fr: string;
  modes: Array<{ icon: LucideIcon; minutes: number }>;
}> = [
  { icon: genericBowlingImg, en: "10 pin bowling", fr: "Bowling à 10 quilles", modes: [{ icon: Car, minutes: 20 }] },
  { icon: cinemaImg, en: "Thollon Cinema", fr: "Thollon Cinéma", modes: [{ icon: Footprints, minutes: 5 }] },
  { icon: GolfImg, en: "Évian Resort Golf Club", fr: "Évian Resort Golf Club", modes: [{ icon: Car, minutes: 15 }] },
  { icon: bunazImg, en: "La Plage de la Beunaz", fr: "La Plage de la Beunaz", modes: [{ icon: Car, minutes: 15 }] },
  { icon: EvianLidoImg, en: "Evian Pool", fr: "Piscine d’Évian", modes: [{ icon: Car, minutes: 15 }] },
  { icon: aquaParcLandImg, en: "Waterpark", fr: "Parc Aquatique", modes: [{ icon: Car, minutes: 15 }] },
];

const AboutImages: Array<{
  image: string;
  en: string;
  fr: string;
  modes?: Array<{ icon: LucideIcon; minutes: number }>;
}> = [
  { image: evianImg, en: "Évian-les-Bains", fr: "Évian-les-Bains", modes: [{ icon: Car, minutes: 15 }] },
  { image: veveyImg, en: "Vevey", fr: "Vevey", modes: [{ icon: Car, minutes: 50 }] },
  { image: genevaImg, en: "Geneva", fr: "Genève", modes: [{ icon: Car, minutes: 70 }] },
  { image: montreuxImg, en: "Montreux", fr: "Montreux", modes: [{ icon: Car, minutes: 45 }] },
  { image: yvoireImg, en: "Yvoire", fr: "Yvoire", modes: [{ icon: Car, minutes: 38 }] },
  { image: bernexImg, en: "Bernex", fr: "Bernex", modes: [{ icon: Car, minutes: 10 }] },
  {
    image: morzineImg,
    en: "Morzine",
    fr: "Morzine",
    modes: [
      { icon: Car, minutes: 55 },
      { icon: Bus, minutes: 135 },
    ],
  },
  { image: aquaParcLandImg, en: "Aqua Parc", fr: "Aqua Parc", modes: [{ icon: Car, minutes: 45 }] },
  { image: bunazImg, en: "Lake Bunaz", fr: "Lac de la Beunaz", modes: [{ icon: Car, minutes: 10 }] },
  { image: cinemaImg, en: "Thollon Cinema", fr: "Thollon Cinéma", modes: [{ icon: Footprints, minutes: 5 }] },
  { image: genericBowlingImg, en: "10 Pin Bowling", fr: "Bowling", modes: [{ icon: Car, minutes: 20 }] },
];

const skiGridSpans = [
  "md:col-span-6",
  "md:col-span-3",
  "md:col-span-3",
  "md:col-span-6",
  "md:col-span-3",
  "md:col-span-3",
];

const dayOutTowns = ["Évian-les-Bains", "Vevey", "Geneva", "Montreux", "Yvoire"];
const skiingTowns = ["Châtel", "Les Gets", "Morzine", "Avoriaz", "Bernex", "Grand Massif"];

const townTimes: Record<string, { car?: string; bus?: string }> = {
  "Évian-les-Bains": { car: "15 min" },
  Montreux: { car: "45 min" },
  Geneva: { car: "1h 10" },
  Vevey: { car: "50 min" },
  Yvoire: { car: "38 min" },
  Châtel: { car: "45 min" },
  "Les Gets": { car: "50 min" },
  Morzine: { car: "45 min" },
  Avoriaz: { car: "50 min" },
  Bernex: { car: "10 min" },
  "Grand Massif": { car: "1h 10 min" },
};

const townImages: Record<string, string> = {
  "Évian-les-Bains": evianImg,
  Montreux: montreuxImg,
  Geneva: genevaImg,
  Vevey: veveyImg,
  Yvoire: yvoireImg,
  Châtel: chatelImg,
  "Les Gets": lesGetsImg,
  Morzine: morzineImg,
  Avoriaz: avoriazImg,
  Bernex: bernexImg,
  "Grand Massif": grandMassifImg,
};

const townCarOverride: Record<string, string> = {
  "Évian-les-Bains": "15 min",
  Vevey: "50 min",
  Geneva: "1h 10",
  Montreux: "45 min",
  Yvoire: "38 min",
};

// --- 4. Sub-Components ---
function TownBento({ title, names, spans }: { title: string; names: string[]; spans?: string[] }) {
  const defaultSpans = ["md:col-span-4", "md:col-span-2", "md:col-span-2", "md:col-span-4", "md:col-span-6"];
  const gridSpans = spans ?? defaultSpans;
  const towns = names.map((name) => dayTrips.find((t) => t.name === name) ?? { name });

  return (
    <div className="mt-8 w-full max-w-[1200px] mx-auto">
      <h2 className="mb-6 border-b-2 border-[rgba(120,153,158,0.08)] pb-3 text-[14px] font-bold uppercase tracking-[0.18em] text-[#4a6b77]">
        {title}
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-6 gap-4">
        {towns.map((town, index) => {
          const base = "carMinutes" in town ? { car: `${town.carMinutes} min` } : (townTimes[town.name] ?? {});
          const times = { ...base, car: townCarOverride[town.name] ?? base.car };
          const modes = [
            ...(times.car ? [{ icon: Car, time: times.car }] : []),
            ...(times.bus ? [{ icon: Bus, time: times.bus }] : []),
          ];
          const img = townImages[town.name];

          return (
            <div
              key={town.name}
              className={`group relative h-56 overflow-hidden rounded-2xl bg-slate-900 col-span-1 ${
                gridSpans[index] ?? "md:col-span-2"
              } transition-all duration-500 ease-out hover:shadow-xl hover:-translate-y-1`}
            >
              {img && (
                <img
                  src={img}
                  alt={town.name}
                  loading="lazy"
                  decoding="async"
                  className="absolute inset-0 h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105"
                />
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent"></div>
              <div className="absolute bottom-0 left-0 p-6 w-full flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3 z-10">
                <h3 className="text-xl font-black tracking-wide text-white uppercase drop-shadow-sm">{town.name}</h3>
                <div className="flex flex-wrap gap-1.5 self-start sm:self-end">
                  {modes.map(({ icon: Mode, time }, mIdx) => (
                    <span
                      key={mIdx}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/10 backdrop-blur-md text-xs font-semibold text-white border border-white/10"
                    >
                      <Mode aria-hidden="true" className="size-4 text-white" strokeWidth={2.5} />
                      <span>{time}</span>
                    </span>
                  ))}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// --- 5. Main Page Component ---
function ExplorePage() {
  const { tr } = useLang();

  return (
    <main>
      <header className="sticky top-0 z-40 border-b border-primary/10 bg-card/90 backdrop-blur">
        <div className="bar-flow h-1.5" />
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-6 py-3">
          <LogoMark />
          <nav aria-label={tr("Main", "Navigation principale")} className="flex items-center gap-6 text-sm">
            <Link to="/" className="hidden text-muted-foreground transition hover:text-primary md:inline">
              {tr("The apartment", "L’appartement")}
            </Link>
            <Link to="/location" className="hidden text-muted-foreground transition hover:text-primary md:inline">
              {tr("Location & views", "Situation et vues")}
            </Link>
            <Link to="/getting-here" className="hidden text-muted-foreground transition hover:text-primary md:inline">
              {tr("Getting here", "Venir")}
            </Link>
            <LanguageToggle />
            <MobileMenu />
          </nav>
        </div>
      </header>

      <section className="mx-auto max-w-6xl px-6 pb-8 pt-12">
        <Link
          to="/"
          className="mb-6 inline-flex items-center gap-2 text-sm text-muted-foreground transition hover:text-primary"
        >
          <ArrowLeft className="size-4" />
          {tr("Back to the apartment", "Retour à l’appartement")}
        </Link>
        <p className="eyebrow">{tr("Explore Close By", "Explorer les alentours")}</p>
        <h1 className="mt-2 text-4xl font-bold md:text-5xl">
          {tr("Skiing close by, Activities & days out", "Ski à proximité, activités et sorties")}
        </h1>
      </section>

      <section className="mx-auto w-full max-w-[1440px] space-y-12 px-6 pb-16">
        <TownBento title={tr("Skiing close by", "Ski à proximité")} names={skiingTowns} spans={skiGridSpans} />

        <div className="mt-8 w-full max-w-[1200px] mx-auto">
          <h2 className="mb-6 border-b-2 border-[rgba(120,153,158,0.08)] pb-3 text-[14px] font-bold uppercase tracking-[0.18em] text-[#4a6b77]">
            {tr("Other Activities", "Autres Activités")}
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-6 gap-4">
            {OtherActivitiesIcons.map(({ en, fr, modes, icon: Icon }, index) => {
              const gridSpans = [
                "md:col-span-4 h-56",
                "md:col-span-2 h-56",
                "md:col-span-2 h-56",
                "md:col-span-4 h-56",
                "md:col-span-3 h-56",
                "md:col-span-3 h-56",
              ];

              const layoutClass = gridSpans[index] || "md:col-span-2 h-56";

              return (
                <div
                  key={en}
                  className={`group relative overflow-hidden rounded-2xl bg-slate-900 col-span-1 sm:col-span-1 ${layoutClass} transition-all duration-500 ease-out hover:shadow-xl hover:-translate-y-1`}
                >
                  <img
                    src={typeof Icon === "string" ? Icon : "/images/placeholder-activity.jpg"}
                    alt={tr(en, fr)}
                    decoding="async"
                    className="absolute inset-0 h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent"></div>

                  <div className="absolute bottom-0 left-0 p-6 w-full flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3 z-10">
                    <div>
                      <h3 className="text-xl font-black tracking-wide text-white uppercase drop-shadow-sm">
                        {tr(en, fr)}
                      </h3>
                    </div>

                    <div className="flex flex-wrap gap-1.5 self-start sm:self-end">
                      {modes.map(({ icon: Mode, minutes }, mIdx) => (
                        <span
                          key={mIdx}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/10 backdrop-blur-md text-xs font-semibold text-white border border-white/10"
                        >
                          <Mode aria-hidden="true" className="size-4 text-white" strokeWidth={2.5} />
                          {minutes != null && <span>{minutes} min</span>}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <TownBento title={tr("Days out", "Excursions")} names={dayOutTowns} />
      </section>

      <SiteFooter />
    </main>
  );
}
