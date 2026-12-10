import { motion } from "motion/react";
import eye from '../../assets/about/Eye.jpg'
import person from '../../assets/about/person.jpg'
export default function EyeCapture() {
    return (
        <section className="w-full overflow-hidden bg-white px-6 py-10 sm:px-8 lg:px-25">
            <div className="mx-auto grid max-w-[1400px] grid-cols-1 items-center gap-14 lg:grid-cols-2 lg:gap-20">

                {/* LEFT SIDE - TWO IMAGES */}
                <div className="flex flex-wrap items-center justify-start gap-5">

                    <motion.div
                        initial={{ opacity: 0, y: 60 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: false, amount: 0.2 }}
                        transition={{ duration: 0.8 }}
                        className="overflow-hidden rounded-2xl"
                    >
                        <img
                            src={eye}
                            alt="Traditional CCTV surveillance"
                            className="h-[400px] w-[300px] rounded-2xl object-cover"
                        />
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 80 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: false, amount: 0.2 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="overflow-hidden rounded-2xl"
                    >
                        <img
                            src={person}
                            alt="EyeVision intelligent CCTV monitoring"
                            className="h-[400px] w-[300px] rounded-2xl object-cover"
                        />
                    </motion.div>

                </div>

                {/* RIGHT SIDE - CONTENT */}
                <motion.div
                    initial={{ opacity: 0, x: 70 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: false, amount: 0.2 }}
                    transition={{ duration: 0.9 }}
                    className="w-full"
                >

                    {/* Traditional CCTV */}
                    <div className="border-b border-gray-300 pb-8">
                        <h2 className="font-['Orbitron'] mt-4 text-2xl font-semibold text-[#3B454E] sm:text-4xl">
                            Traditional CCTV
                        </h2>

                        <p className="mt-4 max-w-xl text-base leading-8 text-[#697782] text-[1.1rem]">
                            Primarily records video. Security personnel watch
                            screens or review recordings after an incident happens.
                        </p>
                    </div>

                    {/* With EyeVision */}
                    <div className="pt-8">
                        <h2 className="font-['Orbitron'] mt-4 text-2xl font-semibold text-[#3B454E] sm:text-4xl">
                            With EyeVision
                        </h2>

                        <p className="mt-4 max-w-xl text-base text-[1.1rem] leading-8 text-[#697782]">
                            Adds computer vision on top of the same cameras
                            to automate identification, search, tracking,
                            and monitoring.
                        </p>
                    </div>

                </motion.div>

            </div>
        </section>
    );
}