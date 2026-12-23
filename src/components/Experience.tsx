
import { BriefcaseBusiness, Building2, CalendarDays, MapPin } from "lucide-react";

export default function Experience() {
  return (
    <section id="experience" className="bg-[#151522] py-24">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">

        {/* Section Heading */}
        <div className="mb-16 text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-purple-400">
            My Journey
          </p>
          <h2 className="text-3xl font-bold text-white sm:text-4xl">
            Work <span className="gradient-text">Experience</span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-gray-400">
            My professional experience and practical exposure.
          </p>
        </div>

        {/* Experience Card */}
        <div className="mx-auto max-w-3xl">
          <div className="glass rounded-2xl border border-purple-400/10 p-6 transition-all duration-300 hover:border-purple-400/30 sm:p-8">

            <div className="flex flex-col gap-5 sm:flex-row sm:items-start">

              {/* Icon */}
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-purple-500/10 text-purple-400">
                <BriefcaseBusiness size={28} />
              </div>

              {/* Details */}
              <div className="flex-1">
                <h3 className="text-xl font-bold text-white">
                  Banking Intern (Trainee)
                </h3>

                <div className="mt-2 flex items-center gap-2 text-purple-300">
                  <Building2 size={17} />
                  <span className="font-medium">
                    Regional Development Bank (RDB)
                  </span>
                </div>

                <div className="mt-4 flex flex-col gap-2 text-sm text-gray-400 sm:flex-row sm:flex-wrap sm:gap-5">
                  <div className="flex items-center gap-2">
                    <MapPin size={16} />
                    Ratnapura, Sri Lanka
                  </div>

                  <div className="flex items-center gap-2">
                    <CalendarDays size={16} />
                    6 Months · November 2023
                  </div>
                </div>

                <div className="my-6 h-px bg-white/10" />

                <h4 className="mb-3 font-semibold text-white">
                  Key Responsibilities
                </h4>

                <ul className="space-y-3 text-sm leading-relaxed text-gray-400">
                  <li className="flex gap-3">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-purple-400" />
                    Assisted with banking documentation and administrative operations.
                  </li>
                  <li className="flex gap-3">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-purple-400" />
                    Supported data entry, record maintenance, and customer service activities.
                  </li>
                </ul>

                <div className="mt-6 flex flex-wrap gap-2">
                  {["Documentation", "Data Entry", "Administration", "Customer Service"].map((skill) => (
                    <span
                      key={skill}
                      className="rounded-full border border-purple-400/20 bg-purple-500/10 px-3 py-1.5 text-xs text-purple-300"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
