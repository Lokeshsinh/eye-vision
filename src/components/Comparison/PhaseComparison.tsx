
import { motion } from "motion/react";
import type { ElementType } from "react";
import { useRef } from "react";
import EyeVisionCamera from '../product/EyeVisionCamera'
import {
    Check,
    Minus,
    Camera,
    Users,
    Building2,
    Image,
    Search,
    Network,
    UserRoundX,
    ShieldCheck,
    Repeat2,
    BellRing,
} from "lucide-react";


type Feature = {
    title: string;
    icon: ElementType;
    values: [string, string, string];
};

type Phase = {
    number: string;
    title: string;
    subtitle: string;
    description: string;
};

const features: Feature[] = [
    {
        title: "Camera integration",
        icon: Camera,
        values: ["Yes", "Yes", "Yes"],
    },
    {
        title: "Employee identification",
        icon: Users,
        values: ["Yes", "Search-based", "Configured"],
    },
    {
        title: "HRM integration",
        icon: Building2,
        values: ["Yes", "Not primary", "Not primary"],
    },
    {
        title: "Photograph upload",
        icon: Image,
        values: ["Not primary", "Yes", "Supported workflows"],
    },
    {
        title: "Historical video search",
        icon: Search,
        values: ["Not primary", "Yes", "Event history"],
    },
    {
        title: "Multi-camera tracking",
        icon: Network,
        values: ["Not primary", "Yes", "Yes"],
    },
    {
        title: "Unknown-person detection",
        icon: UserRoundX,
        values: ["Not primary", "Search-based", "Yes"],
    },
    {
        title: "Watchlist monitoring",
        icon: ShieldCheck,
        values: ["Not primary", "Search-based investigation", "Yes"],
    },
    {
        title: "Repeated appearance analysis",
        icon: Repeat2,
        values: ["Not primary", "Historical search", "Yes"],
    },
    {
        title: "Management alerts",
        icon: BellRing,
        values: [
            "Attendance workflows",
            "Investigation workflows",
            "Intelligent alerts",
        ],
    },
];

const phases: Phase[] = [
    {
        number: "01",
        title: "Attendance",
        subtitle: "Workforce Intelligence",
        description: "Automated employee attendance and HRM integration.",
    },
    {
        number: "02",
        title: "Retro Tracking",
        subtitle: "Historical Intelligence",
        description: "Search and investigate people across recorded footage.",
    },
    {
        number: "03",
        title: "IntelTrace",
        subtitle: "Advanced Intelligence",
        description: "Intelligent identification, tracking and monitoring.",
    },
];

function Status({ value }: { value: string }) {
    if (value === "Yes") {
        return (
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#3B454E] text-white shadow-sm">
                <Check size={15} strokeWidth={2.5} />
            </span>
        );
    }

    if (value === "Not primary") {
        return (
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-gray-100 text-gray-400">
                <Minus size={15} />
            </span>
        );
    }

    return (
        <span className="max-w-[140px] text-center text-xs font-medium leading-5 text-[#3B454E] sm:text-sm">
            {value}
        </span>
    );
}


export default function PhaseComparison() {
    const sectionRef = useRef<HTMLElement>(null);

    return (
        <section  ref={sectionRef} className="relative w-full overflow-hidden bg-white px-4 py-20 sm:px-8 sm:py-28 lg:px-25">
            <EyeVisionCamera sectionRef={sectionRef} />
            <div className="pointer-events-none absolute -left-32 top-20 h-80 w-80 rounded-full bg-[#3B454E]/[0.07] blur-[100px]" />
            <div className="pointer-events-none absolute -right-32 bottom-10 h-80 w-80 rounded-full bg-[#3B454E]/[0.06] blur-[100px]" />
            <div className="relative z-10 mx-auto max-w-[1450px]">
                <motion.div
                    initial={{ opacity: 0, y: 45 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: false, amount: 0.3 }}
                    transition={{ duration: 0.8 }}
                    className="mx-auto mb-16 w-full text-center"
                >
                    <span className="inline-flex items-center gap-2 rounded-full border border-[#3B454E]/20 bg-[#3B454E]/[0.05] px-5 py-2 font-['Orbitron'] text-[10px] tracking-[0.25em] text-[#3B454E] sm:text-xs">
                        <span className="h-2 w-2 rounded-full bg-[#3B454E]" />
                        COMPARE
                    </span>

                    <h2 className="mt-7 font-['Orbitron'] text-3xl font-bold leading-tight text-[#3B454E] sm:text-4xl lg:text-6xl">
                        Three phases,
                        <span className="block text-[#3B454E]">
                            one intelligent platform.
                        </span>
                    </h2>

                    <p className="mx-auto mt-6 max-w-2xl text-sm leading-7 text-[#697782] text-[1rem]">
                        From automated attendance to advanced visual intelligence,
                        explore how each phase expands your surveillance capabilities.
                    </p>
                </motion.div>

                {/* PHASE CARDS */}

                <div className="mb-8 grid grid-cols-1 gap-5 sm:grid-cols-3">

                    {phases.map((phase, index) => (
                        <motion.div
                            key={phase.number}
                            initial={{ opacity: 0, y: 45 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: false, amount: 0.2 }}
                            transition={{
                                duration: 0.7,
                                delay: index * 0.15,
                            }}
                            whileHover={{ y: -7 }}
                            className="group relative flex min-h-[230px] flex-col overflow-hidden rounded-2xl border border-[#3B454E]/20 bg-white p-6 shadow-[0_8px_30px_rgba(59,69,78,0.05)] transition-all duration-500 hover:border-[#3B454E] hover:bg-[#3B454E]"
                        >
                            {/* Glow */}

                            <div className="pointer-events-none absolute -right-10 -top-10 h-36 w-36 rounded-full bg-[#3B454E]/10 blur-3xl transition-all duration-500 group-hover:bg-white/20" />

                            {/* Card top */}

                            <div className="relative z-10 flex items-center justify-between">
                                <span className="font-['Orbitron'] text-xs tracking-widest text-[#697782] transition-colors group-hover:text-white/60">
                                    / PHASE {phase.number}
                                </span>

                                <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#3B454E]/20 font-['Orbitron'] text-xs text-[#3B454E] transition-colors group-hover:border-white/30 group-hover:text-white">
                                    {phase.number}
                                </span>
                            </div>

                            {/* Card content */}

                            <div className="relative z-10 mt-auto pt-9">
                                <h3 className="font-['Orbitron'] text-xl font-bold text-[#151B20] transition-colors group-hover:text-white sm:text-2xl">
                                    {phase.title}
                                </h3>

                                <p className="mt-2 text-xs font-semibold uppercase tracking-[0.15em] text-[#3B454E] transition-colors group-hover:text-white/70">
                                    {phase.subtitle}
                                </p>

                                <p className="mt-4 text-sm leading-6 text-[#697782] transition-colors group-hover:text-white/70">
                                    {phase.description}
                                </p>
                            </div>

                            {/* Bottom hover line */}

                            <div className="absolute bottom-0 left-0 h-1 w-0 bg-white transition-all duration-500 group-hover:w-full" />
                        </motion.div>
                    ))}

                </div>

                {/* COMPARISON TABLE */}

                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: false, amount: 0.1 }}
                    transition={{ duration: 0.8 }}
                    className="overflow-hidden rounded-2xl border border-[#3B454E]/20 bg-white shadow-[0_15px_50px_rgba(59,69,78,0.07)]"
                >

                    {/* Table heading */}

                    <div className="flex flex-col justify-between gap-3 border-b border-[#3B454E]/15 bg-[#3B454E]/[0.04] px-5 py-5 sm:flex-row sm:items-center sm:px-8">

                        <div>
                            <p className="font-['Orbitron'] text-sm font-bold tracking-wider text-[#3B454E]">
                                CAPABILITY MATRIX
                            </p>

                            <p className="mt-1 text-xs text-[#697782]">
                                Platform feature comparison
                            </p>
                        </div>

                        <span className="w-fit rounded-full border border-[#3B454E]/20 px-3 py-1 font-['Orbitron'] text-[10px] text-[#3B454E]">
                            10 FEATURES
                        </span>
                    </div>

                    {/* Scrollable table */}

                    <div className="overflow-x-auto">
                        <div className="min-w-[760px]">

                            {/* TABLE HEADER */}

                            <div className="grid grid-cols-[1.35fr_1fr_1fr_1fr] border-b border-[#3B454E]/20 bg-[#3B454E] text-white">

                                <div className="flex items-center px-6 py-5 font-['Orbitron'] text-xs tracking-wider">
                                    CAPABILITY
                                </div>

                                {phases.map((phase) => (
                                    <div
                                        key={phase.number}
                                        className="flex flex-col items-center justify-center border-l border-white/15 px-3 py-5 text-center"
                                    >
                                        <span className="text-[10px] tracking-widest text-white/50">
                                            PHASE {phase.number}
                                        </span>

                                        <span className="mt-2 font-['Orbitron'] text-xs font-bold sm:text-sm">
                                            {phase.title}
                                        </span>
                                    </div>
                                ))}

                            </div>

                            {/* TABLE BODY */}

                            {features.map((feature, index) => {
                                const Icon = feature.icon;

                                return (
                                    <motion.div
                                        key={feature.title}
                                        initial={{ opacity: 0, x: -25 }}
                                        whileInView={{ opacity: 1, x: 0 }}
                                        viewport={{ once: false, amount: 0.15 }}
                                        transition={{
                                            duration: 0.5,
                                            delay: (index % 5) * 0.07,
                                        }}
                                        className="group grid grid-cols-[1.35fr_1fr_1fr_1fr] border-b border-[#3B454E]/10 transition-colors duration-300 last:border-b-0 hover:bg-[#3B454E]/[0.06]"
                                    >

                                        {/* Feature name */}

                                        <div className="flex items-center gap-3 px-5 py-5 sm:px-6">

                                            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#3B454E]/[0.07] text-[#3B454E] transition-all duration-300 group-hover:bg-[#3B454E] group-hover:text-white">
                                                <Icon size={15} />
                                            </span>

                                            <span className="text-xs font-semibold text-[#151B20] sm:text-sm">
                                                {feature.title}
                                            </span>

                                        </div>

                                        {/* Phase values */}

                                        {feature.values.map((value, valueIndex) => (
                                            <div
                                                key={valueIndex}
                                                className="flex items-center justify-center border-l border-[#3B454E]/10 px-2 py-4"
                                            >
                                                <Status value={value} />
                                            </div>
                                        ))}

                                    </motion.div>
                                );
                            })}

                        </div>
                    </div>

                    {/* MOBILE SCROLL HINT */}

                    <div className="border-t border-[#3B454E]/10 bg-[#3B454E]/[0.04] px-5 py-3 text-center sm:hidden">
                        <p className="text-[11px] text-[#697782]">
                            ← Swipe horizontally to compare all phases →
                        </p>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
