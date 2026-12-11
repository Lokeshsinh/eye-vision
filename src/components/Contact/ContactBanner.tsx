import { motion } from "motion/react";
import contactBanner from '../../assets/Contact/contactBanner.png'
function ContactBanner() {
    return (
        <section className="relative isolate flex min-h-[75vh] w-full overflow-hidden bg-[#172027] text-white sm:min-h-[85vh] lg:min-h-screen">

            {/* Background Image */}
            <img
                src={contactBanner}
                alt="EyeVision intelligent visual monitoring"
                className="absolute inset-0 -z-20 h-full w-full object-cover object-center"
            />

            {/* Dark Overlay */}
            <div className="absolute inset-0 -z-10 bg-black/65" />
            <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[#101820] via-[#101820]/35 to-black/20" />

            {/* Content */}
            <div className="mx-auto flex w-full max-w-[1600px] flex-col justify-end px-6 pb-12 pt-32 sm:px-10 sm:pb-16 lg:px-16 lg:pb-20 xl:px-20">

                {/* Small Label */}
                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7 }}
                    className="mb-6 font-['Orbitron'] text-xs tracking-[0.3em] text-white/70 sm:text-sm"
                >
                    EYE VISION / CONTACT
                </motion.p>

                {/* Bottom Title + Description */}
                <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end md:gap-12">

                    <motion.h1
                        initial={{ opacity: 0, y: 45 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.9, delay: 0.15 }}
                        className="max-w-3xl font-['Orbitron'] text-4xl font-semibold leading-[1.15] tracking-tight sm:text-5xl lg:text-6xl xl:text-7xl"
                    >
                        Let's Build a
                        <br />
                        <span className="text-white/60">
                            Smarter Vision.
                        </span>
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0, y: 35 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.9, delay: 0.3 }}
                        className="max-w-lg text-[1rem] leading-7 text-white/75 sm:text-base sm:leading-8 md:pb-2"
                    >
                        Connect with EyeVision to explore intelligent video
                        surveillance, AI-powered monitoring, and visual
                        intelligence solutions built for your organization.
                    </motion.p>

                </div>
            </div>
        </section>
    );
}

export default ContactBanner;
