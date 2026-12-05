import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import { LogoMark } from "@/components/logo-mark";
import { SiteFooter } from "@/components/site-footer";
import { LanguageToggle } from "@/components/language-toggle";
import { MobileMenu } from "@/components/mobile-menu";
import { useLang } from "@/lib/i18n";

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

//activities images
import aquaParcImg from "@/assets/photos/Aqua Parc.png";
import bowlingImg from "@/assets/photos/Bowling.png";
import bunazImg from "@/assets/photos/Bunaz.png";
import EvianLidoImg from "@/assets/photos/EvianLido.png";

//skiing clode by images
import avoriazImg from "@/assets/photos/Avoriaz.jpg";
import grandMassifImg from "@/assets/photos/GrandMassif.png";
import chatelImg from "@/assets/photos/Chatel.png";
import lesGetsImg from "@/assets/photos/LesGets.png";
import bernexImg from "@/assets/photos/Bernex.png";
import morzineImg from "@/assets/photos/Morzine.png";
import PortesDuSoleilImg from "@/assets/photos/PortesDuSoleil.png";

//visit Images
import evianImg from "@/assets/photos/Evian.png";
import genevaImg from "@/assets/photos/Geneva.png";
import montreuxImg from "@/assets/photos/Montreux.jpg";
import yvoireImg from "@/assets/photos/Yvoire.png";
import veveyImg from "@/assets/photos/vevey.png";

const skiGridSpans = [
  "md:col-span-6", // 1. Full width across
  "md:col-span-3", // 2. 50% split (left)
  "md:col-span-3", // 3. 50% split (right)
  "md:col-span-6", // 4. Full width across
  "md:col-span-3", // 5. 50% split (left)
  "md:col-span-3", // 6. 50% split (right)
];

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
          {tr("Activities, days out & skiing close by", "Activités, excursions et ski à proximité")}
        </h1>
      </section>

      <section className="mx-auto w-full max-w-[1440px] space-y-12 px-6 pb-16">
        {/* 1. NEW FULL-WIDTH WHIZZY BENTO ROW */}
        <div className="mt-8 w-full max-w-[1200px] mx-auto">
          <h2 className="mb-6 border-b-2 border-[rgba(120,153,158,0.08)] pb-3 text-[14px] font-bold uppercase tracking-[0.18em] text-[#4a6b77]">
            {tr("Other Activities", "Autres Activites")}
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
                  {/* Dynamically uses your 'icon' string value as the image source URL */}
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
        <TownBento title={tr("Skiing close by", "Ski à proximité")} names={skiingTowns} spans={skiGridSpans} />
      </section>

      <SiteFooter />
    </main>
  );
}
