import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  BedDouble,
  ShowerHead,
  Sofa,
  MonitorPlay,
  Ruler,
  Mountain,
  Car,
  Footprints,
  Bike,
  Bus,
  ShoppingCart,
  Martini,
  UtensilsCrossed,
  Wifi,
  Heart,
  Award,
  Star,
  TowelRack,
  Layers,
  WavesLadder,
  LoaderPinwheel,
  Projector,
  Kayak,
  CableCar,
  type LucideIcon,
} from "lucide-react";

//Other Icons
import { FaBowlingBall } from "react-icons/fa";
import parkingIcon from "@/assets/icons/apartment-parking.png";
import skiingIcon from "@/assets/icons/apartment-skiing-clean.png";
import hikingIcon from "@/assets/icons/apartment-hiking.png";
import { BunkBeds, BathWithShower } from "@/components/accommodation-icons";

import GolfImg from "@/assets/photos/EvianGolf.png";
import genericBunazImg from "@/assets/photos/generic Bunaz.png";
import genericCinemaImg from "@/assets/photos/generic Cinema.png";
import cinemaImg from "@/assets/photos/Cinema.png";
import genericBowlingImg from "@/assets/photos/generic bowling.png";
import genericWaterparkImg from "@/assets/photos/generic waterpark.png";
import aquaParcPicImg from "@/assets/photos/AquaParcPic.jpg";
import aquaParcLandImg from "@/assets/photos/AquaParcLand.png";

//Site imagery
import heroVideoAsset from "@/assets/videos/halo-drone.mp4";
import floorplan3d from "@/assets/photos/Floor Plan at 281126.png";
import LayoutNewImg from "@/assets/photos/Floor Plan at 281126.png";
import telecabineWalkMap from "@/assets/photos/telecabine-walk-map.jpg";
import { FloorplanCompass } from "@/components/floorplan-compass";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/section-heading";
import { LogoMark } from "@/components/logo-mark";
import { SiteFooter } from "@/components/site-footer";
import { AvailabilityCalendar } from "@/components/availability-calendar";
import { availabilityQuery } from "@/lib/availability.query";
import { balconies, apartmentAmenities, amenityList } from "@/lib/apartment";

import { GuestChat } from "@/components/guest-chat";
import { GalleryLink } from "@/components/gallery-link";
import { airbnbReviews } from "@/lib/airbnb-reviews";
import { WhatsAppEnquiry } from "@/components/whatsapp-enquiry";
import { HomeHeader } from "@/components/home-header";
import { FindUs } from "@/components/find-us";
import { useLang } from "@/lib/i18n";

//Apartment inside Images
import exterior from "@/assets/photos/exterior.jpg";
import living from "@/assets/photos/living.jpg";
import building from "@/assets/photos/cyclamens-building.png";
import buildingMobile from "@/assets/photos/cyclamens-building-Mobile.png";
import master from "@/assets/photos/master.jpg";
import bunks from "@/assets/photos/BunkRoom.jpg";
import kitchen from "@/assets/photos/kitchen.jpg";
import shower from "@/assets/photos/shower-without-air-freshener.jpg";
import bath from "@/assets/photos/bath-sharp.jpg";

const AIRBNB_URL = "https://www.airbnb.co.uk/rooms/1300151240294300447";

export const Route = createFileRoute("/")({
  loader: ({ context }) => context.queryClient.ensureQueryData(availabilityQuery),
  head: () => ({
    meta: [
      { title: "Les Cyclamens — Holiday apartment in Thollon-les-Memises" },
      {
        name: "description",
        content:
          "Charming 39 m² 2-bedroom apartment in Thollon-les-Memises, above Lake Geneva. Comfortably sleeps 4, with a sofa bed; two balconies: south-facing front and north-facing rear.",
      },
      { property: "og:title", content: "Les Cyclamens — Thollon-les-Memises apartment" },
      {
        property: "og:description",
        content:
          "2 bedrooms, 1 full-size bathroom and 1 shower ensuite, two balconies: south-facing front and north-facing rear. Open all year.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const rooms = [
  {
    name: "Living & dining room",
    nameFr: "Séjour et salle à manger",
    size: "10.9 m²",
    img: living,
    text: "A cosy wood panneled room with a big picture window onto the balcony.  There is a large comfortable sofa which converts to a sofa bed, two armchairs and a table that comfortably seats 4 with interior dining chairs (there are an additional 4 all weather chairs on the balcony that may be used inside if required).  A highchair is available on request.",
    textFr:
      "Une pièce chaleureuse, lambrissée de bois, dotée d’une grande baie vitrée ouvrant sur le balcon. Elle comprend un grand canapé confortable convertible en lit, deux fauteuils, ainsi qu’une table pouvant accueillir aisément 4 personnes (des chaises d’intérieur sont fournies ; 4 chaises supplémentaires, adaptées à un usage extérieur, sont également disponibles sur le balcon et peuvent être rentrées à l’intérieur si nécessaire). Une chaise haute est disponible sur demande.",
  },
  {
    name: "Kitchen",
    nameFr: "Cuisine",
    size: "",
    img: kitchen,
    text: "The open plan kitchen is small but well stocked with plenty of cookware and tableware. There is a microwave oven, 2 induction hobs, 2 fridge/freezers (one in the living room), a slow cooker, an air fryer, toaster, coffee machine and kettle. ",
    textFr:
      "La cuisine ouverte est petite mais bien équipée, avec de nombreux ustensiles de cuisine et de la vaisselle en quantité suffisante. Elle dispose d’un four à micro-ondes, de 2 plaques de cuisson à induction, de 2 réfrigérateurs-congélateurs (dont un situé dans le salon), d’une mijoteuse, d’une friteuse sans huile, d’un grille-pain, d’une machine à café et d’une bouilloire.",
  },
  {
    name: "Double bedroom",
    nameFr: "Chambre double",
    size: "8.9 m²",
    img: master,
    text: "The double bedroom has a comfortable double bed, plentiful storage and access to a balcony with mountain views.  A cot can be made available on request.  The room has a private en-suite shower room.",
    textFr:
      "La chambre double est équipée d’un lit double confortable, de nombreux espaces de rangement et donne accès à un balcon offrant une vue sur les montagnes. Un lit bébé peut être mis à disposition sur demande. La chambre dispose d’une salle de douche privative attenante.",
  },
  {
    name: "Bunk room",
    nameFr: "Chambre à lits superposés",
    size: "5.6 m²",
    img: bunks,
    tall: true,
    text: "An alpine retreat with wood pannelling and bunk beds.  Each bed is full size (90x190) and the steps are robust enough for an older child.  Each bunk has its own privacy curtain, individual light and gadget charging point - kids love it.  The room has rail hanging and a full size chest of drawers for all your storage needs.",
    textFr:
      "Un refuge alpin doté de lambris en bois et de lits superposés. Chaque couchage est de taille standard (90x190 cm) et l'escalier est suffisamment robuste pour convenir à un enfant plus grand. Chaque lit dispose de son propre rideau d'intimité, d'un éclairage individuel et d'une prise pour recharger des appareils électroniques – les enfants adorent ! La chambre est également équipée d'une penderie et d'une grande commode pour répondre à tous vos besoins de rangement.",
  },
  {
    name: "Shower ensuite",
    nameFr: "Salle d’eau attenante",
    size: "2.75 m²",
    img: shower,
    tall: true,
    text: "This spacious room is ideal!  No need to queue to wash & get ready - just retreat to your own private space.  There is a large shower cubicle, toilet, led lit mirror with de-mist function and a full size washbasin.",
    textFr:
      "Cette chambre spacieuse est idéale ! Plus besoin de faire la queue pour se laver ou se préparer : il vous suffit de vous retirer dans votre espace privé. Vous y trouverez une grande cabine de douche, des toilettes, un miroir éclairé par LED doté d’une fonction antibuée, ainsi qu’un lavabo de taille standard.",
  },
  {
    name: "Full-size bathroom",
    nameFr: "Salle de bains complète",
    size: "",
    img: bath,
    tall: true,
    text: "After a long day on the slopes, unwind in the full size bath.  For convenience there is also a shower over the bath, a toilet, an led lit mirror with de-mist function and a full size wash basin.",
    textFr:
      "Après une longue journée sur les pistes, détendez-vous dans une baignoire de taille standard. Pour plus de commodité, vous trouverez également une douche au-dessus de la baignoire, des toilettes, un miroir éclairé par LED doté d’une fonction antibuée, ainsi qu’un lavabo de taille standard.",
  },
];

const facts = [
  { icon: BedDouble, en: "1 Double bedroom", fr: "1 Chambre double" },
  { icon: BunkBeds, en: "1 Bunk room", fr: "1 Chambre à lits superposés" },
  { icon: ShowerHead, en: "1 Shower ensuite", fr: "1 Salle d’eau attenante" },
  { icon: BathWithShower, en: "1 Bathroom with overhead shower", fr: "1 Salle de bains avec douche" },
  { icon: Sofa, en: "Living Room with Sofa Bed", fr: "Séjour avec canapé-lit" },
  { icon: Mountain, en: `${balconies.length} Balconies`, fr: `${balconies.length} Balcons` },
  { icon: Ruler, en: "39 m² Living space", fr: "39 m² de surface" },
  { icon: Wifi, en: "Fibre Optic", fr: "Fibre optique" },
  { icon: MonitorPlay, en: "Smart TV", fr: "Téléviseur connecté" },
];

const LocalIcons = [
  {
    icon: ShoppingCart,
    en: "Supermarket",
    fr: "Supermarché",
    modes: [
      { icon: Car, minutes: 5 },
      { icon: Footprints, minutes: 15 },
    ],
  },
  { icon: Martini, en: "Bars", fr: "Bars", modes: [{ icon: Footprints, minutes: 5 }] },
  { icon: UtensilsCrossed, en: "Restaurants", fr: "Restaurants", modes: [{ icon: Footprints, minutes: 5 }] },
];

function Gallery() {
  const { tr } = useLang();
  return (
      /* Alpine Escape & Seasons Showcase */
      <section className="mx-auto w-full max-w-[1440px] px-6 py-16 md:py-24">
        <div className="mx-auto max-w-6xl text-center">
          {/* Main Title */}
          <h2 className="text-4xl font-normal tracking-tight text-slate-700 sm:text-5xl md:text-6xl">
            {tr("Your Alpine Escape", "Votre escapade alpine")}
          </h2>

          {/* Working Navigation Buttons */}
          <nav
            aria-label={tr("Alpine escape navigation", "Navigation escapade alpine")}
            className="mt-6 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-base font-medium text-slate-600 md:text-lg"
          >
            <Link
              to="/location"
              className="transition-colors hover:text-slate-900 focus:outline-none focus:underline"
            >
              {tr("Location and views", "Situation et vues")}
            </Link>
            <span className="text-slate-300" aria-hidden="true">|</span>
            <Link
              to="/explore"
              className="transition-colors hover:text-slate-900 focus:outline-none focus:underline"
            >
              {tr("Explore close by", "Explorer les alentours")}
            </Link>
            <span className="text-slate-300" aria-hidden="true">|</span>
            <Link
              to="/key-info"
              className="transition-colors hover:text-slate-900 focus:outline-none focus:underline"
            >
              {tr("Key info", "Informations clés")}
            </Link>
          </nav>

          {/* 4 Seasons Grid with Custom Outline Icons */}
          <div className="mt-16 grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-4">
            {/* Winter */}
            <div className="flex flex-col items-center text-center">
              <div className="mb-6 flex h-24 items-center justify-center text-slate-600">
                <svg
                  viewBox="0 0 64 64"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="size-20"
                  aria-hidden="true"
                >
                  <line x1="32" y1="6" x2="32" y2="58" />
                  <line x1="9.5" y1="19" x2="54.5" y2="45" />
                  <line x1="9.5" y1="45" x2="54.5" y2="19" />
                  <path d="M32 14 l-5 -5 m5 5 l5 -5" />
                  <path d="M32 50 l-5 5 m5 -5 l5 5" />
                  <path d="M16 23 l-2 -7 m2 7 l7 -2" />
                  <path d="M48 41 l2 7 m-2 -7 l-7 2" />
                  <path d="M16 41 l-2 7 m2 -7 l7 2" />
                  <path d="M48 23 l2 -7 m-2 7 l-7 -2" />
                  <path d="M32 20 l-3 -3 m3 3 l3 -3" />
                  <path d="M32 44 l-3 3 m3 -3 l3 3" />
                  <path d="M22 26 l-1 -4 m1 4 l4 -1" />
                  <path d="M42 38 l1 4 m-1 -4 l-4 1" />
                  <path d="M22 38 l-1 4 m1 -4 l4 1" />
                  <path d="M42 26 l1 -4 m-1 4 l-4 -1" />
                </svg>
              </div>
              <h3 className="mb-3 text-2xl font-normal text-slate-800 md:text-3xl">
                {tr("Winter", "Hiver")}
              </h3>
              <p className="max-w-xs text-sm leading-relaxed text-slate-600">
                {tr(
                  "Ski the pristine Mémises slopes with the main cable car just a short walk away.",
                  "Skiez sur les pistes immaculées des Mémises, avec la télécabine principale à quelques pas.",
                )}
              </p>
            </div>

            {/* Spring */}
            <div className="flex flex-col items-center text-center">
              <div className="mb-6 flex h-24 items-center justify-center text-slate-600">
                <svg
                  viewBox="0 0 64 64"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="size-20"
                  aria-hidden="true"
                >
                  <path d="M32 38 C30 28 26 18 32 8 C38 18 34 28 32 38 Z" />
                  <path d="M30 36 C22 28 16 18 24 14 C30 20 31 28 31 36" />
                  <path d="M34 36 C42 28 48 18 40 14 C34 20 33 28 33 36" />
                  <path d="M32 38 L32 56" />
                  <path d="M32 44 C24 44 20 48 20 54" />
                  <path d="M32 44 C40 44 44 48 44 54" />
                  <path d="M26 56 C26 48 22 40 18 36" />
                  <path d="M38 56 C38 48 42 40 46 36" />
                </svg>
              </div>
              <h3 className="mb-3 text-2xl font-normal text-slate-800 md:text-3xl">
                {tr("Spring", "Printemps")}
              </h3>
              <p className="max-w-xs text-sm leading-relaxed text-slate-600">
                {tr(
                  "Catch early mountain hikes as the snow melts.",
                  "Profitez des premières randonnées en montagne à la fonte des neiges.",
                )}
              </p>
            </div>

            {/* Summer */}
            <div className="flex flex-col items-center text-center">
              <div className="mb-6 flex h-24 items-center justify-center text-slate-600">
                <svg
                  viewBox="0 0 64 64"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="size-20"
                  aria-hidden="true"
                >
                  <line x1="32" y1="6" x2="32" y2="11" />
                  <line x1="18" y1="12" x2="21" y2="16" />
                  <line x1="46" y1="12" x2="43" y2="16" />
                  <line x1="12" y1="23" x2="17" y2="25" />
                  <line x1="52" y1="23" x2="47" y2="25" />
                  <path d="M22 28 A12 12 0 0 1 42 28" />
                  <path d="M20 54 L38 24 L56 54 Z" />
                  <path d="M38 24 L38 34 L34 38 L38 42" />
                  <path d="M8 54 L22 32 L34 54" />
                  <path d="M22 32 L22 40 L18 44" />
                </svg>
              </div>
              <h3 className="mb-3 text-2xl font-normal text-slate-800 md:text-3xl">
                {tr("Summer", "Été")}
              </h3>
              <p className="max-w-xs text-sm leading-relaxed text-slate-600">
                {tr(
                  "Discover alpine ridges, panoramic paragliding, and Lake Geneva's beaches below.",
                  "Découvrez les crêtes alpines, le parapente panoramique et les plages du Léman en contrebas.",
                )}
              </p>
            </div>

            {/* Nearby */}
            <div className="flex flex-col items-center text-center">
              <div className="mb-6 flex h-24 items-center justify-center text-slate-600">
                <svg
                  viewBox="0 0 64 64"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="size-20"
                  aria-hidden="true"
                >
                  <path d="M8 44 L20 40 L34 44 L48 40 L56 42 L52 56 L38 58 L24 54 L12 58 Z" />
                  <path d="M20 40 L24 54" />
                  <path d="M34 44 L38 58" />
                  <path d="M32 10 C25.4 10 20 15.4 20 22 C20 31 32 46 32 46 C32 46 44 31 44 22 C44 15.4 38.6 10 32 10 Z" />
                  <circle cx="32" cy="22" r="4.5" />
                </svg>
              </div>
              <h3 className="mb-3 text-2xl font-normal text-slate-800 md:text-3xl">
                {tr("Nearby", "À proximité")}
              </h3>
              <p className="max-w-xs text-sm leading-relaxed text-slate-600">
                {tr(
                  "Unwind with quick trips to Évian-les-Bains, the Swiss Riviera, or reach Châtel, Morzine, and Avoriaz within 45–50 minutes.",
                  "Détendez-vous lors de courtes escapades à Évian-les-Bains ou sur la Riviera suisse, ou rejoignez Châtel, Morzine et Avoriaz en 45 à 50 minutes.",
                )}
              </p>
            </div>
          </div>
        </div>
      </section>

  );
}

function Index() {
  const { lang, tr } = useLang();
  const fr = lang === "fr";
  return (
    <main>
      <HomeHeader />
      <section className="relative flex min-h-[92vh] items-end pt-44">
        <video
          src={heroVideoAsset}
          poster={exterior}
          autoPlay
          muted
          loop
          playsInline
          aria-hidden="true"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        <div className="bg-overlay absolute inset-0" />
        <div className="relative mx-auto w-full max-w-6xl px-6 pb-20 text-primary-foreground">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.3em] text-sunshine drop-shadow-md">
            Thollon-les-Memises · Haute-Savoie
          </p>
          <h1 className="max-w-3xl text-5xl leading-tight drop-shadow-md md:text-7xl">
            {tr("Les Cyclamens, your home above Lake Geneva", "Les Cyclamens, votre chez-vous au-dessus du Léman")}
          </h1>
          <p className="mt-6 max-w-xl text-lg opacity-90 drop-shadow-md">
            {tr(
              "A charming two bedroom, two bathroom apartment close to the cable car, restaurants and all village amenities — open for stays all year round.",
              "Un charmant appartement près de la télécabine, des restaurants et de tous les commerces du village — ouvert toute l’année.",
            )}
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <WhatsAppEnquiry />
            <GalleryLink />
          </div>
        </div>
      </section>
      <section className="relative flex min-h-[70vh] overflow-hidden">
        <picture className="absolute inset-0 h-full w-full">
          <source media="(max-width: 767px)" srcSet={buildingMobile} />
          <img
            src={building}
            alt={tr("Les Cyclamens apartment building", "La résidence Les Cyclamens")}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover object-center"
          />
        </picture>
        <div className="bg-overlay absolute inset-0" />
        <div className="relative mx-auto flex w-full max-w-full flex-col justify-between px-8 pt-24 pb-6 text-primary-foreground">
          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-2 lg:gap-16">
            {/* Left Column */}
            <div className="max-w-xl">
              <div className="flex items-center gap-4 md:gap-5">
                <LogoMark />
                <p className="text-sm font-semibold uppercase tracking-[0.35em] text-sunshine drop-shadow-md">
                  {tr("The Apartment", "L’appartement")}
                </p>
              </div>
              <h2 className="mt-4 text-4xl drop-shadow-md md:text-5xl">{tr("Overview", "aperçu")}</h2>
              <div className="mt-5 flex flex-wrap items-center gap-5 text-sm font-semibold">
                <span className="inline-flex items-center gap-2">
                  <Heart className="size-5" aria-hidden="true" />
                  Airbnb {tr("Guest Favourite", "Coup de cœur voyageurs")}
                </span>
                <span className="inline-flex items-center gap-2">
                  <Award className="size-5" aria-hidden="true" />
                  Airbnb Superhost
                </span>
                <span className="inline-flex items-center gap-2">
                  <Star className="size-5 fill-current" aria-hidden="true" />
                  {airbnbReviews.rating.toLocaleString(lang, { minimumFractionDigits: 2 })}/5
                </span>
              </div>
              <div className="mt-4 h-1.5 w-40 rounded-full bg-sunshine" />
              <p className="mt-6 text-lg leading-relaxed opacity-95 drop-shadow-md">
                {tr(
                  "On the second floor of Les Cyclamens building, the apartment is furnished to a high standard and is a cosy base for ski days in winter and hiking, paragliding and lake trips in summer.",
                  "Situé au deuxième étage de l’immeuble Les Cyclamens, cet appartement bénéficie d’un aménagement de grande qualité ; il constitue un pied-à-terre chaleureux pour vos journées de ski en hiver, ainsi que pour la randonnée, le parapente et les excursions au bord du lac en été.",
                )}
              </p>
              <GalleryLink className="mt-6" />
            </div>

            {/* Right Column */}
            <div className="max-w-lg lg:ml-auto lg:mt-20">
              <p className="text-lg leading-relaxed opacity-95 drop-shadow-md">
                <strong className="font-bold">A message from the hosts. </strong>
                {tr(
                  "We bought this apartment as an Alpine base for our growing family and have enjoyed wonderful ski holidays on the slopes and summer holidays walking and on the lake with our children. The resort is extremely family friendly and we particularly like having two bathrooms in the apartment which makes getting ready as a group much easier! Thank you for looking at our listing and we hope to welcome you to our mountain apartment soon!",
                  "Nous avons acheté cet appartement comme pied-à-terre dans les Alpes pour notre famille, qui s'est agrandie au fil du temps. Nous y avons passé de merveilleux séjours, profitant des pistes de ski en hiver, ainsi que de randonnées et d'activités au bord du lac en été, avec nos enfants. La station est parfaitement adaptée aux familles, et nous apprécions tout particulièrement la présence de deux salles de bain dans l'appartement, ce qui facilite grandement les préparatifs lorsque l'on est en groupe ! Merci de vous intéresser à notre annonce ; nous espérons avoir le plaisir de vous accueillir très bientôt dans notre appartement à la montagne !",
                )}
              </p>
            </div>
          </div>

          <div className="mt-28 flex flex-wrap items-end justify-center gap-x-10 gap-y-6">
            {[
              { id: "parking", icon: parkingIcon, detail: tr("Free on site", "Gratuit sur place") },
              {
                id: "skiing",
                icon: skiingIcon,
                detail: `${apartmentAmenities.skiingMinutes} minutes`,
                subIcon: Footprints,
              },
              { id: "hiking", icon: hikingIcon, detail: tr("Right outside", "Juste à la porte") },
              {
                id: "bars",
                Icon: Martini,
                detail: tr("5 minutes", "5 minutes"),
                subIcon: Footprints,
              },
              {
                id: "restaurants",
                Icon: UtensilsCrossed,
                detail: tr("5 minutes", "5 minutes"),
                subIcon: Footprints,
              },
              {
                id: "supermarket",
                Icon: ShoppingCart,
                detail: tr("10 minutes", "10 minutes"),
                subIcon: Footprints,
              },
            ].map((item) => (
              <div key={item.id} className="flex flex-col items-center gap-1.5 text-center slideshow-caption">
                {item.icon ? (
                  <img src={item.icon} alt="" aria-hidden="true" className="h-14 w-20 object-contain" />
                ) : (
                  item.Icon && (
                    <div className="flex h-14 w-20 items-center justify-center">
                      <item.Icon className="size-11" strokeWidth={1.6} aria-hidden="true" />
                    </div>
                  )
                )}
                <span className="inline-flex items-center gap-1.5 text-sm">
                  {item.subIcon && <item.subIcon className="size-4" aria-hidden="true" />}
                  {item.detail}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="rooms-showcase overflow-hidden">
        <div className="mx-auto max-w-6xl px-6 py-12">
          <div className="grid grid-cols-1 items-center gap-4 sm:grid-cols-[minmax(0,1fr)_auto]">
            <div className="min-w-0">
              <SectionHeading className="[&_h2]:text-2xl sm:[&_h2]:text-4xl md:[&_h2]:text-5xl [&_.bar-flow]:max-w-full">
                {tr("Inside the apartment", "À l’intérieur")}{" "}
              </SectionHeading>
            </div>
            <GalleryLink className="justify-self-start sm:justify-self-end" />
          </div>
          <div className="mt-10 grid grid-cols-3 gap-x-4 gap-y-10 xl:grid-cols-9">
            {facts.map(({ icon: Icon, en, fr: french }) => (
              <div key={en} className="flex flex-col items-center gap-3 text-center">
                <Icon aria-hidden="true" className="size-8 text-primary sm:size-9" strokeWidth={1.8} />
                <span className="text-xs leading-snug text-foreground sm:text-sm">{tr(en, french)}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="mx-auto max-w-6xl space-y-16 px-6 pb-16 pt-4">
          {rooms.map((r, index) => {
            const imageOnRight = index % 2 === 1;

            return (
              <article key={r.name} className="grid grid-cols-1 items-center gap-8 md:grid-cols-2 md:gap-12">
                {/* Photo Column */}
                <div className={`overflow-hidden rounded-2xl shadow-md ${imageOnRight ? "md:order-2" : "md:order-1"}`}>
                  <img
                    src={r.img}
                    alt={fr ? r.nameFr : r.name}
                    loading="lazy"
                    decoding="async"
                    className={`w-full object-cover object-center ${
                      "tall" in r && r.tall ? "h-80 md:h-[28rem]" : "h-72 md:h-96"
                    }`}
                  />
                </div>

                {/* Text Column */}
                <div
                  className={`rounded-2xl border border-border bg-card p-6 text-foreground shadow-sm md:p-8 ${
                    imageOnRight ? "md:order-1" : "md:order-2"
                  }`}
                >
                  <h3 className="text-3xl md:text-4xl">{fr ? r.nameFr : r.name}</h3>
                  <div className="mt-4 h-1.5 w-32 rounded-full bg-sunshine" />
                  <p className="mt-5 text-lg leading-relaxed text-muted-foreground">{fr ? r.textFr : r.text}</p>
                  <GalleryLink className="mt-6" />
                </div>
              </article>
            );
          })}
        </div>
      </section>
      <section className="band-soft">
        <div className="mx-auto grid max-w-6xl gap-8 px-6 py-8 md:grid-cols-2 md:items-center">
          <div>
            <SectionHeading>{tr("Floor plan", "Plan")}</SectionHeading>

            {/* Mobile & tablet: show 3D floor plan immediately below the heading */}
            <figure className="mt-5 md:hidden">
              <div className="relative mx-auto aspect-[3/4] w-full max-w-[480px]">
                <img
                  src={floorplan3d}
                  alt={tr(
                    "3D illustration of the apartment floor plan with two balconies",
                    "Illustration 3D du plan de l’appartement avec deux balcons",
                  )}
                  loading="lazy"
                  className="h-full w-full object-contain mix-blend-multiply"
                />
                <FloorplanCompass />
              </div>
              <figcaption className="mt-3 text-center text-sm text-muted-foreground">
                {tr(
                  "Illustrative 3D view — not a measured architectural drawing.",
                  "Vue 3D illustrative — ce n’est pas un plan architectural coté.",
                )}
              </figcaption>
            </figure>

            <p className="mt-5 text-lg text-muted-foreground">{tr("Two balconies.", "Deux balcons.")}</p>
            <ul className="mt-4 space-y-2 text-muted-foreground">
              {balconies.map((b) => (
                <li key={b.position} className="first-letter:uppercase">
                  {fr
                    ? `Balcon ${b.position === "front" ? "avant" : "arrière"} — exposé ${b.facing === "south" ? "sud" : "nord"}`
                    : `${b.position} balcony — ${b.facing}-facing`}
                </li>
              ))}
            </ul>
            <h3 className="mt-10 text-sm font-semibold uppercase tracking-[0.3em] text-primary">
              {tr("Amenities", "Équipements")}
            </h3>
            <ul className="mt-4 columns-1 sm:columns-2 gap-x-6 space-y-2 text-muted-foreground">
              {amenityList
                .filter((a) => !("onRequest" in a && a.onRequest))
                .map((a) => (
                  <li key={a.en} className="break-inside-avoid">
                    {fr ? a.fr : a.en}
                  </li>
                ))}
            </ul>

            <div className="mt-6 text-center">
              <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                {tr("Available on request", "Disponible sur demande")}
              </p>
              <ul className="mt-2 flex flex-wrap justify-center gap-x-6 gap-y-1 text-sm">
                {amenityList
                  .filter((item) => "onRequest" in item && item.onRequest)
                  .map((item) => (
                    <li key={item.en}>• {tr(item.en, item.fr)}</li>
                  ))}
              </ul>
            </div>
          </div>

          {/* Desktop (md and up): keep 3D floor plan in the right column */}
          <figure className="hidden md:block">
            <div className="relative mx-auto aspect-[3/4] w-full max-w-[480px]">
              <img
                src={floorplan3d}
                alt={tr(
                  "3D illustration of the apartment floor plan with two balconies",
                  "Illustration 3D du plan de l’appartement avec deux balcons",
                )}
                loading="lazy"
                className="h-full w-full object-contain mix-blend-multiply"
              />
              <FloorplanCompass />
            </div>
            <figcaption className="mt-3 text-center text-sm text-muted-foreground">
              {tr(
                "Illustrative 3D view — not a measured architectural drawing.",
                "Vue 3D illustrative — ce n’est pas un plan architectural coté.",
              )}
            </figcaption>
          </figure>
        </div>
      </section>

      <AvailabilityCalendar />

      <Gallery />

      <section className="mx-auto w-full max-w-[1440px] px-6 py-6">
        <div className="mx-auto max-w-6xl rounded-2xl border border-gray-100 bg-white p-8 shadow-sm sm:p-12">
          {/* Header Section */}
          <div className="mb-10 text-center">
            <p className="mb-2 text-xs font-medium uppercase tracking-[0.25em] text-gray-400">
              {tr("A Resort for all passions", "Une station pour toutes les passions")}
            </p>
            <h2 className="text-3xl font-light tracking-wide text-slate-700 sm:text-4xl">
              {tr("Your Alpine Escape", "Votre escapade alpine")}
            </h2>
            <div className="mx-auto mt-4 h-[2px] w-16 bg-slate-400" />
            <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
              {tr(
                "Uncrowded local slopes with lift passes at a fraction of mega-resort prices — plus Châtel, Morzine, and Avoriaz within 45–50 minutes.",
                "Des pistes fluides et des forfaits bien plus abordables que dans les grandes stations — avec Châtel, Morzine et Avoriaz à 45–50 minutes.",
              )}
            </p>
          </div>

          {/* Seasonal Grid */}
          <div className="mb-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {/* Winter */}
            <div className="flex flex-col rounded-xl border border-slate-100 bg-slate-50 p-6 transition-shadow duration-200 hover:shadow-md">
              <div className="mb-3 text-2xl">❄️</div>
              <h3 className="mb-2 font-medium text-slate-800">{tr("Winter", "Hiver")}</h3>
              <p className="text-sm leading-relaxed text-slate-600">
                {tr(
                  "Ski the pristine Mémises slopes with the main cable car just a short walk away.",
                  "Skiez sur les pistes immaculées des Mémises, avec la télécabine principale à quelques pas.",
                )}
              </p>
            </div>

            {/* Spring */}
            <div className="flex flex-col rounded-xl border border-slate-100 bg-slate-50 p-6 transition-shadow duration-200 hover:shadow-md">
              <div className="mb-3 text-2xl">🌱</div>
              <h3 className="mb-2 font-medium text-slate-800">{tr("Spring", "Printemps")}</h3>
              <p className="text-sm leading-relaxed text-slate-600">
                {tr(
                  "Catch early mountain hikes as the snow melts.",
                  "Profitez des premières randonnées en montagne à la fonte des neiges.",
                )}
              </p>
            </div>

            {/* Summer */}
            <div className="flex flex-col rounded-xl border border-slate-100 bg-slate-50 p-6 transition-shadow duration-200 hover:shadow-md">
              <div className="mb-3 text-2xl">☀️</div>
              <h3 className="mb-2 font-medium text-slate-800">{tr("Summer", "Été")}</h3>
              <p className="text-sm leading-relaxed text-slate-600">
                {tr(
                  "Discover alpine ridges, panoramic paragliding, and Lake Geneva's beaches below.",
                  "Découvrez les crêtes alpines, le parapente panoramique et les plages du Léman en contrebas.",
                )}
              </p>
            </div>

            {/* Nearby */}
            <div className="flex flex-col rounded-xl border border-slate-100 bg-slate-50 p-6 transition-shadow duration-200 hover:shadow-md">
              <div className="mb-3 text-2xl">📍</div>
              <h3 className="mb-2 font-medium text-slate-800">{tr("Nearby & Beyond", "À proximité et au-delà")}</h3>
              <p className="text-sm leading-relaxed text-slate-600">
                {tr(
                  "Unwind with quick trips to Évian-les-Bains, the Swiss Riviera, or reach Châtel, Morzine, and Avoriaz within 45–50 minutes.",
                  "Détendez-vous lors de courtes escapades à Évian-les-Bains ou sur la Riviera suisse, ou rejoignez Châtel, Morzine et Avoriaz en 45 à 50 minutes.",
                )}
              </p>
            </div>
          </div>

          {/* Unified Key Info Call-to-Action Banner */}
          <Link
            to="/key-info"
            className="group flex flex-col items-center justify-between rounded-xl bg-[#5B8288] p-6 text-white shadow-sm transition-colors duration-200 hover:bg-[#4A6B70] sm:flex-row"
          >
            <div className="mb-4 text-center sm:mb-0 sm:text-left">
              <h4 className="text-lg font-medium tracking-wide">{tr("Key info", "Informations clés")}</h4>
              <p className="mt-1 text-xs text-teal-100">
                {tr(
                  "Live webcams, ski info, dining, and day trips..",
                  "Webcams en direct, infos ski, restaurants et excursions..",
                )}
              </p>
            </div>
            <div className="flex items-center space-x-2 rounded-lg bg-white/10 px-4 py-2.5 text-sm font-medium transition-colors group-hover:bg-white/20">
              <span>{tr("Take a look", "Jeter un coup d’œil")}</span>
              <span className="transform transition-transform group-hover:translate-x-1">→</span>
            </div>
          </Link>
        </div>
      </section>
      <FindUs />
      <GuestChat />
      <SiteFooter />
    </main>
  );
}
