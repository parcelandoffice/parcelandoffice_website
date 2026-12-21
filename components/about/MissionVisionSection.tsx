import RevealCss from "@components/ui/reveal-css";
import { CheckCircle2, Globe, Target } from "lucide-react";
import Image from "next/image";
import type { AboutPageData } from "@/lib/types";

export default function MissionVisionSection({ data }: { data?: AboutPageData | null }) {
  const eyebrow = data?.missionVisionEyebrow?.trim() || "";
  const title = data?.missionVisionTitle?.trim() || "";
  const subtitle = data?.missionVisionSubtitle?.trim() || "";

  // Mission
  const missionTitle = data?.missionTitle?.trim() || "";
  const missionDesc = data?.missionDescription?.trim() || "";
  const missionPoints =
    data?.missionPoints && data.missionPoints.length > 0
      ? data.missionPoints.filter(Boolean)
      : [];
  const missionIconUrl = data?.missionIconUrl || "";

  // Vision
  const visionTitle = data?.visionTitle?.trim() || "";
  const visionDesc = data?.visionDescription?.trim() || "";
  const visionPoints =
    data?.visionPoints && data.visionPoints.length > 0
      ? data.visionPoints.filter(Boolean)
      : [];
  const visionIconUrl = data?.visionIconUrl || "";

  const hasMission = Boolean(missionTitle || missionDesc || missionPoints.length > 0 || missionIconUrl);
  const hasVision = Boolean(visionTitle || visionDesc || visionPoints.length > 0 || visionIconUrl);

  if (!eyebrow && !title && !subtitle && !hasMission && !hasVision) {
    return null;
  }

  return (
    <section className="bg-surface-muted/40 py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {(eyebrow || title || subtitle) && (
          <RevealCss className="mx-auto max-w-3xl text-center">
            {eyebrow && (
              <p className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-widest text-accent">
                <span className="h-1 w-6 rounded-full bg-accent" />
                {eyebrow}
              </p>
            )}
            {title && (
              <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-secondary sm:text-4xl lg:text-5xl">
                {title}
              </h2>
            )}
            {subtitle && (
              <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">
                {subtitle}
              </p>
            )}
          </RevealCss>
        )}

        {(hasMission || hasVision) && (
          <div className="mt-12 grid gap-8 md:grid-cols-2 lg:gap-10">
            {/* Mission Card */}
            {hasMission && (
              <RevealCss delay={0.05}>
                <div className="group relative flex h-full flex-col justify-between rounded-3xl border border-border bg-surface p-8 shadow-lg transition-all duration-300 hover:-translate-y-1 hover:border-accent/50 hover:shadow-2xl sm:p-10">
                  <div className="absolute left-8 right-8 top-0 h-1.5 rounded-b-md bg-accent" />
                  <div>
                    <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary-soft text-primary transition-colors duration-300 group-hover:bg-accent group-hover:text-white">
                      {missionIconUrl ? (
                        <Image
                          src={missionIconUrl}
                          alt={missionTitle || "Mission Icon"}
                          width={28}
                          height={28}
                          className="h-7 w-7 object-contain"
                        />
                      ) : (
                        <Target size={28} strokeWidth={2} />
                      )}
                    </div>
                    {missionTitle && (
                      <h3 className="font-display text-2xl font-bold text-secondary">
                        {missionTitle}
                      </h3>
                    )}
                    {missionDesc && (
                      <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">
                        {missionDesc}
                      </p>
                    )}
                  </div>

                  {missionPoints.length > 0 && (
                    <div className="mt-8 border-t border-border-subtle pt-6">
                      <ul className="space-y-2.5 text-sm font-medium text-secondary">
                        {missionPoints.map((point, idx) => (
                          <li key={idx} className="flex items-center gap-2.5">
                            <CheckCircle2 className="h-4 w-4 shrink-0 text-accent" />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </RevealCss>
            )}

            {/* Vision Card */}
            {hasVision && (
              <RevealCss delay={0.12}>
                <div className="group relative flex h-full flex-col justify-between rounded-3xl border border-border bg-surface p-8 shadow-lg transition-all duration-300 hover:-translate-y-1 hover:border-accent/50 hover:shadow-2xl sm:p-10">
                  <div className="absolute left-8 right-8 top-0 h-1.5 rounded-b-md bg-accent-light" />
                  <div>
                    <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary-soft text-primary transition-colors duration-300 group-hover:bg-accent-light group-hover:text-white">
                      {visionIconUrl ? (
                        <Image
                          src={visionIconUrl}
                          alt={visionTitle || "Vision Icon"}
                          width={28}
                          height={28}
                          className="h-7 w-7 object-contain"
                        />
                      ) : (
                        <Globe size={28} strokeWidth={2} />
                      )}
                    </div>
                    {visionTitle && (
                      <h3 className="font-display text-2xl font-bold text-secondary">
                        {visionTitle}
                      </h3>
                    )}
                    {visionDesc && (
                      <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">
                        {visionDesc}
                      </p>
                    )}
                  </div>

                  {visionPoints.length > 0 && (
                    <div className="mt-8 border-t border-border-subtle pt-6">
                      <ul className="space-y-2.5 text-sm font-medium text-secondary">
                        {visionPoints.map((point, idx) => (
                          <li key={idx} className="flex items-center gap-2.5">
                            <CheckCircle2 className="h-4 w-4 shrink-0 text-accent" />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </RevealCss>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
