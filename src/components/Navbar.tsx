"use client";

import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

const navLinks = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Skills", href: "#skills" },
    { name: "Projects", href: "#projects" },
    { name: "Contact", href: "#contact" },
];

export default function Navbar() {
    const [menuOpen, setMenuOpen] = useState(false);

    useEffect(() => {
        document.body.style.overflow = menuOpen ? "hidden" : "";

        return () => {
            document.body.style.overflow = "";
        };
    }, [menuOpen]);

    return (
        <header className="fixed left-0 top-0 z-50 w-full border-b border-white/10 bg-[#11111B]/80 backdrop-blur-xl">
            <nav className="container mx-auto flex h-20 items-center justify-between px-4 sm:px-6">

                {/* Logo */}
                <a
                    href="#home"
                    onClick={() => setMenuOpen(false)}
                    className="text-2xl font-bold tracking-tight text-white"
                >
                    Dihansi W<span className="text-[#8B5CF6]">.</span>
                </a>

                {/* Desktop Navigation */}
                <div className="hidden items-center gap-8 md:flex">
                    {navLinks.map((link) => (
                        <a
                            key={link.name}
                            href={link.href}
                            className="text-sm text-[#DCE3F0]/70 transition hover:text-[#A78BFA]"
                        >
                            {link.name}
                        </a>
                    ))}
                </div>

                {/* Desktop Button */}
                <div className="hidden md:flex">
                    <a
                        href="#contact"
                        className="rounded-full bg-[#8B5CF6] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#7C3AED]"
                    >
                        Let's Talk
                    </a>
                </div>

                {/* Mobile Menu Button */}
                <button
                    type="button"
                    onClick={() => setMenuOpen(!menuOpen)}
                    className="text-[#DCE3F0] md:hidden"
                    aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
                    aria-expanded={menuOpen}
                    aria-controls="mobile-navigation"
                >
                    {menuOpen ? <X size={26} /> : <Menu size={26} />}
                </button>
            </nav>

            {/* Mobile Navigation */}
            {menuOpen && (
                <div
                    id="mobile-navigation"
                    className="max-h-[calc(100dvh-5rem)] overflow-y-auto overscroll-contain border-t border-white/10 bg-[#1C1C2B] px-6 py-6 md:hidden"
                >
                    <div className="flex flex-col gap-5">
                        {navLinks.map((link) => (
                            <a
                                key={link.name}
                                href={link.href}
                                onClick={() => setMenuOpen(false)}
                                className="text-sm text-[#DCE3F0] transition hover:text-[#A78BFA]"
                            >
                                {link.name}
                            </a>
                        ))}

                        <a
                            href="#contact"
                            onClick={() => setMenuOpen(false)}
                            className="w-fit rounded-full bg-[#8B5CF6] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#7C3AED]"
                        >
                            Let's Talk
                        </a>
                    </div>
                </div>
            )}
        </header>
    );
}
