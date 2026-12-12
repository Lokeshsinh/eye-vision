import { motion } from "motion/react";
// import SmartAttendanceScene from "../animation/SmartAttendance";
// import RetroTrackingScene from "../animation/RetroTrackingScene";
// import IntelTraceScene from "../animation/IntelTraceScene";
import video1 from '../../assets/phase/video1.mp4'
import video2 from '../../assets/phase/video2.mp4'
import video3 from '../../assets/phase/video3.mp4'
import RepeatVideo from "./RepeatVideo";
type Phase = {
    number: string;
    name: string;
    headline: string;
    subtitle: string;
    description: string;
    features: { title: string; description: string }[];
    benefits: string[];
};

const phases: Phase[] = [
    {
        number: "01",
        name: "Smart Attendance",
        headline: "Know who is present.",
        subtitle: "Automated employee attendance through CCTV cameras",
        description:
            "Phase 1 automates workforce attendance using existing or integrated CCTV camera infrastructure. EyeVision recognizes registered employees through computer vision and captures attendance, which flows into the organization's Human Resource Management (HRM) system.",
        features: [
            {
                title: "Camera-based employee identification",
                description:
                    "Identifies registered employees through camera-based visual recognition.",
            },
            {
                title: "Automated attendance recording",
                description:
                    "Captures employee attendance without depending entirely on manual procedures.",
            },
            {
                title: "HRM integration",
                description:
                    "Connects attendance information with the HRM platform to support workforce administration.",
            },
            {
                title: "Centralized attendance monitoring",
                description:
                    "Gives HR and management teams access to employee attendance information.",
            },
            {
                title: "Attendance reports",
                description:
                    "Supports attendance reporting and administrative review.",
            },
            {
                title: "Reduced manual intervention",
                description:
                    "Minimizes manual attendance recording and related administrative work.",
            },
        ],
        benefits: [
            "Automated employee attendance",
            "Improved workforce visibility",
            "Reduced manual attendance procedures",
            "Centralized attendance management",
            "HRM integration",
            "Improved administrative efficiency",
        ],
    },
    {
        number: "02",
        name: "Retro Tracking",
        headline: "Know where someone has been.",
        subtitle: "Photograph-based search and historical movement tracking",
        description:
            "Retro Tracking changes how historical CCTV recordings are investigated. An authorized user uploads a photograph, and EyeVision searches available recordings for matching appearances. It helps locate the individual, identify the relevant cameras, and review their movement across monitored locations.",
        features: [
            {
                title: "Photograph-based individual search",
                description: "Searches historical recordings using an uploaded photograph.",
            },
            {
                title: "Historical CCTV footage analysis",
                description: "Analyzes available historical CCTV footage for matching appearances.",
            },
            {
                title: "Face-based visual matching",
                description: "Uses computer vision to identify relevant visual matches.",
            },
            {
                title: "Multi-camera search",
                description: "Connects relevant appearances across multiple cameras.",
            },
            {
                title: "Date and time-based filtering",
                description: "Narrows historical searches using date and time information.",
            },
            {
                title: "Camera-wise appearance identification",
                description: "Displays relevant matches with camera information and timestamps.",
            },
            {
                title: "Historical movement reconstruction",
                description: "Helps review movement through monitored premises.",
            },
            {
                title: "Video evidence retrieval",
                description: "Provides relevant video segments for further investigation.",
            },
            {
                title: "Investigation support",
                description: "Supports authorized personnel during historical investigations.",
            },
        ],
        benefits: [
            "Faster historical video investigation",
            "Reduced manual CCTV footage review",
            "Efficient identification of relevant video segments",
            "Improved investigation capabilities",
            "Better use of existing CCTV infrastructure",
        ],
    },
    {
        number: "03",
        name: "IntelTrace",
        headline: "Know who requires attention.",
        subtitle:
            "Intelligent identification, watchlist monitoring and proactive security alerts",
        description:
            "IntelTrace is the advanced intelligence layer of EyeVision. It extends camera monitoring with individual identification, unknown-person detection, watchlist matching, repeated-appearance analysis, cross-camera tracking, and automated alerts. Instead of relying on continuous human observation, it identifies configured events and notifies authorized management personnel.",
        features: [
            {
                title: "Unknown individual detection",
                description:
                    "Flags individuals who cannot be matched with the configured identification database.",
            },
            {
                title: "Watchlist identification",
                description:
                    "Compares detected individuals against configured watchlists to surface potential matches that need management attention.",
            },
            {
                title: "Repeated appearance detection",
                description:
                    "Helps identify individuals who appear repeatedly within monitored premises.",
            },
            {
                title: "Cross-camera tracking",
                description:
                    "Connects relevant appearances across multiple CCTV cameras to show an individual's movement.",
            },
            {
                title: "Real-time intelligent alerts",
                description:
                    "Generates alerts when configured identification, watchlist, or monitoring conditions are triggered.",
            },
            {
                title: "Management notifications",
                description:
                    "Sends relevant alerts to authorized management and security personnel.",
            },
            {
                title: "Centralized intelligence dashboard",
                description:
                    "Consolidates detected individuals, alerts, camera information, and related events in one interface.",
            },
            {
                title: "Visual event history",
                description:
                    "Keeps detection and alert records to support later review and investigation.",
            },
        ],
        benefits: [
            "Improved awareness of unknown individuals",
            "Watchlist-based monitoring",
            "Automated management alerts",
            "Identification of repeated appearances",
            "Cross-camera movement visibility",
            "Reduced dependence on manual surveillance",
            "Improved security response capabilities",
        ],
    },
];

const retroSteps = [
    {
        title: "Upload photograph",
        description:
            "The authorized user uploads a photograph of the individual they want to search for.",
    },
    {
        title: "Image processing",
        description:
            "The system processes the photograph using computer vision techniques.",
    },
    {
        title: "Historical video search",
        description:
            "EyeVision searches available historical CCTV footage for matching appearances.",
    },
    {
        title: "Identify camera appearances",
        description:
            "The system presents relevant matches with camera information and timestamps.",
    },
    {
        title: "Movement tracking",
        description:
            "The user reviews appearances across different cameras to understand movement through the premises.",
    },
    {
        title: "Review video evidence",
        description:
            "Authorized personnel open the relevant video segments for further investigation.",
    },
];

const intelSteps = [
    "CCTV cameras provide video input to the monitoring system.",
    "EyeVision processes the video streams using computer vision.",
    "Detected individuals are compared against the configured identification database and watchlists.",
    "Unknown individuals and potential watchlist matches are flagged according to configured rules.",
    "Repeated appearances and cross-camera movement are analyzed.",
    "Relevant alerts are generated and communicated to management.",
    "Authorized personnel review the event and take appropriate action.",
];


// ------------------------------------
// REUSABLE ANIMATION
// ------------------------------------

function Reveal({
    children,
    delay = 0,
    className = "",
}: {
    children: React.ReactNode;
    delay?: number;
    className?: string;
}) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 45 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{
                duration: 0.8,
                delay,
                ease: [0.22, 1, 0.36, 1],
            }}
            className={className}
        >
            {children}
        </motion.div>
    );
}


// ------------------------------------
// SECTION LABEL
// ------------------------------------

function SectionLabel({ children }: { children: React.ReactNode }) {
    return (
        <div className="mb-5 flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#727A80]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#3B454E]" />
            {children}
        </div>
    );
}

function ProductVisual({ phase }: { phase: number }) {

    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 35 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.9, ease: "easeOut" }}
            className="relative flex min-h-[390px] w-full items-center justify-center overflow-hidden p-5 sm:min-h-[480px] sm:p-10"

        >

            {/* Background decoration */}

            <div className="pointer-events-none absolute right-0 top-0 h-56 w-56 rounded-full bg-white/70 blur-3xl" />

            {phase === 1 && (
                <>
                    {/* <div className="relative z-10 w-full max-w-[440px] overflow-hidden border border-[#E6E8E9] bg-white shadow-[0_20px_60px_rgba(0,0,0,0.07)]">

                        <div className=" flex items-center justify-between border-b border-[#EBEDEF] px-5 py-4">
                            <div>
                                <p className="text-[11px] font-bold tracking-tight text-[#30383D]">
                                    EyeVision
                                </p>
                                <p className="mt-1 text-[9px] text-[#92999E]">
                                    Attendance management
                                </p>
                            </div>
                            <span className="h-2 w-2 rounded-full bg-[#78B69A]" />
                        </div>

                        <div className="p-5">
                            <div className="mb-5 flex items-center justify-between">
                                <div>
                                    <p className="text-[10px] text-[#92999E]">
                                        Today's overview
                                    </p>
                                    <h3 className="mt-1 text-xl font-semibold text-[#30383D]">
                                        Workforce attendance
                                    </h3>
                                </div>
                                <span className="bg-[#F0F2F2] px-2 py-1 text-[9px] text-[#697278]">
                                    Today
                                </span>
                            </div>

                            <div className="grid grid-cols-2 gap-3">
                                {[
                                    ["Present", "248"],
                                    ["Absent", "12"],
                                ].map(([label, value]) => (
                                    <div key={label} className="border border-[#E9EBEC] p-3">
                                        <p className="text-[10px] text-[#899197]">{label}</p>
                                        <p className="mt-2 text-2xl font-semibold text-[#343C41]">
                                            {value}
                                        </p>
                                    </div>
                                ))}
                            </div>

                            <div className="mt-5">
                                <div className="mb-3 flex justify-between">
                                    <p className="text-[11px] font-semibold text-[#343C41]">
                                        Recent attendance
                                    </p>
                                    <p className="text-[9px] text-[#92999E]">View all</p>
                                </div>

                                {[
                                    ["AR", "Employee 01", "09:02 AM"],
                                    ["SK", "Employee 02", "09:08 AM"],
                                    ["RK", "Employee 03", "09:14 AM"],
                                ].map(([initials, name, time]) => (
                                    <div
                                        key={name}
                                        className="flex items-center justify-between border-t border-[#ECEEEF] py-3"
                                    >
                                        <div className="flex items-center gap-3">
                                            <div className="flex h-8 w-8 items-center justify-center bg-[#F0F2F2] text-[10px] font-semibold text-[#3B454E]">
                                                {initials}
                                            </div>
                                            <p className="text-[10px] font-medium text-[#434B50]">
                                                {name}
                                            </p>
                                        </div>
                                        <p className="text-[9px] text-[#92999E]">{time}</p>
                                    </div>
                                ))}
                            </div>

                            <div className="mt-3 flex items-center justify-between bg-[#F2F3F3] p-3">
                                <span className="text-[10px] font-medium text-[#4D565C]">
                                    HRM integration
                                </span>
                                <span className="text-[9px] font-semibold text-[#56866F]">
                                    Connected
                                </span>
                            </div>
                        </div>
                    </div> */}
                    {/* <SmartAttendanceScene /> */}
                    <RepeatVideo src={video1} />
                </>
            )}

            {phase === 2 && (
                <>
                    {/* <div className="relative z-10 w-full max-w-[440px] border border-[#E5E7E8] bg-white shadow-[0_20px_60px_rgba(0,0,0,0.07)]">

                    <div className="flex items-center justify-between border-b border-[#ECEEEF] px-5 py-4">
                        <div>
                            <p className="text-[11px] font-bold text-[#30383D]">
                                EyeVision
                            </p>
                            <p className="mt-1 text-[9px] text-[#92999E]">
                                Retro Tracking
                            </p>
                        </div>
                        <span className="bg-[#F1F2F2] px-3 py-1 text-[9px] text-[#687279]">
                            Historical search
                        </span>
                    </div>

                    <div className="p-5">
                        <p className="text-[11px] font-semibold text-[#30383D]">
                            Search individual
                        </p>
                        <p className="mt-1 text-[9px] text-[#92999E]">
                            Upload a photograph to find matching appearances.
                        </p>

                        <div className="mt-4 flex items-center gap-4 border border-dashed border-[#D5DADD] bg-[#F8F9F9] p-4">
                            <div className="flex h-16 w-16 items-center justify-center bg-[#E9ECEC]">
                                <div className="h-10 w-8 border border-[#A9B0B3] bg-[#D8DDDF]" />
                            </div>
                            <div>
                                <p className="text-[10px] font-semibold text-[#3B454E]">
                                    Reference photograph
                                </p>
                                <p className="mt-1 text-[9px] text-[#92999E]">
                                    Image uploaded successfully
                                </p>
                            </div>
                        </div>

                        <div className="mt-5 flex items-center justify-between">
                            <p className="text-[11px] font-semibold text-[#343C41]">
                                Matching appearances
                            </p>
                            <span className="text-[9px] text-[#92999E]">
                                03 results
                            </span>
                        </div>

                        <div className="mt-3 grid grid-cols-3 gap-2">
                            {["CAM 01", "CAM 04", "CAM 08"].map((cam, i) => (
                                <div key={cam} className="border border-[#E9EBEC] p-2">
                                    <div className="relative flex h-16 items-center justify-center bg-[#E7EAEA]">
                                        <div className="h-8 w-5 bg-[#B7C0C3]" />
                                        <span className="absolute bottom-1 right-1 h-1.5 w-1.5 rounded-full bg-[#73A68C]" />
                                    </div>
                                    <p className="mt-2 text-[9px] font-semibold text-[#434B50]">
                                        {cam}
                                    </p>
                                    <p className="mt-1 text-[8px] text-[#92999E]">
                                        10:{20 + i * 12} AM
                                    </p>
                                </div>
                            ))}
                        </div>

                        <div className="mt-4 border-t border-[#ECEEEF] pt-4">
                            <p className="text-[9px] text-[#92999E]">
                                Historical appearance results
                            </p>
                            <div className="mt-2 h-1.5 w-full bg-[#ECEEEF]">
                                <div className="h-full w-[75%] bg-[#3B454E]" />
                            </div>
                        </div>
                    </div>
                </div> */}
                    {/* <RetroTrackingScene /> */}
                    <RepeatVideo src={video2} />
                </>
            )}

            {phase === 3 && (
                <>
                    {/* <div className="relative z-10 w-full max-w-[440px] border border-[#E5E7E8] bg-white shadow-[0_20px_60px_rgba(0,0,0,0.07)]">

                    <div className="flex items-center justify-between border-b border-[#ECEEEF] px-5 py-4">
                        <div>
                            <p className="text-[11px] font-bold text-[#30383D]">
                                EyeVision
                            </p>
                            <p className="mt-1 text-[9px] text-[#92999E]">
                                IntelTrace intelligence
                            </p>
                        </div>
                        <span className="flex items-center gap-2 text-[9px] text-[#65967B]">
                            <span className="h-1.5 w-1.5 rounded-full bg-[#65967B]" />
                            Monitoring active
                        </span>
                    </div>

                    <div className="p-5">
                        <p className="text-[11px] font-semibold text-[#30383D]">
                            Security intelligence
                        </p>

                        <div className="mt-4 grid grid-cols-3 gap-2">
                            {[
                                ["Cameras", "24"],
                                ["Alerts", "08"],
                                ["Events", "16"],
                            ].map(([label, value]) => (
                                <div key={label} className="bg-[#F3F4F4] p-3">
                                    <p className="text-[9px] text-[#92999E]">{label}</p>
                                    <p className="mt-2 text-xl font-semibold text-[#343C41]">
                                        {value}
                                    </p>
                                </div>
                            ))}
                        </div>

                        <div className="mt-5 flex items-center justify-between">
                            <p className="text-[11px] font-semibold text-[#343C41]">
                                Recent intelligence alerts
                            </p>
                            <span className="text-[9px] text-[#92999E]">View all</span>
                        </div>

                        {[
                            ["Unknown individual detected", "Camera 04", "Review"],
                            ["Watchlist match identified", "Camera 08", "Review"],
                            ["Repeated appearance", "Camera 12", "Review"],
                        ].map(([title, camera, action], i) => (
                            <div
                                key={title}
                                className="mt-3 flex items-center justify-between border-b border-[#ECEEEF] pb-3"
                            >
                                <div className="flex items-start gap-3">
                                    <span className={`mt-1 h-2 w-2 rounded-full ${i === 1 ? "bg-[#A87865]" : "bg-[#B6A477]"}`} />
                                    <div>
                                        <p className="text-[9px] font-semibold text-[#434B50]">
                                            {title}
                                        </p>
                                        <p className="mt-1 text-[8px] text-[#92999E]">
                                            {camera}
                                        </p>
                                    </div>
                                </div>
                                <span className="text-[8px] font-medium text-[#69747A]">
                                    {action}
                                </span>
                            </div>
                        ))}

                        <div className="mt-5 bg-[#F2F3F3] p-3">
                            <p className="text-[9px] font-semibold text-[#434B50]">
                                Centralized monitoring
                            </p>
                            <p className="mt-1 text-[8px] text-[#92999E]">
                                Intelligence and alerts in one interface.
                            </p>
                        </div>
                    </div>
                </div> */}
                    {/* <IntelTraceScene /> */}
                    <RepeatVideo src={video3} />

                </>
            )}
        </motion.div>
    );
}


// ------------------------------------
// FEATURE LIST
// ------------------------------------

function FeatureList({ items }: { items: Phase["features"] }) {
    return (
        <div className="mt-9">
            <SectionLabel>Key features</SectionLabel>

            <div>
                {items.map((item, index) => (
                    <Reveal key={item.title} delay={index * 0.04}>
                        <div className="group border-b border-[#E7E9EA] py-4 transition-colors duration-300 hover:bg-[#F8F9F9]">
                            <div className="flex items-start gap-3 px-2">
                                <span className="mt-1 text-[10px] text-[#9BA1A5]">
                                    ↗
                                </span>
                                <div>
                                    <h4 className="text-[16px] font-semibold text-[#343C41] transition-colors group-hover:text-[#68757D]">
                                        {item.title}
                                    </h4>
                                    <p className="mt-1 max-w-xl text-[14px] leading-6 text-[#858D92]">
                                        {item.description}
                                    </p>
                                </div>
                            </div>
                        </div>
                    </Reveal>
                ))}
            </div>
        </div>
    );
}


// ------------------------------------
// BENEFITS
// ------------------------------------

function Benefits({ items }: { items: string[] }) {
    return (
        <Reveal className="mt-12">
            <SectionLabel>Organizational benefits</SectionLabel>

            <div className="grid grid-cols-1 gap-x-8 sm:grid-cols-2">
                {items.map((item) => (
                    <div
                        key={item}
                        className="flex items-center gap-3 border-b border-[#E8E9EA] py-4"
                    >
                        <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#3B454E]" />
                        <p className="text-[14px] leading-5 text-[#555F65]">
                            {item}
                        </p>
                    </div>
                ))}
            </div>
        </Reveal>
    );
}


// ------------------------------------
// LIVE IMPLEMENTATION
// ------------------------------------

// function Implementation({
//     title,
//     description,
// }: {
//     title: string;
//     description: string;
// }) {
//     return (
//         <Reveal className="mt-12 border-l-2 border-[#3B454E] bg-[#F4F5F5] p-6 sm:p-8">
//             <SectionLabel>Live implementation</SectionLabel>
//             <h3 className="font-['Orbitron']text-3xl font-semibold tracking-tight text-[#30383D]">
//                 {title}
//             </h3>
//             <p className="mt-3 max-w-2xl text-sm leading-7 text-[#737D83]">
//                 {description}
//             </p>
//         </Reveal>
//     );
// }


// ------------------------------------
// HOW IT WORKS
// ------------------------------------

function ProcessList({
    title,
    items,
}: {
    title: string;
    items: string[];
}) {
    return (
        <Reveal className="mt-12">
            <SectionLabel>{title}</SectionLabel>

            <div>
                {items.map((item, index) => (
                    <div
                        key={item}
                        className="flex justify-start items-center gap-5 border-b border-[#E6E8E9] py-5"
                    >
                        <span className="text-[11px] font-semibold text-[#9AA1A5]">
                            {String(index + 1).padStart(2, "0")}
                        </span>
                        <p className="text-[14px] leading-7 text-[#626C72]">
                            {item}
                        </p>
                    </div>
                ))}
            </div>
        </Reveal>
    );
}


// ------------------------------------
// EXAMPLE APPLICATIONS
// ------------------------------------

function Applications({ items }: { items: string[] }) {
    return (
        <Reveal className="mt-12">
            <SectionLabel>Example applications</SectionLabel>

            <div className="grid grid-cols-1 gap-x-8 sm:grid-cols-2">
                {items.map((item) => (
                    <div
                        key={item}
                        className="border-b border-[#E7E9EA] py-4 text-[14px] leading-6 text-[#626C72]"
                    >
                        {item}
                    </div>
                ))}
            </div>
        </Reveal>
    );
}


// ------------------------------------
// MAIN COMPONENT
// ------------------------------------

function PhaseContent() {
    return (
        <section className="relative bg-white text-[#30383D]">

            {/* Intro */}
            <div className="mx-auto max-w-[1600px] px-5 pb-10 pt-24 sm:px-10 lg:px-20 lg:pt-32">

                <Reveal>
                    <SectionLabel>EyeVision / Platform</SectionLabel>

                    <div className="grid items-end gap-8 md:grid-cols-2">
                        <h2 className="max-w-3xl font-['Orbitron'] text-4xl font-semibold leading-[1.12] tracking-tight sm:text-5xl lg:text-[68px]">
                            Three phases.
                            <br />
                            One intelligent vision.
                        </h2>

                        <p className="max-w-md text-[1rem] leading-7 text-[#858D92] md:ml-auto">
                            From automated workforce attendance to historical
                            tracking and proactive security intelligence.
                            Explore how EyeVision brings intelligent monitoring
                            into one connected platform.
                        </p>
                    </div>
                </Reveal>
            </div>


            {/* PHASE 01 */}
            <div className="relative mx-auto max-w-[1600px] px-5 py-16 sm:px-10 lg:px-20 lg:py-24">

                <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-2 lg:gap-20">

                    {/* Left content */}
                    <div>
                        <Reveal>
                            <SectionLabel>Phase 01 / Smart Attendance</SectionLabel>

                            <h2 className="max-w-xl text-[#3B454E] font-['Orbitron'] text-4xl font-semibold leading-[1.15] tracking-tight sm:text-5xl lg:text-[58px]">
                                {phases[0].headline}
                            </h2>

                            <p className="mt-5 text-[18px] font-medium leading-6 text-[#3B454E]">
                                {phases[0].subtitle}
                            </p>

                            <p className="mt-5 max-w-xl text-[16px] leading-7 text-[#858D92]">
                                {phases[0].description}
                            </p>
                        </Reveal>

                        <FeatureList items={phases[0].features} />

                        {/* <Implementation
                            title="IRCS Cancer Hospital"
                            description="EyeVision runs as a camera-based employee attendance solution integrated with the HRM system. It automates staff attendance monitoring and helps the HR department manage attendance through one centralized system."
                        /> */}

                        <Benefits items={phases[0].benefits} />
                    </div>

                    {/* Right visual */}
                    <div className="h-fit self-start lg:sticky lg:top-24">
                        <ProductVisual phase={1} />
                        <p className="mt-4 text-[9px] uppercase tracking-[0.17em] text-[#A0A6AA]">
                            01 / Workforce attendance interface
                        </p>
                    </div>

                </div>
            </div>


            {/* PHASE 02 */}
            <div className="">
                <div className="mx-auto max-w-[1600px] px-5 py-16 sm:px-10 lg:px-20 lg:py-24">

                    <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-2 lg:gap-20">

                        {/* Left visual */}
                        <div className="order-2 h-fit self-start lg:order-1 lg:sticky lg:top-24">
                            <ProductVisual phase={2} />
                            <p className="mt-4 text-[9px] uppercase tracking-[0.17em] text-[#A0A6AA]">
                                02 / Historical search interface
                            </p>
                        </div>

                        {/* Right content */}
                        <div className="order-1 lg:order-2">
                            <Reveal>
                                <SectionLabel>Phase 02 / Retro Tracking</SectionLabel>

                                <h2 className="max-w-xl font-['Orbitron'] text-[#3B454E] text-4xl font-semibold leading-[1.15] tracking-tight sm:text-5xl lg:text-[58px]">
                                    {phases[1].headline}
                                </h2>

                                <p className="mt-5 text-[16px] font-medium leading-6 text-[#3B454E]">
                                    {phases[1].subtitle}
                                </p>

                                <p className="mt-5 max-w-xl text-[18px] leading-7 text-[#858D92]">
                                    {phases[1].description}
                                </p>
                            </Reveal>

                            <ProcessList
                                title="How retro tracking works"
                                items={retroSteps.map(
                                    (step) => `${step.title}. ${step.description}`
                                )}
                            />

                            <FeatureList items={phases[1].features} />

                            <Applications
                                items={[
                                    "Locating an individual who previously visited the premises",
                                    "Investigating security incidents",
                                    "Identifying an individual's movement across different departments",
                                    "Searching for a missing visitor or person",
                                    "Reviewing an individual's historical presence within an institution",
                                    "Supporting investigations involving possible unauthorized access",
                                ]}
                            />

                            <Benefits items={phases[1].benefits} />
                        </div>

                    </div>
                </div>
            </div>


            {/* PHASE 03 */}
            <div className="mx-auto max-w-[1600px] px-5 py-16 sm:px-10 lg:px-20 lg:py-24">

                <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-2 lg:gap-20">

                    {/* Left content */}
                    <div>
                        <Reveal>
                            <SectionLabel>Phase 03 / IntelTrace</SectionLabel>

                            <h2 className="font-['Orbitron'] text-[#3B454E] max-w-xl text-4xl font-semibold leading-[1.15] tracking-tight sm:text-5xl lg:text-[58px]">
                                {phases[2].headline}
                            </h2>

                            <p className="mt-5 text-[18px] font-medium leading-6 text-[#3B454E]">
                                {phases[2].subtitle}
                            </p>

                            <p className="mt-5 max-w-xl text-[16px] leading-7 text-[#858D92]">
                                {phases[2].description}
                            </p>
                        </Reveal>

                        <FeatureList items={phases[2].features} />

                        <ProcessList
                            title="How IntelTrace works"
                            items={intelSteps}
                        />

                        {/* <Implementation
                            title="NMCH"
                            description="EyeVision identifies unknown individuals and sends alerts to management. The system supports institutional security by notifying management when someone who needs identification or verification is detected within the monitored premises. It shows how EyeVision extends CCTV beyond recording into identification and proactive monitoring."
                        /> */}

                        <Benefits items={phases[2].benefits} />
                    </div>

                    {/* Right visual */}
                    <div className="h-fit self-start lg:sticky lg:top-24">
                        <ProductVisual phase={3} />
                        <p className="mt-4 text-[9px] uppercase tracking-[0.17em] text-[#A0A6AA]">
                            03 / Security intelligence interface
                        </p>
                    </div>

                </div>
            </div>

        </section>
    );
}

export default PhaseContent;
