
import {
  Search,
  Layers3,
  Code2,
  ChartNoAxesCombined,
  ArrowDown,
  CalendarDays,
  Check,
} from "lucide-react";

const researchPhases = [
  {
    number: "01",
    title: "Requirements Analysis",
    description:
      "Conducted a systematic literature review to identify architectural requirements and suitable approaches for Singlish input transformation.",
    icon: Search,
    status: "Completed",
  },
  {
    number: "02",
    title: "Architecture Design",
    description:
      "Designing a reusable middleware architecture to transform Singlish inputs into LLM-compatible English representations.",
    icon: Layers3,
  },
  {
    number: "03",
    title: "Development & Integration",
    description:
      "Developing middleware components and integrating them with an existing domain-specific LLM system.",
    icon: Code2,
  },
  {
    number: "04",
    title: "Evaluation",
    description:
      "Evaluating the middleware through functional testing, response-quality assessment, and performance analysis.",
    icon: ChartNoAxesCombined,
  },
];

export default function Research() {
  return (
    <section
      id="research"
      className="relative overflow-hidden bg-[#151522] py-24"
    >
      {/* Background Effects */}
      <div className="absolute -left-40 top-20 h-80 w-80 rounded-full bg-purple-600/10 blur-[120px]" />
      <div className="absolute -right-40 bottom-20 h-80 w-80 rounded-full bg-violet-600/10 blur-[120px]" />

      <div className="relative z-10 mx-auto max-w-5xl px-6 sm:px-10 lg:px-16">
        {/* Section Heading */}
        <div className="mb-14 text-center">
          <span className="mb-4 inline-block text-sm font-semibold uppercase tracking-[0.25em] text-purple-400">
            Research & Innovation
          </span>

          <h2 className="text-3xl font-bold text-white sm:text-4xl lg:text-5xl">
            Research Project
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-[#9292A8]">
            Exploring innovative approaches to improve human interaction
            with domain-specific AI systems.
          </p>
        </div>

        {/* Main Research Card */}
        <div className="glass relative overflow-hidden rounded-3xl border border-white/10 p-7 sm:p-10 lg:p-12">
          {/* Card Glow */}
          <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-purple-600/10 blur-[100px]" />

          <div className="relative z-10">
            {/* Project Status and Date */}
            <div className="mb-7 flex flex-wrap items-center justify-between gap-4">
              <span className="inline-flex items-center gap-2 rounded-full border border-purple-400/20 bg-purple-500/10 px-4 py-2 text-xs font-semibold text-purple-300">
                <span className="h-2 w-2 animate-pulse rounded-full bg-purple-400" />
                Ongoing Research
              </span>

              <span className="flex items-center gap-2 text-sm text-[#9292A8]">
                <CalendarDays size={16} className="text-purple-400" />
                May 2026 – Present
              </span>
            </div>

            {/* Project Title */}
            <h3 className="mb-6 text-2xl font-bold leading-relaxed text-white sm:text-3xl">
              A Middleware Architecture for Singlish-to-English Input
              Transformation in Domain-Specific LLM Systems
            </h3>

            {/* Project Description */}
            <p className="max-w-4xl text-sm leading-8 text-[#9292A8] sm:text-base">
              This research focuses on designing a reusable middleware
              architecture that transforms informal Singlish inputs into
              LLM-compatible English, enabling effective interaction with
              existing domain-specific Large Language Models while
              preserving the intended meaning.
            </p>

            {/* Divider */}
            <div className="my-10 h-px bg-white/10" />

            {/* Research Phases */}
            <div>
              <div className="mb-9 flex items-center gap-3">
                <Layers3 size={23} className="text-purple-400" />

                <h4 className="text-xl font-bold text-white sm:text-2xl">
                  Research Phases
                </h4>
              </div>

              {/* Timeline Diagram */}
              <div className="relative">
                {researchPhases.map((phase, index) => {
                  const Icon = phase.icon;

                  return (
                    <div
                      key={phase.number}
                      className="relative flex gap-5 sm:gap-7"
                    >
                      {/* Timeline Line and Icon */}
                      <div className="relative flex shrink-0 flex-col items-center">
                        <div
                          className={`relative z-10 flex h-12 w-12 items-center justify-center rounded-2xl border ${
                            phase.status
                              ? "border-green-400/30 bg-green-500/10 text-green-400"
                              : "border-purple-400/30 bg-purple-500/10 text-purple-400"
                          }`}
                        >
                          {phase.status ? (
                            <Check size={21} />
                          ) : (
                            <Icon size={21} />
                          )}
                        </div>

                        {index !== researchPhases.length - 1 && (
                          <div className="my-2 min-h-[65px] w-px flex-1 bg-gradient-to-b from-purple-400/50 to-purple-400/10" />
                        )}
                      </div>

                      {/* Phase Content */}
                      <div
                        className={`flex-1 ${
                          index !== researchPhases.length - 1
                            ? "pb-9"
                            : "pb-1"
                        }`}
                      >
                        <div className="mb-3 flex flex-wrap items-center gap-3">
                          <span className="text-xs font-bold tracking-widest text-purple-400">
                            PHASE {phase.number}
                          </span>

                          {phase.status && (
                            <span className="rounded-full border border-green-400/20 bg-green-500/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-green-400">
                              {phase.status}
                            </span>
                          )}
                        </div>

                        <h5 className="mb-3 text-lg font-semibold text-white sm:text-xl">
                          {phase.title}
                        </h5>

                        <p className="max-w-2xl text-sm leading-7 text-[#9292A8]">
                          {phase.description}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
