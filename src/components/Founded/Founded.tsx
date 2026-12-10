
import { motion } from "motion/react";
import {
    Video,
    ScanFace,
    Fingerprint,
    Network,
    Search,
    Activity,
    Eye,
    BellRing,
} from "lucide-react";

const features = [
    {
        number: "01",
        title: "Image & Video Processing",
        description: "Processes CCTV footage to extract meaningful visual information.",
        icon: Video,
    },
    {
        number: "02",
        title: "Face & Person Detection",
        description: "Detects faces and people within camera footage.",
        icon: ScanFace,
    },
    {
        number: "03",
        title: "Visual Identification",
        description: "Supports visual identification and matching across recorded footage.",
        icon: Fingerprint,
    },
    {
        number: "04",
        title: "Multi-Camera Analysis",
        description: "Analyzes visual information across multiple connected cameras.",
        icon: Network,
    },
    {
        number: "05",
        title: "Historical Footage",
        description: "Processes recorded footage to support historical visual searches.",
        icon: Search,
    },
    {
        number: "06",
        title: "Movement Tracking",
        description: "Tracks movement and appearances across monitored locations.",
        icon: Activity,
    },
    {
        number: "07",
        title: "Intelligent Detection",
        description: "Identifies configured events using computer vision.",
        icon: Eye,
    },
    {
        number: "08",
        title: "Automated Alerts",
        description: "Generates notifications when configured events are detected.",
        icon: BellRing,
    },
];

function Founded() {
    return (
        <section className="w-full overflow-hidden bg-white px-5 py-20 sm:px-8 lg:px-16">

            <div className="mx-auto max-w-[1400px]">

                {/* Heading */}
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: false, amount: 0.3 }}
                    transition={{ duration: 0.8 }}
                    className="flex flex-col justify-center items-center"
                >

                    <h2 className="font-['Orbitron'] text-3xl font-semibold leading-tight text-[#3B454E] sm:text-4xl lg:text-6xl text-center">
                        Intelligent Vision.
                        <span className="block text-[#3B454E]">
                            Powered by Computer Vision.
                        </span>
                    </h2>

                    <p className="mt-5 max-w-2xl text-base leading-8 text-[#697782] text-center text-[1rem]">
                        Transforming existing CCTV infrastructure into an
                        intelligent visual monitoring system powered by
                        computer vision.
                    </p>
                </motion.div>

                {/* Four-column cards */}
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 pt-20">

                    {features.map((feature, index) => {
                        const Icon = feature.icon;

                        return (
                            <motion.div
                                key={feature.number}
                                initial={{ opacity: 0, y: 50 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: false, amount: 0.2 }}
                                transition={{
                                    duration: 0.7,
                                    delay: (index % 4) * 0.1,
                                }}
                                whileHover={{ y: -8 }}
                                className="group relative flex min-h-[280px] cursor-pointer flex-col justify-between overflow-hidden rounded-2xl border border-gray-300 bg-white p-6 transition-colors duration-500 hover:border-[#3B454E] hover:bg-[#3B454E]"
                            >
                                {/* Top-left soft light */}
                                <div className="pointer-events-none absolute -left-16 -top-16 h-40 w-40 rounded-full bg-[#3B454E]/15 blur-3xl transition-all duration-500 group-hover:bg-[#3B454E]/30" />
                                {/* Top */}
                                <div className="flex items-center justify-between">
                                    <span className="font-['Orbitron'] text-xs tracking-widest text-[#697782] transition-colors duration-500 group-hover:text-white/50">
                                        / {feature.number}
                                    </span>

                                    <Icon
                                        size={22}
                                        strokeWidth={1.5}
                                        className="text-[#697782] transition-all duration-500 group-hover:rotate-12 group-hover:text-white"
                                    />
                                </div>

                                {/* Camera-style visual */}
                                <div className="my-8 flex h-[75px] w-[75px] items-center justify-center rounded-2xl border border-gray-300 bg-gray-50 transition-all duration-500 group-hover:border-white/20 group-hover:bg-white/10">
                                    <Icon
                                        size={38}
                                        strokeWidth={1.3}
                                        className="text-[#3B454E] transition-all duration-500 group-hover:scale-110 group-hover:text-white"
                                    />
                                </div>

                                {/* Content */}
                                <div>
                                    <h3 className="text-lg font-semibold leading-snug text-[#151B20] transition-colors duration-500 group-hover:text-white">
                                        {feature.title}
                                    </h3>

                                    <p className="mt-3 text-sm leading-6 text-[#697782] transition-colors duration-500 group-hover:text-white/70">
                                        {feature.description}
                                    </p>
                                </div>

                                {/* Bottom hover line */}
                                <div className="absolute bottom-0 left-0 h-[3px] w-0 bg-white transition-all duration-500 group-hover:w-full" />

                            </motion.div>
                        );
                    })}

                </div>

            </div>
        </section>
    );
}

export default Founded;
