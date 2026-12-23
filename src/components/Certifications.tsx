
import {
  Award,
  BookOpen,
  BrainCircuit,
  Code2,
  ShieldCheck,
  Trophy,
} from "lucide-react";

const certifications = [
  {
    title: "Python for Beginners",
    issuer: "University of Moratuwa",
    icon: Code2,
  },
  {
    title: "AI/ML Engineer – Stage 1",
    issuer: "SLIIT",
    icon: BrainCircuit,
  },
  {
    title: "AI Fundamentals",
    issuer: "LEARN",
    icon: BookOpen,
  },
  {
    title: "AI & Machine Learning Research Fundamentals",
    issuer: "QrioMatrix Technologies / Qcerty",
    icon: BrainCircuit,
  },
  {
    title: "Software Quality Assurance",
    issuer: "University of Moratuwa",
    icon: ShieldCheck,
  },
  {
    title: "Software Testing",
    issuer: "Simplilearn",
    icon: ShieldCheck,
  },
];

const achievements = [
  {
    title: "Dean's List",
    description:
      "Recognized for Outstanding Academic Performance in Semester 1, Level 100 (2023).",
    icon: Award,
  },
  {
    title: "UWU Expo 2025",
    description:
      "Recognition for the AR Navigation System project.",
    icon: Trophy,
  },
];

export default function Certifications() {
  return (
    <section id="certifications" className="bg-[#151522] py-24">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">

        {/* Heading */}
        <div className="mb-16 text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-purple-400">
            Recognition
          </p>
          <h2 className="text-3xl font-bold text-white sm:text-4xl">
            Certifications &{" "}
            <span className="gradient-text">Achievements</span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-gray-400">
            Professional learning, certifications, and academic achievements.
          </p>
        </div>

        {/* Certifications */}
        <div className="mb-16">
          <h3 className="mb-7 flex items-center gap-3 text-xl font-bold text-white">
            <BookOpen className="text-purple-400" size={23} />
            Certifications
          </h3>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {certifications.map((cert) => {
              const Icon = cert.icon;

              return (
                <div
                  key={cert.title}
                  className="glass rounded-2xl border border-purple-400/10 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-purple-400/30"
                >
                  <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-purple-500/10 text-purple-400">
                    <Icon size={24} />
                  </div>

                  <h4 className="font-semibold leading-relaxed text-white">
                    {cert.title}
                  </h4>

                  <p className="mt-2 text-sm text-gray-400">
                    {cert.issuer}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Achievements */}
        <div>
          <h3 className="mb-7 flex items-center gap-3 text-xl font-bold text-white">
            <Trophy className="text-purple-400" size={23} />
            Achievements
          </h3>

          <div className="grid gap-5 md:grid-cols-2">
            {achievements.map((achievement) => {
              const Icon = achievement.icon;

              return (
                <div
                  key={achievement.title}
                  className="glass flex gap-5 rounded-2xl border border-purple-400/10 p-6 transition-all duration-300 hover:border-purple-400/30 sm:p-8"
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-purple-500/10 text-purple-400">
                    <Icon size={24} />
                  </div>

                  <div>
                    <h4 className="font-bold text-white">
                      {achievement.title}
                    </h4>
                    <p className="mt-2 text-sm leading-relaxed text-gray-400">
                      {achievement.description}
                    </p>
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
