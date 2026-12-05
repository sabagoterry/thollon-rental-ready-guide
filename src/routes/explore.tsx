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
