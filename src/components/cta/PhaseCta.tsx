
import { motion } from "motion/react";
import {
    ArrowUpRight,
    ScanEye,
    ShieldCheck,
    Activity,
} from "lucide-react";
import EyeCta from "../animation/EyeCta";

const phases = [
    {
        number: "01",
        name: "SMART ATTENDANCE",
        icon: Activity,
    },
    {
        number: "02",
        name: "RETRO TRACKING",
        icon: ScanEye,
    },
    {
        number: "03",
        name: "INTELTRACE",
        icon: ShieldCheck,
    },
];

export default function PhaseCta() {
    return (
        <section className="relative isolate overflow-hidden bg-white px-5 py-20 sm:px-8 lg:py-28">

            {/* Background grid */}
            <div
                className="pointer-events-none absolute inset-0 -z-10 opacity-[0.035]"
                style={{
                    backgroundImage:
                        "linear-gradient(#3B454E 1px, transparent 1px), linear-gradient(90deg, #3B454E 1px, transparent 1px)",
                    backgroundSize: "45px 45px",
                }}
            />

            {/* Background circles */}
            <div className="pointer-events-none absolute -right-40 top-0 -z-10 h-[450px] w-[450px] rounded-full border border-[#3B454E]/10" />

            <div className="mx-auto max-w-7xl">

                <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-2 lg:gap-10">

                    {/* LEFT CONTENT */}
                    <motion.div
                        initial={{ opacity: 0, x: -35 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="flex flex-col items-start"
                    >

                        {/* Label */}
                        <div className="mb-7 flex items-center gap-3 border border-[#3B454E]/20 px-4 py-2.5">

                            <span className="relative flex h-2 w-2">
                                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#3B454E] opacity-50" />
                                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#3B454E]" />
                            </span>

                            <span className="font-['Orbitron'] text-[9px] font-semibold tracking-[2px] text-[#3B454E]">
                                EXPLORE THE EYEVISION ECOSYSTEM
                            </span>

                        </div>

                        {/* Heading */}
                        <h2 className="font-['Orbitron'] text-3xl font-bold leading-[1.35] tracking-tight text-[#3B454E] sm:text-4xl lg:text-[46px]">
                            One Platform.
                            <span className="block text-[#8A969F]">
                                Three Intelligent
                            </span>
                            <span className="block">
                                Phases.
                            </span>
                        </h2>

                        {/* Description */}
                        <p className="mt-6 max-w-xl text-sm leading-7 text-[#69747D] sm:text-base sm:leading-8">
                            From automated workforce attendance to historical
                            movement tracking and proactive security intelligence,
                            EyeVision transforms traditional CCTV into an intelligent
                            monitoring ecosystem.
                        </p>

                        {/* Phase list */}
                        <div className="mt-8 grid w-full grid-cols-1 gap-3 sm:grid-cols-3 lg:grid-cols-1">

                            {phases.map((phase, index) => {
                                const Icon = phase.icon;

                                return (
                                    <motion.div
                                        key={phase.number}
                                        initial={{ opacity: 0, y: 15 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        viewport={{ once: true }}
                                        transition={{
                                            duration: 0.5,
                                            delay: index * 0.15,
                                        }}
                                        className="flex items-center gap-3 border border-[#3B454E]/10 bg-white/70 p-3 transition-all duration-300 hover:border-[#3B454E]/40 hover:bg-[#3B454E]/[0.03]"
                                    >

                                        <span className="font-['Orbitron'] text-xs font-bold text-[#8A969F]">
                                            {phase.number}
                                        </span>

                                        <Icon size={18} className="text-[#3B454E]" />

                                        <span className="font-['Orbitron'] text-[9px] font-semibold tracking-wider text-[#3B454E] sm:text-[10px]">
                                            {phase.name}
                                        </span>

                                    </motion.div>
                                );
                            })}

                        </div>

                        {/* Buttons */}
                        <div className="mt-9 flex w-full flex-col gap-3 sm:w-auto sm:flex-row">

                            <a
                                href="#phases"
                                className="group flex items-center justify-center gap-3 bg-[#3B454E] px-7 py-4 rounded-2xl text-[10px] font-semibold tracking-wider text-white transition-all duration-300 hover:bg-[#252E35]"
                            >
                                EXPLORE PHASES

                                <ArrowUpRight
                                    size={17}
                                    className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
                                />
                            </a>

                            <a
                                href="#contact"
                                className="flex items-center justify-center gap-3 border border-[#3B454E]/30 px-7 py-4 rounded-2xl text-[10px] font-semibold tracking-wider text-[#3B454E] transition-all duration-300 hover:bg-[#3B454E] hover:text-white"
                            >
                                CONTACT US

                                <ArrowUpRight size={17} />
                            </a>

                        </div>

                    </motion.div>

                    {/* RIGHT THREE.JS CAMERA */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 1 }}
                        className="relative flex min-w-0 items-center justify-center"
                    >

                        {/* Camera animation */}
                        <div className="relative w-full">
                            <EyeCta />

                            {/* Scanning corners */}
                            <div className="pointer-events-none absolute left-[8%] top-[12%] h-8 w-8 border-l border-t border-[#3B454E]/40" />
                            <div className="pointer-events-none absolute right-[8%] top-[12%] h-8 w-8 border-r border-t border-[#3B454E]/40" />
                            <div className="pointer-events-none absolute bottom-[12%] left-[8%] h-8 w-8 border-b border-l border-[#3B454E]/40" />
                            <div className="pointer-events-none absolute bottom-[12%] right-[8%] h-8 w-8 border-b border-r border-[#3B454E]/40" />
                            <div className="absolute bottom-0 left-1/2 flex -translate-x-1/2 items-center gap-3 whitespace-nowrap border border-[#3B454E]/15 bg-white/90 px-4 py-3 shadow-sm">
                                <span className="h-2 w-2 animate-pulse rounded-full bg-green-500" />
                                <span className="font-['Orbitron'] text-[9px] tracking-[1.5px] text-[#3B454E]">
                                    INTELLIGENT VISION ACTIVE
                                </span>

                            </div>

                        </div>

                    </motion.div>

                </div>

                {/* Bottom tagline */}
                <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-[#3B454E]/15 pt-7 sm:flex-row">

                    <p className="font-['Orbitron'] text-[9px] tracking-[1.5px] text-[#69747D]">
                        SEE BEYOND SURVEILLANCE.
                    </p>

                    <p className="font-['Orbitron'] text-[9px] tracking-[1.5px] text-[#3B454E]">
                        MOVE TOWARDS INTELLIGENCE.
                    </p>

                </div>

            </div>
        </section>
    );
}
