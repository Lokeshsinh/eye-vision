
"use client";

import { motion, useReducedMotion } from "motion/react";
import vision from '../../assets/phase/vision.png'
export default function PhaseBanner() {
    const reduceMotion = useReducedMotion();

    const transition = {
        duration: reduceMotion ? 0 : 0.9,
        ease: [0.22, 1, 0.36, 1] as const,
    };

    return (
        <section className="relative isolate flex min-h-[100svh] w-full overflow-hidden bg-[#101214] text-white">

            {/* FULL SCREEN BACKGROUND IMAGE */}

            <img
                src={vision}
                alt="EyeVision smart attendance monitoring"
                className="absolute inset-0 z-0 h-full w-full object-cover object-center"
            />
            <div className="absolute inset-0 z-[1] bg-black/60" />


            {/* BOTTOM CONTENT */}

            <div className="relative z-10 mt-auto grid w-full grid-cols-1 items-end gap-8 px-6 pb-10 pt-48 md:grid-cols-12 md:px-12 md:pb-14 lg:px-16">

                {/* LEFT TITLE */}

                <div className="md:col-span-7">


                    <motion.h1
                        initial={{ opacity: 0, y: 35 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ ...transition, delay: 0.45 }}
                        className="max-w-3xl font-['Orbitron'] text-[3.5rem] font-semibold leading-[1.02] tracking-[0.05rem]"
                    >
                        Attendance that moves
                        <br />
                        your workforce forward
                    </motion.h1>

                </div>

                {/* RIGHT DESCRIPTION */}

                <div className="flex flex-col gap-6 md:col-span-5 md:pb-1">

                    <motion.p
                        initial={{ opacity: 0, y: 25 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ ...transition, delay: 0.55 }}
                        className="text-[1rem] leading-7 text-white/90 md:text-base"
                    >
                        Automated employee attendance through CCTV cameras.
                        EyeVision recognizes registered employees using
                        computer vision and connects attendance information
                        with the organization's HRM system.
                    </motion.p>

                </div>

                {/* PHASE INDICATOR */}

                <span className="absolute bottom-5 right-6 hidden text-sm font-medium text-white/60 md:block">
                    01 / 03
                </span>

            </div>

        </section>
    );
}
