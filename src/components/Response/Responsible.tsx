
import { motion } from "motion/react";
import {
    ShieldCheck,
    ScanEye,
    SlidersHorizontal,
    LockKeyhole,
    ArrowDownRight,
} from "lucide-react";

const considerations = [
    {
        number: "01",
        icon: ScanEye,
        title: "Human-reviewed decisions",
        description:
            "Treat identification and matching outputs as decision-support information. Authorized personnel should review unknown-person detections and watchlist matches before any action is taken.",
        tag: "HUMAN OVERSIGHT",
    },
    {
        number: "02",
        icon: SlidersHorizontal,
        title: "Performance considerations",
        description:
            "System performance depends on camera placement, lighting, image quality, video retention, model configuration, and matching thresholds.",
        tag: "SYSTEM PERFORMANCE",
    },
    {
        number: "03",
        icon: LockKeyhole,
        title: "Privacy & access control",
        description:
            "Deployments should follow applicable privacy, data-protection, access-control, retention, and institutional security policies. Access to photographs, recordings, search results, and alerts should be limited to authorized users.",
        tag: "RESPONSIBLE DEPLOYMENT",
    },
];

export default function Responsible() {
    return (
        <section className="relative w-full overflow-hidden bg-white px-5 sm:px-8 sm:py-28 lg:px-25">
            <div className="relative z-10">
                <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1.2fr_1fr] lg:items-end">
                    <motion.div
                        initial={{ opacity: 0, y: 45 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: false, amount: 0.3 }}
                        transition={{ duration: 0.8 }}
                    >
                        <h2 className="font-['Orbitron'] text-3xl font-bold leading-[1.3] tracking-tight text-[#3B454E] sm:text-4xl lg:text-5xl xl:text-6xl">
                            Responsible use
                            <span className="block text-[#3B454E]">
                                & operational considerations.
                            </span>
                        </h2>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 45 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: false, amount: 0.3 }}
                        transition={{ duration: 0.8, delay: 0.15 }}
                        className="relative lg:mb-2"
                    >

                        <p className="mt-4 text-[1rem] leading-7 text-[#697782]">
                            Technology should support informed human decisions
                            through transparent processes, responsible deployment,
                            and controlled access.
                        </p>
                    </motion.div>

                </div>

                {/* DIVIDER */}

                <motion.div
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: false }}
                    transition={{ duration: 1 }}
                    className="my-16 h-px w-full origin-left bg-[#3B454E]/25"
                />

                {/* GUIDELINES */}

                <div className="flex justify-center items-center">

                    {/* RIGHT SIDE - TEXT LIST */}

                    <div>
                        {considerations.map((item, index) => {
                            const Icon = item.icon;

                            return (
                                <motion.div
                                    key={item.number}
                                    initial={{ opacity: 0, y: 35 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: false, amount: 0.2 }}
                                    transition={{
                                        duration: 0.7,
                                        delay: index * 0.12,
                                    }}
                                    className="group relative border-t border-[#3B454E]/20 py-8 first:border-t-0 first:pt-0 last:border-b last:border-[#3B454E]/20"
                                >
                                    <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:gap-7">

                                        {/* Number */}

                                        <div className="flex shrink-0 items-center gap-3 sm:w-24">
                                            <span className="font-['Orbitron'] text-2xl font-bold text-[#3B454E]/30 transition-colors duration-300 group-hover:text-[#3B454E]">
                                                {item.number}
                                            </span>

                                            <span className="h-px w-8 bg-[#3B454E]/30 sm:hidden" />
                                        </div>

                                        {/* Icon */}

                                        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#3B454E]/20 bg-[#3B454E]/[0.04] text-[#3B454E] transition-all duration-300 group-hover:bg-[#3B454E] group-hover:text-white">
                                            <Icon size={20} strokeWidth={1.6} />
                                        </div>

                                        {/* Content */}

                                        <div className="flex-1">
                                            <div className="flex flex-wrap items-center gap-3">
                                                <h4 className="text-lg font-semibold text-[#151B20] transition-colors duration-300 group-hover:text-[#3B454E] sm:text-xl">
                                                    {item.title}
                                                </h4>

                                                <span className="rounded-full border border-[#3B454E]/15 px-3 py-1 font-['Orbitron'] text-[8px] tracking-wider text-[#697782]">
                                                    {item.tag}
                                                </span>
                                            </div>

                                            <p className="mt-4 max-w-2xl text-sm leading-8 text-[#697782] sm:text-base">
                                                {item.description}
                                            </p>
                                        </div>

                                    </div>

                                    {/* Hover line */}

                                    <div className="absolute bottom-0 left-0 h-[2px] w-0 bg-[#3B454E] transition-all duration-500 group-hover:w-full" />

                                </motion.div>
                            );
                        })}
                    </div>

                </div>


            </div>
        </section>
    );
}
