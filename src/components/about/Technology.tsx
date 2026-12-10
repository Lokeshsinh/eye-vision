import { motion } from 'motion/react'
import about from '../../assets/about/about.jpg'
import aboutVideo from '../../assets/about/aboutVideo.mp4'
function Technology() {
    return (
        <>
            <section className='reactive w-full'>
                <div className='absolute top-[0] right-[0]'>
                    <img className='absolute top-[0] right-[0]' />
                </div>

                <div className="relative w-full overflow-hidden bg-white px-6 py-30 md:px-10 lg:px-20">

                    <div className="mx-auto grid max-w-[1400px] grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-20">

                        {/* Left Side - Image */}
                        {/* Right Side - Content */}
                        <motion.div
                            initial={{ opacity: 0, x: 100 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: false, amount: 0.3 }}
                            transition={{ duration: 1, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
                            className="flex flex-col justify-center"
                        >
                            <h2 className="font-['Orbitron'] text-4xl font-semibold leading-tight tracking-tight text-[#3B454E] sm:text-4xl lg:text-6xl">
                                OpenCV-based
                                <span className="mt-2 block text-[#3B454E]">
                                    Computer Vision
                                </span>
                            </h2>

                            <div className="my-7 h-[2px] w-20 bg-[#3B454E]" />

                            <p className="max-w-[600px] text-base leading-8 text-[#697782] text-[1.2rem]">
                                EyeVision uses OpenCV-based computer vision to process
                                and analyze what CCTV cameras capture. The platform
                                combines image and video processing with the recognition,
                                matching, tracking, and alerting components configured
                                in the deployed solution.
                            </p>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, x: -100 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: false, amount: 0.3 }}
                            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
                            className="relative w-full flex gap-3"
                        >
                            <div className="relative w-[325px] h-[300px] overflow-hidden rounded-2xl sm:h-[400px] lg:h-[420px]">

                                <motion.img
                                    src={about}
                                    alt="OpenCV Computer Vision Technology"
                                    initial={{ scale: 1.2 }}
                                    whileInView={{ scale: 1 }}
                                    viewport={{ once: false }}
                                    transition={{ duration: 1.5 }}
                                    className="h-full w-full rounded-2xl object-cover"
                                />

                                {/* Image Overlay */}
                                <div className="absolute inset-0 rounded-2xl bg-gradient-to-t from-[#151B20]/50 to-transparent" />

                                <div className="absolute bottom-6 left-6">
                                </div>
                            </div>

                            <div className="relative w-[320px] h-[300px] overflow-hidden rounded-2xl sm:h-[400px] lg:h-[420px]">
                                <motion.video
                                    src={aboutVideo}
                                    autoPlay
                                    loop
                                    muted
                                    playsInline
                                    initial={{ scale: 1.2 }}
                                    whileInView={{ scale: 1 }}
                                    viewport={{ once: false }}
                                    transition={{ duration: 1.5 }}
                                    className="h-full w-full rounded-2xl object-cover"
                                />

                                {/* Image Overlay */}
                                <div className="absolute inset-0 rounded-2xl bg-gradient-to-t from-[#151B20]/50 to-transparent" />
                                <div className="absolute bottom-6 left-6">
                                </div>
                            </div>

                            {/* Decorative Element */}
                            <div className="absolute -bottom-5 -right-5 -z-10 h-32 w-32 rounded-2xl bg-[#064A9B]/10" />
                        </motion.div>

                    </div>
                </div>
            </section>
        </>
    );
}

export default Technology;