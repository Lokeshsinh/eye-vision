
import { motion } from "motion/react";
import { ArrowUpRight, ShieldCheck, ScanEye } from "lucide-react";
import camera from '../../assets/cta/camera.png'
export default function HomeCta() {
    return (
        <section className="relative isolate overflow-hidden bg-white px-5 py-20 sm:px-8 lg:py-24">

            {/* Background grid */}
            <div
                className="pointer-events-none absolute inset-0 -z-10 opacity-[0.035]"
                style={{
                    backgroundImage:
                        "linear-gradient(#3B454E 1px, transparent 1px), linear-gradient(90deg, #3B454E 1px, transparent 1px)",
                    backgroundSize: "45px 45px",
                }}
            />

            {/* Decorative circles */}
            <div className="pointer-events-none absolute -right-40 -top-40 -z-10 h-[450px] w-[450px] rounded-full border border-[#3B454E]/10" />
            <div className="pointer-events-none absolute -right-20 -top-20 -z-10 h-[320px] w-[320px] rounded-full border border-[#3B454E]/10" />

            <div className="mx-auto max-w-7xl">

                <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-8">

                    {/* LEFT CONTENT */}
                    <motion.div
                        initial={{ opacity: 0, x: -40 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="flex flex-col items-start"
                    >
                        {/* Heading */}
                        <h1 className="font-['Orbitron'] text-3xl font-bold leading-[1.3] text-[#3B454E] sm:text-4xl md:text-5xl">
                            See Beyond 
                            <span className="text-[#8A969F] block">
                                Surveillance.
                            </span>
                            <span className="mt-1 block">
                                Move Towards
                            </span>
                            <span className="">
                                Intelligence.
                            </span>
                        </h1>

                        {/* Description */}
                        <p className="mt-6 max-w-2xl text-sm leading-7 text-[#69747D] sm:text-base">
                            Transform conventional CCTV infrastructure into an
                            intelligent monitoring ecosystem with AI-powered
                            identification, historical tracking, and proactive
                            security intelligence.
                        </p>

                        {/* Buttons */}
                        <div className="mt-8 flex w-full flex-col gap-3 sm:w-auto sm:flex-row">

                            <a
                                href="#platform"
                                className="group flex items-center justify-center gap-3 bg-[#3B454E] px-7 py-3.5 text-[10px] font-semibold tracking-wider 
                                text-white transition-all duration-300 hover:bg-[#252E35] sm:text-xs rounded-2xl"
                            >
                                EXPLORE PLATFORM

                                <ArrowUpRight
                                    size={17}
                                    className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
                                />
                            </a>

                            <a
                                href="#contact"
                                className="flex items-center justify-center gap-3 border border-[#3B454E]/30 px-7 py-3.5 text-[10px] font-semibold tracking-wider text-[#3B454E] transition-all duration-300 hover:bg-[#3B454E] 
                                hover:text-white sm:text-xs rounded-2xl"
                            >
                                GET IN TOUCH
                                <ArrowUpRight size={17} />
                            </a>

                        </div>

                        {/* Features */}
                        <div className="mt-10 flex flex-wrap gap-x-7 gap-y-4 border-t border-[#3B454E]/15 pt-6">

                            <div className="flex items-center gap-2">
                                <ScanEye size={17} className="text-[#3B454E]" />
                                <span className="font-['Orbitron'] text-[9px] tracking-wider text-[#3B454E]">
                                    COMPUTER VISION
                                </span>
                            </div>

                            <div className="flex items-center gap-2">
                                <ShieldCheck size={17} className="text-[#3B454E]" />
                                <span className="font-['Orbitron'] text-[9px] tracking-wider text-[#3B454E]">
                                    SMART SECURITY
                                </span>
                            </div>

                        </div>

                    </motion.div>

                    {/* RIGHT CAMERA IMAGE */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9, x: 40 }}
                        whileInView={{ opacity: 1, scale: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
                        className="relative flex min-h-[300px] items-center justify-center sm:min-h-[400px] lg:min-h-[520px]"
                    >

                        {/* Camera image */}
                        <motion.img
                            src={camera}
                            alt="EyeVision intelligent CCTV camera"
                            animate={{ y: [0, -10, 0] }}
                            transition={{
                                duration: 5,
                                repeat: Infinity,
                                ease: "easeInOut",
                            }}
                            className="relative z-10 h-[500px] w-full max-w-[280px] object-contain sm:max-w-[380px] lg:max-w-[500px]"
                        />

                        {/* Decorative scanning circle */}
                        <div className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[220px] w-[220px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#3B454E]/10 sm:h-[350px] sm:w-[350px] lg:h-[430px] lg:w-[430px]" />

                        <div className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[170px] w-[170px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-[#3B454E]/15 sm:h-[280px] sm:w-[280px] lg:h-[350px] lg:w-[350px]" />

                        {/* Bottom camera status */}
                        <div className="absolute bottom-2 right-0 flex items-center gap-2 border border-[#3B454E]/15 bg-white/90 px-4 py-3 shadow-sm sm:bottom-5 sm:right-5">
                            <span className="h-2 w-2 animate-pulse rounded-full bg-green-500" />

                            <span className="font-['Orbitron'] text-[9px] tracking-wider text-[#3B454E]">
                                AI VISION ACTIVE
                            </span>
                        </div>

                    </motion.div>

                </div>
            </div>
        </section>
    );
}
