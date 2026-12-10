
import {
    Quote,
} from "lucide-react";
import { useRef } from "react";
import EyeVisionCamera from "./EyeVisionCamera";
import { motion } from "motion/react";
const advantages = [
    {
        title: "Computer vision-based automation",
        description:
            "Transforms CCTV cameras into intelligent visual monitoring systems.",
    },
    {
        title: "Photograph-based search",
        description:
            "Makes historical individual searches easier without manually reviewing every recording.",
    },
    {
        title: "Multi-camera intelligence",
        description:
            "Connects relevant visual appearances across monitored locations.",
    },
    {
        title: "Proactive monitoring",
        description:
            "Helps organizations identify configured events and notify management.",
    },
    {
        title: "Centralized intelligence",
        description:
            "Brings attendance, historical tracking, and security intelligence together.",
    },
    {
        title: "Scalable deployment",
        description:
            "Supports expansion across multiple departments, buildings, and institutional premises.",
    },
    {
        title: "Operational efficiency",
        description:
            "Reduces manual effort in attendance recording, footage searching, and surveillance monitoring.",
    },
];

export default function ProductAdvantages() {
    const sectionRef = useRef<HTMLElement>(null);
    return (
        <section
            ref={sectionRef} className="relative w-full overflow-hidden bg-white">
            <>
                <EyeVisionCamera sectionRef={sectionRef} />
            </>
            <div className="mx-auto max-w-[1600px] px-5 py-15 sm:px-10 lg:px-20 lg:py-28">

                {/* Heading Section */}
                <motion.div
                    initial={{ opacity: 0, y: 60 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                    className="mb-14 grid grid-cols-1 items-end gap-8 md:grid-cols-2 lg:mb-16">

                    <div>
                        <span className="mb-5 inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#3B454E]">
                            <span className="h-1.5 w-1.5 rounded-full bg-[#3B454E]" />
                            Key Product Advantages
                        </span>

                        <h2 className="max-w-xl text-5xl font-['Orbitron'] font-semibold leading-[1.08] tracking-[-0.045em] text-[#3B454E] sm:text-5xl lg:text-[80px]">
                            What you get
                            <span className="text-[#3B454E]">.</span>
                        </h2>
                    </div>

                    <div className="md:ml-auto md:max-w-[400px]">
                        <p className="text-[1rem] leading-7 text-[#777D82]">
                            Discover how intelligent visual monitoring transforms
                            everyday surveillance into a smarter, more connected
                            and efficient operation.
                        </p>
                    </div>

                </motion.div>

                {/* Advantages List */}
                <div className="flex flex-col gap-3 px-4 relative overflow-hidden">
                    {advantages.map((item, index) => (
                        <motion.div initial={{
                            opacity: 0,
                            y: 70,
                            scale: 0.97,
                        }}
                            whileInView={{
                                opacity: 1,
                                y: 0,
                                scale: 1,
                            }}
                            viewport={{
                                once: true,
                                amount: 0.2,
                            }}
                            transition={{
                                duration: 0.75,
                                delay: index * 0.15,
                                ease: [0.22, 1, 0.36, 1],
                            }}
                            key={item.title}
                            className="group relative grid grid-cols-[65px_1fr_30px] items-start gap-4 border-b border-[#E8E9EA] border border-gray[20] rounded-[20px] via-[#FAFAFA] to-white px-5 py-7 transition-all duration-500 hover:bg-[#F1F2F2] hover:shadow-[0_8px_30px_rgba(0,0,0,0.045)] sm:grid-cols-[100px_1fr_40px] sm:px-8 sm:py-9 lg:px-10 lg:py-10"
                        >

                            {/* Quote Icon */}
                            <div className="pt-1">
                                <Quote
                                    size={29}
                                    strokeWidth={3}
                                    className="rotate-180 fill-[#202426] text-[#202426] transition-transform duration-300 group-hover:scale-110"
                                />
                            </div>

                            {/* Content */}
                            <div className="max-w-3xl">
                                <h3 className="mb-3 text-lg font-semibold tracking-tight text-[#202426] transition-colors duration-300 group-hover:text-[#3B454E] text-[30px]">
                                    {item.title}
                                </h3>

                                <p className="max-w-2xl text-sm leading-7 text-[#73797D] sm:text-[15px]">
                                    {item.description}
                                </p>

                                {/* Brand Label */}
                                <div className="mt-6 flex items-center gap-2 border-t border-[#E5E6E7] pt-4">
                                    <span className="flex h-5 w-5 items-center justify-center rounded-full border border-[#344A46]">
                                        <span className="h-2 w-2 rounded-full bg-[#344A46]" />
                                    </span>

                                    <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#343B3D]">
                                        EyeVision
                                    </span>
                                </div>
                            </div>

                        </motion.div>
                    ))}

                </div>

            </div>
        </section>
    );
}
