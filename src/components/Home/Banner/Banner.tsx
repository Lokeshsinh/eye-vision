"use client";
import { useRef, useMemo, useState, useEffect } from "react";
import { Canvas, useFrame, useLoader } from "@react-three/fiber";
import { TextureLoader, SRGBColorSpace } from "three";
import * as THREE from "three";
import { motion, useScroll, useTransform } from "motion/react";
import robo from '../../../assets/robo.png'
import {
    UserCheck,
    Search,
    ScanEye,
    ScanFace,
    ChevronRight,
    ChevronLeft

} from "lucide-react";


const phases = [
    {
        id: "01",
        title: "Attendance",
        description: "Automatically records attendance using existing CCTV cameras.",
        icon: UserCheck,
    },
    {
        id: "02",
        title: "Footage Search",
        description: "Searches and retrieves past CCTV footage whenever needed.",
        icon: Search,
    },
    {
        id: "03",
        title: "Smart Alerts",
        description: "Identifies and flags people who need attention.",
        icon: ScanEye,
    },
];
export default function Banner() {
    const [count, setCount] = useState<number>(0);
    const { scrollY } = useScroll();

    const robotY = useTransform(scrollY, [0, 600], [0, 400]);
    const robotOpacity = useTransform(scrollY, [0, 500], [1, 0.5]);

    useEffect(() => {
        const interval = setInterval(() => {
            setCount((prev) => (prev + 1) % phases.length)
        }, 4000)

        return () => clearInterval(interval)
    }, [count])

    const handlerLeft = (): void => {
        setCount((prev) => (prev + 1) % phases.length)
    }

    const handlerRight = (): void => {
        setCount((prev) => (prev - 1 + phases.length) % phases.length)
    }
    return (
        <>


            <section className="relative isolate flex min-h-[100vh] w-full flex-col justify-end bg-gradient-to-b from-[#697782] via-[#3D4750] to-[#151B20] overflow-hidden text-white">

                <span
                    className="pointer-events-none absolute top-[13%] z-[-99999]
                    whitespace-nowrap select-none
                    font-['Orbitron'] font-black
                    text-[16.2rem] tracking-[0.6rem]
                    text-white/[0.13] animate-slide-down"
                >
                    CAPTURE
                </span>

                <div className="flex w-full items-end justify-between px-10">

                    {/* Text */}
                    <motion.div className="max-w-[560px] pb-30"
                        initial={{ x: -30, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        transition={{ duration: 1 }}>
                        <p className="mb-5 text-[10px] uppercase tracking-[0.3em] text-white/65">
                            Beyond traditional surveillance.
                        </p>

                        <h1 className="text-7xl font-light leading-[0.98] tracking-[-0.055em] md:text-7xl lg:text-[5.6rem]">
                            Intelligence
                            <br />
                            that sees
                            <br />
                            <span className="font-semibold ">beyond vision.</span>
                        </h1>
                    </motion.div>

                    {/* Robot */}
                    <motion.div className="w-[370px] h-[610px] mr-19"
                        initial={{ y: 150, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ duration: 1.4 }}
                        style={{
                            translateY: robotY,
                            opacity: robotOpacity,
                        }}>
                        <img
                            src={robo}
                            className="w-full h-full object-cover object-bottom"
                            alt="Robot"
                        />
                    </motion.div>

                    {/* left */}
                    <div className="pb-30 max-w-[570px]">
                        {/* <div className="py-2 px-4 border border-white">
                        </div> */}

                        <motion.div
                            key={count}
                            initial={{ x: 30, opacity: 0 }}
                            animate={{ x: 0, opacity: 1 }}
                            transition={{ duration: 0.8 }} className="flex flex-wrap gap-5">

                            {[phases[count]].map((phase, index) => {
                                const Icon = phase.icon;

                                return (
                                    <div
                                        key={phase.id}
                                        className="group relative flex h-[200px] w-[350px] flex-col justify-between rounded-[22px] border border-white/20 bg-white/[0.03] p-5 text-left transition-all duration-500"
                                    >
                                        {/* Top icons */}
                                        <div className="flex w-full items-center justify-between">

                                            <Icon
                                                size={52}
                                                strokeWidth={1.5}
                                                className="text-white/80 transition-transform duration-500 group-hover:scale-110"
                                            />

                                            <div className="flex justify-center items-center gap-3">
                                                <ChevronLeft
                                                    size={30}
                                                    strokeWidth={1.5}
                                                    className="cursor-pointer text-white/50 transition-all duration-500 group-hover:translate-x-1 group-hover:text-white/[50]
                                                    hover:text-white"
                                                    onClick={handlerLeft}
                                                />

                                                <ChevronRight
                                                    size={30}
                                                    strokeWidth={1.5}
                                                    className="cursor-pointer text-white/50 transition-all duration-500 group-hover:translate-x-1 group-hover:text-white/[50]
                                                    hover:text-white"
                                                    onClick={handlerRight}
                                                />
                                            </div>

                                        </div>

                                        {/* Bottom content */}
                                        <div className="flex items-start gap-2">
                                            <div className="flex items-center justify-start gap-5">
                                                <motion.span
                                                    animate={{
                                                        backgroundColor: ["#ffffff", "#ffffff80", "#ffffff"],
                                                        opacity: [1, 0.5, 1],
                                                        scale: [1, 1.15, 1],
                                                    }}
                                                    transition={{
                                                        duration: 2,
                                                        repeat: Infinity,
                                                        ease: "easeInOut",
                                                    }} className="mt-1 h-3 w-3 shrink-0 rounded-full bg-white/80" />
                                                <span className="text-[1rem] font-medium uppercase leading-[1.5] tracking-[0.12em] text-white/70">
                                                    {phase.id} / {phase.title}
                                                </span>
                                            </div>

                                        </div>

                                    </div>
                                );
                            })}

                        </motion.div>
                    </div>

                </div>
            </section>





        </>
    );
}


