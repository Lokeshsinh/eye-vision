
import { motion } from "motion/react";
import eye from "../../assets/about/Eye.jpg";
import person from "../../assets/about/person.jpg";

export default function EyeCapture() {
    return (
        <section className="w-full overflow-hidden bg-white px-4 py-12 sm:px-6 sm:py-16 lg:px-10 xl:px-20">

            <div className="mx-auto grid max-w-[1400px] grid-cols-1 items-center gap-10 md:gap-14 lg:grid-cols-2 lg:gap-16 xl:gap-20">

                {/* LEFT SIDE - IMAGES */}
                <div className="grid grid-cols-2 items-center gap-3 sm:gap-5 lg:gap-4 xl:gap-5">

                    <motion.div
                        initial={{ opacity: 0, y: 60 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.2 }}
                        transition={{ duration: 0.8 }}
                        className="w-full overflow-hidden rounded-xl sm:rounded-2xl"
                    >
                        <img
                            src={eye}
                            alt="Traditional CCTV surveillance"
                            className="h-[230px] w-full object-cover sm:h-[320px] md:h-[380px] lg:h-[350px] xl:h-[400px]"
                        />
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 80 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.2 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="w-full overflow-hidden rounded-xl sm:rounded-2xl"
                    >
                        <img
                            src={person}
                            alt="EyeVision intelligent CCTV monitoring"
                            className="h-[230px] w-full object-cover sm:h-[320px] md:h-[380px] lg:h-[350px] xl:h-[400px]"
                        />
                    </motion.div>

                </div>

                {/* RIGHT SIDE - CONTENT */}
                <motion.div
                    initial={{ opacity: 0, x: 70 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.9 }}
                    className="w-full min-w-0"
                >

                    {/* Traditional CCTV */}
                    <div className="border-b border-gray-300 pb-7 sm:pb-8">

                        <h2 className="mt-2 font-['Orbitron'] text-2xl font-semibold text-[#3B454E] sm:text-3xl lg:text-3xl xl:text-4xl">
                            Traditional CCTV
                        </h2>

                        <p className="mt-3 max-w-xl text-base leading-7 text-[#697782] sm:mt-4 sm:text-lg sm:leading-8">
                            Primarily records video. Security personnel watch
                            screens or review recordings after an incident happens.
                        </p>

                    </div>

                    {/* With EyeVision */}
                    <div className="pt-7 sm:pt-8">

                        <h2 className="mt-2 font-['Orbitron'] text-2xl font-semibold text-[#3B454E] sm:text-3xl lg:text-3xl xl:text-4xl">
                            With EyeVision
                        </h2>

                        <p className="mt-3 max-w-xl text-base leading-7 text-[#697782] sm:mt-4 sm:text-lg sm:leading-8">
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
