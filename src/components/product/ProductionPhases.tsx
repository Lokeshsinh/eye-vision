
"use client";

import { useRef } from "react";
import {
    Users,
    History,
    BellRing,
    ChevronLeft,
    ChevronRight,
} from "lucide-react";
import { motion } from 'motion/react'

const phases = [
    {
        id: "01",
        label: "Phase 1 · Attendance",
        title: "Know who is",
        highlight: "present.",
        description:
            "Automate workforce attendance through camera-based employee identification and HRM integration.",
        icon: Users,
        duration: "1–2 WEEKS",
    },
    {
        id: "02",
        label: "Phase 2 · Retro Tracking",
        title: "Know where someone",
        highlight: "has been.",
        description:
            "Upload a photograph, search historical CCTV recordings, and trace an individual's appearances across cameras.",
        icon: History,
        duration: "2–3 WEEKS",
    },
    {
        id: "03",
        label: "Phase 3 · IntelTrace",
        title: "Know who requires",
        highlight: "attention.",
        description:
            "Identify unknown individuals, monitor watchlists, track repeated appearances, and automatically alert management.",
        icon: BellRing,
        duration: "3–4 WEEKS",
    },
];

export default function ProductionPhases() {

    const scrollRef = useRef<HTMLDivElement>(null);

    const handleScroll = (direction: "left" | "right") => {
        if (!scrollRef.current) return;

        const card = scrollRef.current.querySelector("article");
        const cardWidth = card?.getBoundingClientRect().width ?? 500;
        const gap = 20;

        scrollRef.current.scrollBy({
            left:
                direction === "right"
                    ? cardWidth + gap
                    : -(cardWidth + gap),
            behavior: "smooth",
        });
    };


    return (
        <section className="w-full overflow-hidden py-20 lg:py-28">

            <div className="mx-auto grid w-full grid-cols-1 gap-12 px-6 lg:grid-cols-[0.75fr_2fr] lg:gap-12 lg:px-20 xl:px-20">

                {/* LEFT CONTENT */}

                <div className="flex flex-col justify-center">
                    <motion.h2
                        initial={{ x: -30, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        transition={{ duration: 1.2 }} className="max-w-[500px] text-5xl font-medium leading-[1.08] tracking-[-2.5px] text-[#3B454E] md:text-6xl  font-['Orbitron']">
                        From Idea
                        <br />
                        to Production
                    </motion.h2>

                    {/* NAVIGATION */}

                    <div className="mt-12 flex items-center gap-3">

                        <button
                            onClick={() => handleScroll("left")}
                            aria-label="Previous phase"
                            className="flex h-12 w-12 items-center justify-center rounded-full bg-[#3B454E] text-white shadow-md transition-all duration-300 hover:scale-105 hover:bg-[#29333B] 
                            active:scale-95 cursor-pointer"
                        >
                            <ChevronLeft size={22} />
                        </button>

                        <button
                            onClick={() => handleScroll("right")}
                            aria-label="Next phase"
                            className="flex h-12 w-12 items-center justify-center rounded-full border border-gray-200 bg-white text-[#3B454E] shadow-sm transition-all duration-300 hover:scale-105 hover:bg-gray-100 
                            active:scale-95 cursor-pointer"
                        >
                            <ChevronRight size={22} />
                        </button>

                    </div>
                </div>

                {/* RIGHT PHASE CARDS */}

                <div className="overflow-hidden">

                    <div
                        ref={scrollRef}
                        className="flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth pb-5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
                    >

                        {phases.map((phase) => {
                            const Icon = phase.icon;

                            return (
                                <motion.article
                                    initial={{ opacity: 0, y: 40, scale: 0.96 }}
                                    whileInView={{ opacity: 1, y: 0, scale: 1 }}
                                    viewport={{ once: true, amount: 0.2 }}
                                    transition={{
                                        duration: 0.7,
                                        ease: [0.22, 1, 0.36, 1],
                                    }}
                                    key={phase.id}
                                    className="group relative flex w-[400px] min-w-[500px] min-h-[460px] snap-start flex-col overflow-hidden rounded-[28px] border border-gray-100 bg-white p-7 transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_20px_45px_rgba(59,69,78,0.12)]"
                                >

                                    {/* ICON */}

                                    <div className="relative mb-14 w-fit">

                                        <div className="absolute inset-0 scale-150 rounded-2xl bg-[#772D35]/20 blur-2xl transition-all duration-500 group-hover:bg-[#772D35]/35" />

                                        <div className="relative flex h-14 w-14 items-center justify-center rounded-xl bg-[#3B454E] text-white shadow-lg transition-transform duration-500 group-hover:scale-110
                                         shadow-[0_8px_25px_rgba(59,69,78,0.35)]">
                                            <Icon size={25} strokeWidth={1.8} />
                                        </div>

                                    </div>

                                    <p className="mb-5 text-sm font-medium text-[#777D83]">
                                        {phase.label}
                                    </p>
                                    <h3 className="mb-5 text-[30px] font-medium leading-[1.2] tracking-tight text-[#252B30]">
                                        {phase.title}{" "}
                                        <span className="text-[#3B454E]">
                                            {phase.highlight}
                                        </span>
                                    </h3>
                                    <p className="max-w-[390px] text-[1rem] leading-7 text-[#858A90]">
                                        {phase.description}
                                    </p>
                                    <div className="mt-auto flex items-end justify-between gap-2 pt-10">
                                        <div className="flex items-center font-medium tracking-[-3px]">
                                            <span className="text-[44px] leading-none text-[#858A90]">
                                                {phase.id}
                                            </span>

                                            <span className="text-[36px] leading-none text-gray-100">
                                                /03
                                            </span>
                                        </div>

                                    </div>

                                </motion.article>
                            );
                        })}

                    </div>
                </div>

            </div>
        </section>
    );
}
