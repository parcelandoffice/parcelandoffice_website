import RevealCss from "@components/ui/reveal-css";
import Image from "next/image";
import type { AboutPageData } from "@/lib/types";

export default function TeamSection({ data }: { data?: AboutPageData | null }) {
  const eyebrow = data?.teamEyebrow?.trim() || "";
  const title = data?.teamTitle?.trim() || "";
  const titleHighlight = data?.teamTitleHighlight?.trim() || "";
  const teamMembers =
    data?.teamMembers && data.teamMembers.length > 0 ? data.teamMembers : [];

  if (!eyebrow && !title && !titleHighlight && teamMembers.length === 0) {
    return null;
  }

  return (
    <section className="bg-surface py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {(eyebrow || title || titleHighlight) && (
          <RevealCss className="mx-auto max-w-3xl text-center">
            {eyebrow && (
              <p className="text-xs font-extrabold uppercase tracking-widest text-muted-light">
                {eyebrow}
              </p>
            )}
            {(title || titleHighlight) && (
              <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-secondary sm:text-4xl lg:text-5xl">
                {title}
                {title && titleHighlight && <br />}
                {titleHighlight && <span className="text-accent">{titleHighlight}</span>}
              </h2>
            )}
          </RevealCss>
        )}

        {/* Team Member Cards Grid */}
        {teamMembers.length > 0 && (
          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
            {teamMembers.map((member, index) => {
              const imgSrc =
                member.imageUrl ||
                (typeof member.image === "string" ? member.image : "") ||
                "";
              return (
                <RevealCss
                  key={member.name || index}
                  delay={index * 0.08}
                  className="group relative"
                >
                  <div className="relative aspect-[3/4] w-full overflow-hidden rounded-3xl border border-border bg-surface-muted shadow-md transition-all duration-300 group-hover:-translate-y-1 group-hover:shadow-xl">
                    {/* Team Member Photo */}
                    {imgSrc && (
                      <Image
                        src={imgSrc}
                        alt={member.name || "Team Member"}
                        fill
                        className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      />
                    )}

                    {/* Base Dark Gradient for Name Legibility */}
                    <div className="absolute inset-0 bg-gradient-to-t from-primary-dark/90 via-primary-dark/20 to-transparent transition-opacity duration-300 group-hover:opacity-0" />

                    {/* Bottom Name & Role Banner */}
                    {(member.name || member.role) && (
                      <div className="absolute bottom-5 left-5 right-5 text-left text-white transition-opacity duration-300 group-hover:opacity-0">
                        {member.name && (
                          <h3 className="font-display text-lg font-bold">
                            {member.name}
                          </h3>
                        )}
                        {member.role && (
                          <p className="text-xs font-medium text-accent-light">
                            {member.role}
                          </p>
                        )}
                      </div>
                    )}

                    {/* Frosted Glassmorphic Hover Overlay with Leadership Quote */}
                    {member.quote && (
                      <div className="absolute inset-0 flex flex-col justify-between bg-primary-dark/85 p-6 text-left opacity-0 backdrop-blur-md transition-all duration-300 group-hover:opacity-100">
                        <div className="border-l-2 border-accent pl-3.5">
                          <p className="mt-1 text-xs leading-relaxed text-white/90 sm:text-sm">
                            &ldquo;{member.quote}&rdquo;
                          </p>
                        </div>

                        {(member.name || member.role) && (
                          <div className="border-t border-white/20 pt-4">
                            {member.name && (
                              <h3 className="font-display text-base font-bold text-white">
                                {member.name}
                              </h3>
                            )}
                            {member.role && (
                              <p className="text-xs text-accent-light">
                                {member.role}
                              </p>
                            )}
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                </RevealCss>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
