import { useState, useEffect } from "react";
import { motion, useScroll, useTransform, useSpring } from "motion/react";
import robo from '../../../assets/robo.png'
import {
    UserCheck,
    Search,
    ScanEye,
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

    // const robotY = useTransform(scrollY, [0, 1000], [0, 1000]);
    // const robotOpacity = useTransform(scrollY, [0, 500], [1, 0.5]);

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


    // Desktop animation
    const desktopRobotY = useTransform(scrollY, [0, 1000], [0, 1000]);

    // Smooth mobile animation
    const mobileRobotY = useSpring(
        useTransform(scrollY, [0, 1000], [0, 350]),
        {
            stiffness: 35,
            damping: 25,
            mass: 1.5,
        }
    );

    const robotOpacity = useTransform(scrollY, [0, 500], [1, 0.5]);
    const robotY = useTransform(scrollY, () =>
        typeof window !== "undefined" && window.innerWidth <= 1020
            ? mobileRobotY.get()
            : desktopRobotY.get()
    );

    return (
        <>


            {/* <section id="platform" className="relative isolate flex min-h-[100vh] w-full flex-col justify-end bg-gradient-to-b from-[#697782] via-[#3D4750] to-[#151B20] overflow-hidden text-white">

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

            
                    <motion.div className="max-w-[560px] pb-30"
                        initial={{ x: -80, opacity: 0 }}
                        whileInView={{ x: 0, opacity: 1 }}
                        viewport={{ once: false, amount: 0.3 }}
                        transition={{ duration: 1, ease: "easeOut" }}>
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

        
                    <motion.div className="w-[370px] h-[610px] mr-19"
                        initial={{ y: 150, opacity: 0 }}
                        whileInView={{ y: 0, opacity: 1 }}
                        viewport={{ once: false, amount: 0.3 }}
                        transition={{ duration: 0.1 }}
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


                    <div className="pb-30 max-w-[570px]">
        

                        <motion.div
                            key={count}
                            initial={{ x: 30, opacity: 0 }}
                            animate={{ x: 0, opacity: 1 }}
                            transition={{ duration: 0.8 }} className="flex flex-wrap gap-5">

                            {[phases[count]].map((phase) => {
                                const Icon = phase.icon;

                                return (
                                    <div
                                        key={phase.id}
                                        className="group relative flex h-[200px] w-[350px] flex-col justify-between rounded-[22px] border border-white/20 bg-white/[0.03] p-5 text-left transition-all duration-500"
                                    >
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
            </section> */}


            <section id="platform" className="relative isolate flex min-h-[100vh] w-full flex-col justify-end bg-gradient-to-b from-[#697782] via-[#3D4750] to-[#151B20] overflow-hidden text-white">

                <span
                    className="pointer-events-none absolute top-[13%] z-[-99999]
        whitespace-nowrap select-none
        font-['Orbitron'] font-black
        text-[5rem] sm:text-[8rem] md:text-[12rem] lg:text-[16.2rem] tracking-[0.6rem]
        text-white/[0.13] animate-slide-down"
                >
                    CAPTURE
                </span>

                <div className="flex w-full items-end justify-between px-4 sm:px-6 lg:px-10
        max-[1020px]:flex-col max-[1020px]:items-center max-[1020px]:justify-end max-[1020px]:gap-6 max-[1020px]:pt-32">

                    {/* LEFT CONTENT */}
                    <motion.div className="max-w-[560px] pb-30 max-[1020px]:w-full max-[1020px]:max-w-[700px] max-[1020px]:pb-0"
                        initial={{ x: -80, opacity: 0 }}
                        whileInView={{ x: 0, opacity: 1 }}
                        viewport={{ once: false, amount: 0.3 }}
                        transition={{ duration: 1, ease: "easeOut" }}>

                        <p className="mb-5 text-[10px] uppercase tracking-[0.3em] text-white/65">
                            Beyond traditional surveillance.
                        </p>

                        {/* <h1 className="text-5xl font-light leading-[0.98] tracking-[-0.055em] md:text-5xl lg:text-[5.6rem]
                        max-[1400px]:text-[3rem] max-[1245px]:text-[3rem] max-[1200px]:text-[2rem] max-[1100px]:text-[1.5rem] max-[1020px]:text-5xl max-[640px]:text-4xl max-[375px]:text-3xl">
                            Intelligence
                            <br />
                            that sees
                            <br />
                            <span className="font-semibold ">beyond vision.</span>
                        </h1> */}
                        <h1
                            className="
                            text-4xl
                           font-light
                           leading-[0.98]
                           tracking-[-0.055em]
                           min-[1401px]:text-[5.6rem]
                           max-[1400px]:text-[4rem]
                           max-[1245px]:text-[3.5rem]
                           max-[1200px]:text-[2.5rem]
                           max-[1100px]:text-[2rem]
                           max-[1020px]:text-5xl
                           max-[640px]:text-4xl
                           max-[375px]:text-3xl
    "
                        >
                            Intelligence
                            <br />
                            that sees
                            <br />
                            <span className="font-semibold">
                                beyond vision.
                            </span>
                        </h1>
                    </motion.div>

                    {/* ROBOT IMAGE */}
                    <motion.div className="w-[370px] h-[610px] mr-19
                   max-[1400px]:w-[310px] max-[1400px]:h-[430px] max-[1020px]:order-2 max-[1020px]:mr-0 max-[1020px]:w-[400px] max-[1020px]:h-[600px] max-[1020px]:h-[420px]
            max-[640px]:w-[260px] max-[660px]:h-[370px]
            max-[375px]:w-[250px] max-[375px]:h-[380px]"
                        initial={{ y: 150, opacity: 0 }}
                        whileInView={{ y: 0, opacity: 1 }}
                        viewport={{ once: false, amount: 0.3 }}
                        transition={{ duration: 0.1 }}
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

                    {/* PHASE CARD */}
                    <div className="pb-30 max-w-[570px]
           max-[1400px]:w-[300px] max-[1100px]:w-[300px] max-[1020px]:order-1 max-[1020px]:w-full max-[1020px]:max-w-[700px] max-[1020px]:pb-0">

                        <motion.div
                            key={count}
                            initial={{ x: 30, opacity: 0 }}
                            animate={{ x: 0, opacity: 1 }}
                            transition={{ duration: 0.8 }} className="flex flex-wrap gap-5">

                            {[phases[count]].map((phase) => {
                                const Icon = phase.icon;

                                return (
                                    <div
                                        key={phase.id}
                                        className="group relative flex h-[200px] w-[350px] flex-col justify-between rounded-[22px] border border-white/20 bg-white/[0.03] p-5 text-left transition-all duration-500
                            max-[1020px]:w-full max-[640px]:h-[170px] max-[375px]:h-[150px] max-[375px]:p-4"
                                    >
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

                                                <span className="text-[1rem] font-medium uppercase leading-[1.5] tracking-[0.12em] text-white/70 max-[375px]:text-xs">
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


