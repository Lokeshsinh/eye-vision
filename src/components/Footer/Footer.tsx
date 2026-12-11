
import React from "react";
import {
    ArrowUpRight,
    ShieldCheck,
    MoveUp,
} from "lucide-react";
import footer from '../../assets/footer/footer.png'

const routes = [
    "Platform",
    "Phases",
    "Compare",
    "Industries",
    "Responsible use",
];


const Footer: React.FC = () => {
    return (
        <footer className="bg-[#3B454E] text-white overflow-hidden">

            {/* Main Footer */}
            <div className="mx-auto px-6 sm:px-10 lg:px-16 pt-16 pb-12">

                {/* Top Section */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-20 lg:gap-30">

                    {/* Brand */}
                    <div className="space-y-6">

                        {/* Replace with your logo */}
                        <a href="/" className="inline-flex items-center">
                            <img
                                src={footer}
                                alt="EyeVision Logo"
                                className="w-40 h-auto object-contain"
                            />
                        </a>

                        <h2 className="text-[2.2rem] font-bold tracking-tight leading-tight font-['Orbitron']">
                            See Beyond Surveillance.
                            <span className="block text-white/50 font-['Orbitron']">
                                Move Towards Intelligence.
                            </span>
                        </h2>

                        <p className="text-sm sm:text-base text-white/60 leading-7">
                            Transforming conventional CCTV infrastructure into
                            intelligent monitoring, tracking, and security
                            management systems powered by computer vision.
                        </p>

                        {/* <a
                            href="#contact"
                            className="group inline-flex items-center gap-3 bg-white text-[#3B454E] px-5 py-3 rounded-full text-sm font-semibold hover:bg-[#D9E0E5] transition-all duration-300"
                        >
                            Let's Connect
                            <span className="w-7 h-7 rounded-full bg-[#3B454E] text-white flex items-center justify-center group-hover:rotate-45 transition-transform duration-300">
                                <ArrowUpRight size={16} />
                            </span>
                        </a> */}

                    </div>

                    {/* Navigation */}
                    <div className="grid grid-cols-2 gap-8 sm:gap-12 md:pt-4">

                        <div>
                            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/40 mb-7">
                                Explore
                            </p>

                            <ul className="space-y-5">
                                {routes.map((route) => (
                                    <li key={route}>
                                        <a
                                            href={`#${route.toLowerCase().replace(/\s+/g, "-")}`}
                                            className="group inline-flex items-center gap-2 text-sm sm:text-base text-white/75 hover:text-white transition-colors duration-300"
                                        >
                                            <span className="relative">
                                                {route}
                                                <span className="absolute left-0 -bottom-1 w-0 h-px bg-white transition-all duration-300 group-hover:w-full" />
                                            </span>

                                            <ArrowUpRight
                                                size={14}
                                                className="opacity-0 -translate-x-1 translate-y-1 group-hover:opacity-100 group-hover:translate-x-0 group-hover:translate-y-0 transition-all duration-300"
                                            />
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Information */}
                        <div>
                            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/40 mb-7">
                                Platform
                            </p>

                            <ul className="space-y-5 text-sm sm:text-base text-white/75">
                                <li className="hover:text-white transition-colors">
                                    Smart Attendance
                                </li>
                                <li className="hover:text-white transition-colors">
                                    Retro Tracking
                                </li>
                                <li className="hover:text-white transition-colors">
                                    IntelTrace
                                </li>
                                <li className="hover:text-white transition-colors">
                                    Computer Vision
                                </li>
                            </ul>
                        </div>

                    </div>
                </div>

                {/* Divider */}
                <div className="border-t border-white/15 my-14" />

                {/* Bottom Section */}

                <div className="flex w-full flex-col justify-between gap-8 md:flex-row md:items-center">

                    {/* Brand */}
                    <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 transition-all duration-300 hover:rotate-12 hover:scale-110 hover:border-white hover:bg-white/10">
                            <ShieldCheck
                                size={19}
                                className="text-white/80 transition-colors duration-300 hover:text-white"
                            />
                        </div>

                        <div>
                            <p className="text-sm font-medium">
                                EyeVision Intelligence
                            </p>
                            <p className="mt-1 text-xs text-white/45">
                                Powered by Computer Vision
                            </p>
                        </div>
                    </div>

                    {/* Social Links */}
                    <div className="flex items-center gap-3">
                        {[
                            { name: "in", href: "#", label: "LinkedIn" },
                            { name: "ig", href: "#", label: "Instagram" },
                            { name: "f", href: "#", label: "Facebook" },
                            { name: "gh", href: "#", label: "GitHub" },
                        ].map((social) => (
                            <a
                                key={social.name}
                                href={social.href}
                                aria-label={social.label}
                                className="group flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-sm font-semibold text-white/80 transition-all duration-300 ease-out hover:-translate-y-2 hover:scale-110 hover:border-white hover:bg-white hover:text-[#3B454E] hover:shadow-[0_8px_25px_rgba(255,255,255,0.15)] active:scale-95"
                            >
                                <span className="transition-transform duration-300 group-hover:rotate-6">
                                    {social.name}
                                </span>
                            </a>
                        ))}
                    </div>
                    <p className="text-xs text-white/45">
                        © {new Date().getFullYear()} EyeVision. All rights reserved.
                    </p>

                </div>

            </div>

            {/* Back to Top */}
            {/* <a
                href="#top"
                aria-label="Back to top"
                className="fixed bottom-6 right-6 z-40 w-11 h-11 rounded-full bg-white text-[#3B454E] flex items-center justify-center shadow-lg hover:-translate-y-1 transition-transform duration-300"
            >
                <MoveUp size={19} />
            </a> */}

        </footer>
    );
};

export default Footer;
