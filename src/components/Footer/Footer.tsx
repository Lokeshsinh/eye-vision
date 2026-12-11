
import React, { useEffect, useState } from "react";
import {
    ArrowUpRight,
    ShieldCheck,
    ArrowUp
} from "lucide-react";
import { useLocation, useNavigate } from "react-router-dom";
import footer from "../../assets/footer/footer.png";

const routes = [
    { name: "Platform", id: "platform", type: "section" },
    { name: "Phases", path: "/phase", type: "page" },
    { name: "Compare", id: "compare", type: "section" },
    { name: "Industries", id: "industries", type: "section" },
    { name: "Responsible use", id: "responsible-use", type: "section" },
];

const Footer: React.FC = () => {

    const navigate = useNavigate();
    const location = useLocation();

    const [showScrollTop, setShowScrollTop] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setShowScrollTop(window.scrollY > 300);
        };

        window.addEventListener("scroll", handleScroll);

        return () => {
            window.removeEventListener("scroll", handleScroll);
        };
    }, []);

    const scrollToTop = () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth",
        });
    };

    // Scroll when hash changes
    useEffect(() => {
        if (!location.hash) return;

        const id = location.hash.replace("#", "");

        const frame = requestAnimationFrame(() => {
            document.getElementById(id)?.scrollIntoView({
                behavior: "smooth",
                block: "start",
            });
        });

        return () => cancelAnimationFrame(frame);
    }, [location.pathname, location.hash]);

    // Section Navigation
    const handleSectionClick = (id: string) => {

        if (location.pathname !== "/") {
            navigate(`/#${id}`);
        } else {
            navigate(`/#${id}`);

            document.getElementById(id)?.scrollIntoView({
                behavior: "smooth",
                block: "start",
            });
        }
    };

    // Page Navigation
    const handlePageClick = (path: string) => {
        navigate(path);
        window.scrollTo({
            top: 0,
            behavior: "smooth",
        });
    };

    return (
        <footer className="overflow-hidden bg-[#3B454E] text-white">

            {/* Main Footer */}
            <div className="mx-auto px-6 pb-12 pt-16 sm:px-10 lg:px-16">

                {/* Top Section */}
                <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:gap-30">

                    {/* Brand */}
                    <div className="space-y-6">

                        <button
                            onClick={() => navigate("/")}
                            className="inline-flex items-center"
                        >
                            <img
                                src={footer}
                                alt="EyeVision Logo"
                                className="h-auto w-40 object-contain"
                            />
                        </button>

                        <h2 className="font-['Orbitron'] text-[2rem] font-bold leading-tight tracking-tight sm:text-[2.2rem]">
                            See Beyond Surveillance.
                            <span className="block text-white/50">
                                Move Towards Intelligence.
                            </span>
                        </h2>

                        <p className="text-sm leading-7 text-white/60 sm:text-base">
                            Transforming conventional CCTV infrastructure into
                            intelligent monitoring, tracking, and security
                            management systems powered by computer vision.
                        </p>

                    </div>

                    {/* Navigation */}
                    <div className="grid grid-cols-2 gap-8 sm:gap-12 md:pt-4">

                        {/* Explore */}
                        <div>
                            <p className="mb-7 text-xs font-semibold uppercase tracking-[0.2em] text-white/40">
                                Explore
                            </p>

                            <ul className="space-y-5">
                                {routes.map((route) => (
                                    <li key={route.name}>
                                        <button
                                            onClick={() =>
                                                route.type === "page"
                                                    ? handlePageClick(route.path!)
                                                    : handleSectionClick(route.id!)
                                            }
                                            className="group inline-flex cursor-pointer items-center gap-2 text-left text-sm text-white/75 transition-colors duration-300 hover:text-white sm:text-base"
                                        >
                                            <span className="relative">
                                                {route.name}

                                                <span className="absolute -bottom-1 left-0 h-px w-0 bg-white transition-all duration-300 group-hover:w-full" />
                                            </span>

                                            <ArrowUpRight
                                                size={14}
                                                className="translate-x-[-4px] translate-y-1 opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:translate-y-0 group-hover:opacity-100"
                                            />
                                        </button>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Platform */}
                        <div>
                            <p className="mb-7 text-xs font-semibold uppercase tracking-[0.2em] text-white/40">
                                Platform
                            </p>

                            <ul className="space-y-5 text-sm text-white/75 sm:text-base">
                                {[
                                    "Smart Attendance",
                                    "Retro Tracking",
                                    "IntelTrace",
                                    "Computer Vision",
                                ].map((item) => (
                                    <li
                                        key={item}
                                        className="cursor-default transition-colors duration-300 hover:text-white"
                                    >
                                        {item}
                                    </li>
                                ))}
                            </ul>
                        </div>

                    </div>
                </div>

                {/* Divider */}
                <div className="my-12 border-t border-white/15 sm:my-14" />

                {/* Bottom Section */}
                <div className="flex w-full flex-col justify-between gap-7 md:flex-row md:items-center">

                    {/* Brand */}
                    <div className="flex items-center gap-3">

                        <div className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 transition-all duration-300 hover:rotate-12 hover:scale-110 hover:border-white hover:bg-white/10">
                            <ShieldCheck
                                size={19}
                                className="text-white/80"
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

                    {/* Copyright */}
                    <p className="text-xs text-white/45">
                        © {new Date().getFullYear()} EyeVision. All rights reserved.
                    </p>

                </div>

            </div>
            {showScrollTop && (
                <button
                    onClick={scrollToTop}
                    aria-label="Scroll to top"
                    className="fixed bottom-6 right-6 z-50 flex h-12 w-12 items-center justify-center rounded-full bg-white text-[#060A30] shadow-lg transition-all duration-300 hover:-translate-y-1 hover:bg-[#3B454E] hover:text-white cursor-pointer"
                >
                    <ArrowUp size={24} />
                </button>
            )}
        </footer>
    );
};

export default Footer;
