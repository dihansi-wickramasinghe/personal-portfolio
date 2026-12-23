
import Image from "next/image";
import {
    UserRound,
    GraduationCap,
    Building2,
    Mail,
    Phone,
} from "lucide-react";

const highlights = [
    {
        icon: UserRound,
        title: "Name",
        description: "Dihansi Wickramasinghe",
    },
    {
        icon: GraduationCap,
        title: "Degree",
        description: "BSc (Hons) Computer Science and Technology",
    },
    {
        icon: Building2,
        title: "University",
        description: "Uva Wellassa University of Sri Lanka",
    },
    {
        icon: Mail,
        title: "Email",
        description: "dihansiwickramasinghe@gmail.com",
    },
    {
        icon: Phone,
        title: "Phone",
        description: "+94 70 695 8110",
    },
];

export default function About() {
    return (
        <section id="about" className="bg-[#151522] py-24">
            <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">

                {/* Section Heading */}
                <div className="mb-16 text-center">
                    <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-[#A78BFA]">
                        Get to know me
                    </p>

                    <h2 className="text-4xl font-bold text-[#F8FAFC] sm:text-5xl">
                        About <span className="gradient-text">Me</span>
                    </h2>

                    <div className="mx-auto mt-5 h-1 w-20 rounded-full bg-[#8B5CF6]" />
                </div>

                {/* Main Content */}
                <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-16">

                    {/* Left Column - Profile and About */}
                    <div className="flex flex-col">

                        {/* Creative Profile Image */}
                        <div className="mb-14 flex justify-center">
                            <div className="group relative">

                                {/* Outer Decorative Frame */}
                                <div className="absolute -inset-4 rotate-6 rounded-[2rem] border border-[#A78BFA]/30 transition duration-500 group-hover:rotate-3" />

                                {/* Inner Decorative Frame */}
                                <div className="absolute -inset-2 -rotate-3 rounded-[2rem] border border-[#8B5CF6]/40 transition duration-500 group-hover:rotate-0" />

                                {/* Background Glow */}
                                <div className="absolute -inset-6 rounded-[2.5rem] bg-[#8B5CF6]/10 blur-2xl transition duration-500 group-hover:bg-[#8B5CF6]/20" />

                                {/* Main Image */}
                                <div className="relative h-[320px] w-[270px] overflow-hidden rounded-[1.5rem] border-2 border-[#A78BFA]/50 bg-[#1E1B35] shadow-[0_15px_50px_rgba(139,92,246,0.25)] transition duration-500 group-hover:-translate-y-2 group-hover:shadow-[0_25px_60px_rgba(139,92,246,0.35)]">

                                    <Image
                                        src="/about.jpg"
                                        alt="Dihansi Wickramasinghe"
                                        fill
                                        priority
                                        sizes="270px"
                                        className="object-cover object-center transition duration-700 group-hover:scale-105"
                                    />

                                    {/* Bottom Gradient */}
                                    <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#11111B]/60 to-transparent" />
                                </div>

                                {/* Decorative Dots */}
                                <div className="absolute -right-7 -top-5 h-4 w-4 rounded-full bg-[#A78BFA] shadow-[0_0_15px_#A78BFA]" />

                                <div className="absolute -bottom-3 -left-7 h-3 w-3 rounded-full bg-[#8B5CF6] shadow-[0_0_15px_#8B5CF6]" />

                            </div>
                        </div>

                        {/* About Introduction */}
                        <div className="w-full">

                            {/* About Heading - Left Aligned */}
                            <h3 className="mb-6 text-left text-2xl font-semibold leading-relaxed text-[#DCE3F0] sm:text-3xl">
                                Driven by curiosity, creativity, and a passion for{" "}
                                <span className="text-[#A78BFA]">
                                    technology.
                                </span>
                            </h3>

                            {/* About Description - Justified */}
                            <p className="text-justify text-base leading-8 text-[#9292A8]">
                                Hi, I'm Dihansi, a Computer Science and Technology
                                undergraduate at Uva Wellassa University of Sri Lanka
                                with a passion for Software Engineering. I enjoy
                                developing practical digital solutions, exploring
                                modern web technologies, and solving real-world
                                problems. I'm committed to continuous learning,
                                strengthening my technical skills, and growing through
                                collaborative projects and new challenges.
                            </p>

                        </div>
                    </div>

                    {/* Right Column - Personal Information */}
                    <div className="w-full">

                        <div className="glass rounded-2xl border border-white/10 p-6 sm:p-8">

                            {/* Card Heading */}
                            <div className="mb-8">
                                <p className="mb-2 text-sm font-semibold uppercase tracking-[0.2em] text-[#A78BFA]">
                                    Quick Overview
                                </p>

                                <h3 className="text-2xl font-bold text-[#F8FAFC]">
                                    Personal Information
                                </h3>

                                <div className="mt-4 h-1 w-14 rounded-full bg-[#8B5CF6]" />
                            </div>

                            {/* Information Items */}
                            <div className="space-y-7">

                                {highlights.map((item) => {
                                    const Icon = item.icon;

                                    return (
                                        <div
                                            key={item.title}
                                            className="group flex items-start gap-4"
                                        >

                                            {/* Icon */}
                                            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#8B5CF6]/20 bg-[#8B5CF6]/10 text-[#A78BFA] transition duration-300 group-hover:border-[#8B5CF6] group-hover:bg-[#8B5CF6] group-hover:text-white">

                                                <Icon
                                                    size={20}
                                                    strokeWidth={1.8}
                                                />

                                            </div>

                                            {/* Information */}
                                            <div className="min-w-0 flex-1">

                                                <h4 className="mb-1 text-sm font-semibold text-[#F8FAFC]">
                                                    {item.title}
                                                </h4>

                                                <p className="break-words text-sm leading-6 text-[#9292A8]">
                                                    {item.description}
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
