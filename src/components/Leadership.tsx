
import {
  Users,
  Newspaper,
  HeartHandshake,
  Code2,
  Trophy,
} from "lucide-react";

const activities = [
  {
    title: "Editorial Member",
    organization: "IEEE Computer Society",
    institution: "Uva Wellassa University",
    description:
      "Involved in university-level professional society activities as an editorial member.",
    icon: Newspaper,
    category: "University Society",
  },
  {
    title: "Member",
    organization: "Rotaract Club",
    institution: "Uva Wellassa University",
    description:
      "Participated in university club activities and collaborative initiatives.",
    icon: HeartHandshake,
    category: "Community & Service",
  },
  {
    title: "Member",
    organization: "MS Club",
    institution: "Uva Wellassa University",
    description:
      "Involved in university club activities and student engagement.",
    icon: Code2,
    category: "University Club",
  },
];

export default function Leadership() {
  return (
    <section id="leadership" className="bg-[#11111B] py-24">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">

        {/* Section Heading */}
        <div className="mb-16 text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-purple-400">
            Beyond Academics
          </p>

          <h2 className="text-3xl font-bold text-white sm:text-4xl">
            Leadership &{" "}
            <span className="gradient-text">Activities</span>
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-gray-400">
            My involvement in university societies, clubs, and extracurricular activities.
          </p>
        </div>

        {/* Activities Grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-2">
          {activities.map((activity) => {
            const Icon = activity.icon;

            return (
              <div
                key={activity.organization}
                className="glass group rounded-2xl border border-purple-400/10 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-purple-400/30 sm:p-8"
              >
                <div className="flex items-start gap-5">
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-purple-500/10 text-purple-400 transition-colors group-hover:bg-purple-500/20">
                    <Icon size={26} />
                  </div>

                  <div className="min-w-0 flex-1">
                    <span className="text-xs font-medium uppercase tracking-wider text-purple-400">
                      {activity.category}
                    </span>

                    <h3 className="mt-2 text-xl font-bold text-white">
                      {activity.title}
                    </h3>

                    <p className="mt-1 font-medium text-purple-300">
                      {activity.organization}
                    </p>

                    <p className="mt-1 text-sm text-gray-500">
                      {activity.institution}
                    </p>
                  </div>
                </div>

                <p className="mt-6 text-sm leading-relaxed text-gray-400">
                  {activity.description}
                </p>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
