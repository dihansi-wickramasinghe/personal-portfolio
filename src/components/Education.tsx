
import { GraduationCap, BookOpen, Award } from "lucide-react";

const education = [
  {
    icon: GraduationCap,
    qualification: "BSc (Hons) Computer Science & Technology",
    institution: "Uva Wellassa University of Sri Lanka",
    period: "2023 – Present",
    description:
      "Currently pursuing an undergraduate degree with a focus on computer science, software development, and emerging technologies.",
    status: "Fourth Year Undergraduate",
    cgpa: "3.75 / 4.00",
  },
  {
    icon: BookOpen,
    qualification: "G.C.E. Advanced Level – Physical Science",
    institution: "Ferguson High School, Ratnapura",
    period: "2021",
    description:
      "Completed Advanced Level studies in the Physical Science stream.",
  },
];

export default function Education() {
  return (
    <section id="education" className="bg-[#151522] py-24">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="mb-14 text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-[#A78BFA]">
            My Academic Journey
          </p>

          <h2 className="text-4xl font-bold text-[#F8FAFC] sm:text-5xl">
            My <span className="gradient-text">Education</span>
          </h2>

          <div className="mx-auto mt-5 h-1 w-20 rounded-full bg-[#8B5CF6]" />

          <p className="mx-auto mt-6 max-w-2xl text-base leading-7 text-[#9292A8]">
            My academic background and educational qualifications that
            have shaped my knowledge and technical foundation.
          </p>
        </div>

        {/* Education Timeline */}
        <div className="relative mx-auto max-w-4xl">
          {/* Timeline Line */}
          <div className="absolute bottom-10 left-6 top-10 hidden w-px bg-gradient-to-b from-[#8B5CF6] via-[#8B5CF6]/50 to-transparent sm:block" />

          <div className="space-y-8">
            {education.map((item, index) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.qualification}
                  className="relative flex flex-col gap-5 sm:flex-row sm:gap-8"
                >
                  {/* Timeline Icon */}
                  <div className="relative z-10 hidden h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#8B5CF6]/30 bg-[#8B5CF6]/15 text-[#A78BFA] sm:flex">
                    <Icon size={23} />
                  </div>

                  {/* Education Card */}
                  <div className="glass flex-1 rounded-2xl p-6 transition duration-300 hover:-translate-y-1 hover:border-[#8B5CF6]/50 sm:p-8">
                    <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                      <span className="rounded-lg bg-[#8B5CF6]/10 px-3 py-1.5 text-xs font-semibold text-[#C4B5FD]">
                        {item.period}
                      </span>

                      {index === 0 && (
                        <span className="rounded-full border border-[#8B5CF6]/30 bg-[#8B5CF6]/10 px-3 py-1.5 text-xs font-medium text-[#C4B5FD]">
                          {item.status}
                        </span>
                      )}
                    </div>

                    <h3 className="mb-3 text-xl font-bold leading-relaxed text-[#F8FAFC] sm:text-2xl">
                      {item.qualification}
                    </h3>

                    <p className="mb-4 text-sm font-medium text-[#A78BFA]">
                      {item.institution}
                    </p>

                    <p className="text-sm leading-7 text-[#9292A8]">
                      {item.description}
                    </p>

                    {/* CGPA */}
                    {item.cgpa && (
                      <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-white/10 pt-5">
                        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#8B5CF6]/15 text-[#A78BFA]">
                          <Award size={21} />
                        </div>

                        <div>
                          <p className="text-xs text-[#9292A8]">
                            Current CGPA
                          </p>

                          <p className="text-lg font-bold text-[#C4B5FD]">
                            {item.cgpa}
                          </p>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
