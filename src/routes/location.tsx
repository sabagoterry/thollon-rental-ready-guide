import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import { SectionHeading } from "@/components/section-heading";
import { LogoMark } from "@/components/logo-mark";
import { SiteFooter } from "@/components/site-footer";
import { Button } from "@/components/ui/button";
import { LanguageToggle } from "@/components/language-toggle";
import { MobileMenu } from "@/components/mobile-menu";
import { FindUs } from "@/components/find-us";
import { useLang } from "@/lib/i18n";
import exterior from "@/assets/photos/exterior.jpg";
import lake from "@/assets/photos/lake.jpg";
import ski from "@/assets/photos/ski.jpg";
import snowView from "@/assets/photos/snow-view.jpg";
import balconyWinter from "@/assets/photos/balcony-winter.jpg";
import balconyDusk from "@/assets/photos/balcony-dusk.jpg";
import lakeBeach from "@/assets/photos/lake-beach.jpg";
import sunsetMeadow from "@/assets/photos/sunset-meadow.jpg";
import sunsetLake from "@/assets/photos/sunset-lake.jpg";
import cliffsGolden from "@/assets/photos/cliffs-golden.jpg";
import villageChalets from "@/assets/photos/village-chalets.jpg";
import paragliders from "@/assets/photos/paragliders.jpg";
import twinPeaks from "@/assets/photos/twin-peaks.jpg";
import cliffsSummer from "@/assets/photos/cliffs-summer.jpg";
import forestPath from "@/assets/photos/forest-path.jpg";
import mountainForest from "@/assets/photos/mountain-forest.jpg";
import lakePanorama from "@/assets/photos/lake-panorama.jpg";
import balconyForest from "@/assets/photos/balcony-forest.jpg";
import balconyTrees from "@/assets/photos/balcony-trees.jpg";
import lakeWater from "@/assets/photos/lake-water.jpg";
import pisteChairlift from "@/assets/photos/piste-chairlift.jpg";
import widePiste from "@/assets/photos/wide-piste.jpg";
import balconySunset from "@/assets/photos/balcony-sunset.jpg";
import winterCliffs from "@/assets/photos/winter-cliffs.jpg";
import meadowCliffs from "@/assets/photos/meadow-cliffs.jpg";
import valleyRidge from "@/assets/photos/valley-ridge.jpg";
import Foggy from "@/assets/photos/ViewFromTheBalconyW1-FoggyMountainTreeLine.jpg";
import Paddle from "@/assets/photos/ViewFromTheLake1-PadelSteamerTrip.png";
import Frozen from "@/assets/photos/ViewFromTheMountainW1-FrozenHeights-BlueWater.png";
import Why from "@/assets/photos/Views from the mountainsW2-WhyYouCame.jpg";

export const Route = createFileRoute("/location")({
  head: () => ({
    meta: [
      { title: "Location — Thollon-les-Mémises, above Lake Geneva | Les Cyclamens" },
      {
        name: "description",
        content:
          "Where Les Cyclamens sits: the building, the views over Lake Geneva, the ski slopes of the Mémises and the summer mountains of Thollon-les-Mémises.",
      },
      { property: "og:title", content: "Les Cyclamens — Location & views" },
      {
        property: "og:description",
        content: "The building, the lake, the slopes and the views from Thollon-les-Mémises.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: LocationPage,
});

type LocalizedText = { en: string; fr: string };
type Shot = {
  src: string;
  alt: LocalizedText;
  caption: LocalizedText;
  season: "summer" | "winter";
};

const shots: Shot[] = [
  {
    src: Foggy,
    alt: { en: "Foggy Mountain Treeline", fr: "Limite forestière dans la brume" },
    caption: { en: "Foggy Mountain Treeline", fr: "Limite forestière dans la brume" },
    season: "winter",
  },
  {
    src: Paddle,
    alt: { en: "Paddle Steamer Trip", fr: "Excursion en bateau à aubes" },
    caption: { en: "Paddle Steamer Trip", fr: "Excursion en bateau à aubes" },
    season: "summer",
  },
  {
    src: Frozen,
    alt: { en: "Frozen Heights Blue Water", fr: "Eaux bleues des hauteurs glacées" },
    caption: { en: "Frozen Heights Blue Water", fr: "Eaux bleues des hauteurs glacées" },
    season: "winter",
  },
  {
    src: Why,
    alt: { en: "Why You Came", fr: "Pourquoi vous êtes venu" },
    caption: { en: "Why You Came", fr: "Pourquoi vous êtes venu" },
    season: "winter",
  },
  {
    src: exterior,
    alt: { en: "The Les Cyclamens building", fr: "La résidence Les Cyclamens" },
    caption: { en: "Les Cyclamens apartment building", fr: "La résidence Les Cyclamens" },
    season: "summer",
  },
  {
    src: lake,
    alt: { en: "Lake Geneva seen from Thollon", fr: "Le lac Léman vu depuis Thollon" },
    caption: { en: "Lake Geneva from the ridge", fr: "Le lac Léman depuis la crête" },
    season: "summer",
  },
  {
    src: ski,
    alt: { en: "The ski slopes at Thollon", fr: "Les pistes de ski de Thollon" },
    caption: { en: "Ski runs above Thollon", fr: "Les pistes au-dessus de Thollon" },
    season: "winter",
  },
  {
    src: snowView,
    alt: { en: "Snow outside the apartment", fr: "La neige devant l'appartement" },
    caption: { en: "Fresh winter snow outside the residence", fr: "Neige fraîche devant la résidence" },
    season: "winter",
  },
  {
    src: balconyWinter,
    alt: { en: "The balcony in the snow", fr: "Le balcon sous la neige" },
    caption: { en: "Winter morning from the balcony", fr: "Matin d'hiver depuis le balcon" },
    season: "winter",
  },
  {
    src: balconyDusk,
    alt: { en: "The view from the balcony at dusk", fr: "La vue depuis le balcon au crépuscule" },
    caption: { en: "Winter twilight over the peaks", fr: "Crépuscule d'hiver sur les sommets" },
    season: "winter",
  },
  {
    src: lakeBeach,
    alt: { en: "Sunbathers on the grass by Lake Geneva", fr: "Baigneurs sur les pelouses au bord du lac Léman" },
    caption: { en: "Lakeside lawns & swimming at Évian", fr: "Pelouses et baignade au bord du lac à Évian" },
    season: "summer",
  },
  {
    src: sunsetMeadow,
    alt: {
      en: "Sunset over Lake Geneva seen from a meadow",
      fr: "Coucher de soleil sur le lac Léman depuis un alpage",
    },
    caption: { en: "Golden hour over Lac Léman", fr: "Heure dorée sur le lac Léman" },
    season: "summer",
  },
  {
    src: sunsetLake,
    alt: { en: "Evening sun setting beyond Lake Geneva", fr: "Soleil couchant au-delà du lac Léman" },
    caption: { en: "Dusk settling across the Swiss shore", fr: "Crépuscule sur la rive suisse" },
    season: "summer",
  },
  {
    src: cliffsGolden,
    alt: { en: "Limestone cliffs lit gold at sunset", fr: "Falaises calcaires dorées au coucher du soleil" },
    caption: { en: "Alpenglow on the limestone cliffs", fr: "Lueurs du soir sur les falaises calcaires" },
    season: "summer",
  },
  {
    src: villageChalets,
    alt: { en: "Wooden chalets in the village beneath the cliffs", fr: "Chalets en bois au village sous les falaises" },
    caption: { en: "Traditional timber chalets in Thollon", fr: "Chalets traditionnels en bois à Thollon" },
    season: "summer",
  },
  {
    src: paragliders,
    alt: { en: "Paragliders above the mountain slopes", fr: "Parapentes au-dessus des pentes" },
    caption: { en: "Paragliding off Montagne des Mémises", fr: "Parapente depuis la montagne des Mémises" },
    season: "summer",
  },
  {
    src: twinPeaks,
    alt: { en: "Rocky peaks above forest and meadow", fr: "Sommets rocheux au-dessus de la forêt et des alpages" },
    caption: { en: "Chablais peaks above the pines", fr: "Les sommets du Chablais au-dessus des sapins" },
    season: "summer",
  },
  {
    src: cliffsSummer,
    alt: { en: "Summer cliffs and pine forest", fr: "Falaises d'été et forêt de pins" },
    caption: { en: "Limestone cliffs in summer", fr: "Les falaises calcaires en été" },
    season: "summer",
  },
  {
    src: forestPath,
    alt: { en: "Walkers on a path through the forest", fr: "Randonneurs sur un sentier en forêt" },
    caption: { en: "Forest paths straight from the village", fr: "Sentiers forestiers au départ du village" },
    season: "summer",
  },
  {
    src: mountainForest,
    alt: { en: "Evergreen forest below the mountain cliffs", fr: "Forêt de conifères sous les falaises" },
    caption: { en: "Forest trails beneath the crags", fr: "Sentiers boisés au pied des parois" },
    season: "summer",
  },
  {
    src: lakePanorama,
    alt: { en: "Lake Geneva seen from high on the mountain", fr: "Le lac Léman vu depuis les hauteurs" },
    caption: { en: "High-altitude panorama of Lac Léman", fr: "Panorama d'altitude sur le lac Léman" },
    season: "summer",
  },
  {
    src: balconyForest,
    alt: { en: "Trees and a paraglider seen from the balcony", fr: "Cimes des arbres et parapente vus du balcon" },
    caption: { en: "Summer treetops & paragliders from the balcony", fr: "Cimes d'été et parapentes depuis le balcon" },
    season: "summer",
  },
  {
    src: balconyTrees,
    alt: { en: "Evening view over the trees from the balcony", fr: "Vue du soir sur les arbres depuis le balcon" },
    caption: { en: "Evening skies over the forest", fr: "Ciel du soir au-dessus de la forêt" },
    season: "summer",
  },
  {
    src: lakeWater,
    alt: { en: "Boat on Lake Geneva", fr: "Bateau sur le lac Léman" },
    caption: { en: "Boating across Lake Geneva", fr: "Navigation sur le lac Léman" },
    season: "summer",
  },
  {
    src: pisteChairlift,
    alt: { en: "Skiers and chairlift above Lake Geneva", fr: "Skieurs et télésiège au-dessus du lac Léman" },
    caption: { en: "Chairlift views over Lake Geneva", fr: "Vue depuis le télésiège sur le lac Léman" },
    season: "winter",
  },
  {
    src: widePiste,
    alt: { en: "Wide ski slope overlooking Lake Geneva", fr: "Large piste de ski surplombant le lac Léman" },
    caption: { en: "Wide sunlit pistes overlooking the lake", fr: "Larges pistes ensoleillées face au lac" },
    season: "winter",
  },
  {
    src: balconySunset,
    alt: { en: "Sunset sky seen from the balcony", fr: "Ciel au coucher du soleil vu du balcon" },
    caption: { en: "Pink & amber sunset from the balcony", fr: "Coucher de soleil rose et ambré depuis le balcon" },
    season: "summer",
  },
  {
    src: winterCliffs,
    alt: { en: "Montagne des Mémises in winter snow", fr: "La montagne des Mémises sous la neige d'hiver" },
    caption: { en: "Snow-capped Montagne des Mémises", fr: "La montagne des Mémises enneigée" },
    season: "winter",
  },
  {
    src: meadowCliffs,
    alt: { en: "Alpine meadow beneath the cliffs", fr: "Alpage au pied des falaises" },
    caption: { en: "Alpine pastures below Les Mémises", fr: "Alpages sous les Mémises" },
    season: "summer",
  },
  {
    src: valleyRidge,
    alt: { en: "Walking path along the valley ridge", fr: "Sentier de randonnée sur la crête de la vallée" },
    caption: { en: "Summer trail through the valley", fr: "Sentier d'été à travers la vallée" },
    season: "summer",
  },
];

const photoGroups = [
  {
    title: "Views from the mountains",
    titleFr: "Vues depuis la montagne",
    sources: [
      lake,
      ski,
      twinPeaks,
      cliffsSummer,
      mountainForest,
      lakePanorama,
      pisteChairlift,
      widePiste,
      meadowCliffs,
      valleyRidge,
      Why,
      Frozen,
    ],
  },
  { title: "Views at the lake", titleFr: "Vues au bord du lac", sources: [lakeBeach, lakeWater, Paddle] },
  {
    title: "The surroundings",
    titleFr: "Les environs",
    sources: [
      exterior,
      snowView,
      sunsetMeadow,
      sunsetLake,
      cliffsGolden,
      villageChalets,
      paragliders,
      forestPath,
      winterCliffs,
    ],
  },
  {
    title: "Views from the balconies",
    titleFr: "Vues depuis les balcons",
    sources: [balconyWinter, balconyDusk, balconyForest, balconyTrees, balconySunset, Foggy],
  },
];

function LocationPage() {
  const { tr } = useLang();
  const [filter, setFilter] = useState<"all" | "summer" | "winter">("all");
  const [open, setOpen] = useState<Shot | null>(null);
  const list = filter === "all" ? shots : shots.filter((s) => s.season === filter);

  return (
    <main className="band-soft">
      <header className="sticky top-0 z-40 border-b border-primary/10 bg-card/90 backdrop-blur">
        <div className="bar-flow h-1.5" />
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-6 py-3">
          <LogoMark />
          <nav aria-label="Main" className="flex items-center gap-6 text-sm">
            <Link to="/" className="hidden text-muted-foreground transition hover:text-primary md:inline">
              {tr("The apartment", "L’appartement")}
            </Link>
            <LanguageToggle />
            <Link to="/gallery" className="hidden text-muted-foreground transition hover:text-primary md:inline">
              {tr("Gallery", "Galerie")}
            </Link>
            <Link to="/getting-here" className="hidden text-muted-foreground hover:text-primary md:inline">
              {tr("Getting here", "Venir")}
            </Link>
            <MobileMenu />
          </nav>
        </div>
      </header>

      <section className="relative flex min-h-[52vh] items-end">
        <img
          src={exterior}
          alt="The Les Cyclamens building in the village"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="bg-overlay absolute inset-0" />
        <div className="relative mx-auto w-full max-w-6xl px-6 pb-16 text-primary-foreground">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.3em] text-sunshine">
            Thollon-les-Mémises · Haute-Savoie
          </p>
          <h1 className="max-w-3xl text-5xl leading-tight md:text-6xl">
            {tr(
              "Winter snow to summer glow from Thollon",
              "Des neiges hivernales à la douceur estivale, depuis Thollon",
            )}
          </h1>
          <p className="mt-6 max-w-xl text-lg opacity-90">
            {tr(
              "The apartment is in the village itself, with the cable car, shops and restaurants a short walk away — and the lake spread out below.",
              "L’appartement est au cœur du village, à quelques pas de la télécabine, des commerces et des restaurants — avec le lac en contrebas.",
            )}
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-20">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <SectionHeading kicker={tr("Location", "Situation")}>
            {tr("Views & surroundings", "Vues et environs")}
          </SectionHeading>
          <div className="flex gap-2">
            {(["all", "summer", "winter"] as const).map((f) => (
              <Button
                key={f}
                onClick={() => setFilter(f)}
                variant={filter === f ? "default" : "outline"}
                aria-pressed={filter === f}
                className={filter === f ? "capitalize band-sunset text-accent-foreground glow-accent" : "capitalize"}
              >
                {f === "all" ? tr("All", "Tout") : f === "summer" ? tr("summer", "été") : tr("winter", "hiver")}
              </Button>
            ))}
          </div>
        </div>
        <p className="mt-4 max-w-xl text-muted-foreground">
          {tr(
            "Photos of the village, the lake and the mountain — in summer and in winter.",
            "Photos du village, du lac et de la montagne — en été comme en hiver.",
          )}
        </p>

        {photoGroups.map((group) => {
          const groupShots = list.filter((shot) => group.sources.some((source) => source === shot.src));
          if (!groupShots.length) return null;
          return (
            <section key={group.title} aria-label={tr(group.title, group.titleFr)} className="mt-14">
              <h3 className="border-b-2 border-accent/40 pb-4 text-2xl text-rainbow">
                {tr(group.title, group.titleFr)}
              </h3>
              <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {groupShots.map((s) => (
                  <Button
                    key={s.src}
                    onClick={() => setOpen(s)}
                    variant="ghost"
                    className="card-vivid group block h-auto w-full overflow-hidden whitespace-normal rounded-md bg-card p-0 text-left transition hover:-translate-y-1 hover:glow-accent"
                  >
                    <div className="bar-flow h-1" />
                    <div className="aspect-[4/3] overflow-hidden">
                      <img
                        src={s.src}
                        alt={tr(s.alt.en, s.alt.fr)}
                        loading="lazy"
                        className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                      />
                    </div>
                    <div className="flex items-center justify-between gap-3 px-4 py-3">
                      <span className="font-medium">{tr(s.caption.en, s.caption.fr)}</span>
                      <span className="band-sunset rounded-full px-2.5 py-1 text-xs font-medium uppercase tracking-[0.2em] text-accent-foreground">
                        {s.season === "summer" ? tr("summer", "été") : tr("winter", "hiver")}
                      </span>
                    </div>
                  </Button>
                ))}
              </div>
            </section>
          );
        })}

        <div className="mt-14 flex flex-wrap gap-4">
          <Link
            to="/"
            className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-card px-5 py-3 font-medium text-primary transition hover:border-accent hover:text-accent"
          >
            <ArrowLeft className="size-4" /> {tr("Back to the apartment", "Retour à l’appartement")}
          </Link>
          <Link
            to="/key-info"
            className="inline-flex items-center gap-2 rounded-full band-lake px-5 py-3 font-medium text-primary-foreground glow-primary transition hover:brightness-110"
          >
            {tr("Shops, lifts & where to eat", "Commerces, remontées et restaurants")}
          </Link>
        </div>
      </section>

      {open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-foreground/85 p-6"
          onClick={() => setOpen(null)}
          role="dialog"
          aria-label={tr(open.caption.en, open.caption.fr)}
        >
          <img src={open.src} alt={tr(open.alt.en, open.alt.fr)} className="max-h-full max-w-full rounded-sm" />
        </div>
      )}

      <FindUs />
      <SiteFooter />
    </main>
  );
}
