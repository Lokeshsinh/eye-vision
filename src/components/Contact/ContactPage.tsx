
import { useState } from "react";
import { motion, AnimatePresence, } from "motion/react";
import { ChevronDown, Check, ScanEye } from "lucide-react";
import contact from '../../assets/Contact/Contact.jpg'
interface ContactPageProps {
    imageSrc?: string;
}


export default function ContactPage({
    imageSrc = contact,
}: ContactPageProps) {

    const WHATSAPP_NUMBER = "919876543210"; // Replace with your WhatsApp number

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        phone: "",
        company: "",
        interest: "",
        subject: "",
        message: "",
    });

    const [selectedImage, setSelectedImage] = useState<File | null>(null);

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        const whatsappMessage = `
EYEVISION - NEW ENQUIRY

Name: ${formData.name}
Email: ${formData.email}
Phone: ${formData.phone}
Company: ${formData.company}

Interested In: ${formData.interest}
Subject: ${formData.subject}

Message:
${formData.message}
    `;

        // Share details and image through the device share menu
        if (selectedImage && navigator.share) {
            try {
                const shareData = {
                    title: "EyeVision Enquiry",
                    text: whatsappMessage,
                    files: [selectedImage],
                };

                if (navigator.canShare?.({ files: [selectedImage] })) {
                    await navigator.share(shareData);
                    return;
                }
            } catch (error) {
                if (error instanceof Error && error.name === "AbortError") {
                    return;
                }
            }
        }

        // Fallback: open WhatsApp with enquiry details
        const whatsappURL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
            whatsappMessage
        )}`;

        window.open(whatsappURL, "_blank", "noopener,noreferrer");
    };
    const products = [
        {
            id: "Smart Attendance",
            number: "01",
            description: "Intelligent attendance monitoring",
        },
        {
            id: "Retro Tracking",
            number: "02",
            description: "Historical visual search",
        },
        {
            id: "IntelTrace",
            number: "03",
            description: "Advanced visual intelligence",
        },
        {
            id: "Complete Platform",
            number: "04",
            description: "Complete EyeVision ecosystem",
        },
    ];

    const [productOpen, setProductOpen] = useState(false);


    return (
        <section className="min-h-screen w-full bg-white px-4 py-10 text-[#3B454E] sm:px-6 lg:px-25 lg:py-16">

            <div className="mx-auto max-w-[1450px]">

                {/* BRAND HEADING */}
                <motion.div
                    initial={{ opacity: 0, y: -30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7 }}
                    className="mb-10 text-center"
                >
                    <p className="mb-3 text-xs tracking-[0.4em] text-[#8B949C]">
                        SEE BEYOND SURVEILLANCE
                    </p>

                    <h1 className="font-['Orbitron'] text-4xl font-bold tracking-wider sm:text-4xl lg:text-6xl">
                        EYEVISION
                    </h1>

                    <div className="mx-auto mt-5 h-[2px] w-20 bg-[#3B454E]" />
                </motion.div>

                {/* MAIN CONTACT CONTAINER */}
                <div className="mt-10 grid min-h-[600px] overflow-hidden border border-[#E5E8EB] lg:grid-cols-2">

                    {/* LEFT IMAGE */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.9 }}
                        className="group relative min-h-[350px] overflow-hidden bg-[#E9ECEF] sm:min-h-[450px] lg:min-h-[650px]"
                    >
                        <img
                            src={imageSrc}
                            alt="EyeVision intelligent video surveillance"
                            className="absolute inset-0 h-full w-full object-cover transition-transform duration-1000 group-hover:scale-105"
                        />

                        {/* IMAGE OVERLAY */}
                        <div className="absolute inset-0 bg-gradient-to-t from-[#101820]/90 via-[#101820]/20 to-transparent" />

                        {/* <div className="absolute bottom-0 left-0 z-10 p-7 text-white sm:p-10 lg:p-12">

                            <motion.p
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.5, duration: 0.7 }}
                                className="mb-4 font-['Orbitron'] text-xs tracking-[0.3em] text-white/70"
                            >
                                INTELLIGENT VIDEO INTELLIGENCE
                            </motion.p>

                            <h2 className="max-w-lg font-['Orbitron'] text-2xl font-bold leading-relaxed sm:text-3xl lg:text-4xl">
                                See Beyond Surveillance.
                                <span className="mt-2 block text-white/70">
                                    Move Towards Intelligence.
                                </span>
                            </h2>

                            <p className="mt-5 max-w-md text-sm leading-7 text-white/75">
                                Transform conventional CCTV infrastructure
                                into an intelligent monitoring, tracking
                                and security management ecosystem.
                            </p>

                            <div className="mt-8 h-[2px] w-16 bg-white" />
                        </div> */}
                    </motion.div>

                    {/* RIGHT CONTACT FORM */}

                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.9, delay: 0.15 }}
                        className="flex flex-col justify-center bg-white px-6 py-12 sm:px-8 lg:px-10 xl:px-13"
                    >
                        <div className="mx-auto w-full max-w-[600px]">

                            <p className="mb-3 text-center font-['Orbitron'] text-[10px] font-semibold tracking-[0.35em] text-[#929BA2]">
                                LET'S CONNECT
                            </p>

                            <h2 className="text-center font-['Orbitron'] text-2xl font-bold text-[#3B454E] sm:text-3xl">
                                Get In Touch
                            </h2>

                            <p className="mx-auto mt-4 max-w-md text-center text-sm leading-7 text-[#707A83]">
                                Tell us about your requirements. Our team will help you
                                explore the right EyeVision intelligence solution.
                            </p>


                            <form onSubmit={handleSubmit} className="mt-6 space-y-3">

                                {/* TWO COLUMN INPUTS */}
                                <div className="grid grid-cols-2 gap-2">

                                    <input
                                        type="text"
                                        required
                                        placeholder="Full name *"
                                        value={formData.name}
                                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                        className="h-14 w-full min-w-0 border border-[#DDE1E4] px-4 text-[15px] text-[#3B454E] outline-none placeholder:text-[#A1A8AE] transition-all focus:border-[#3B454E]"
                                    />

                                    <input
                                        type="email"
                                        required
                                        placeholder="Email address *"
                                        value={formData.email}
                                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                        className="h-14 w-full min-w-0 border border-[#DDE1E4] px-4 text-[15px] text-[#3B454E] outline-none placeholder:text-[#A1A8AE] transition-all focus:border-[#3B454E]"
                                    />

                                    <input
                                        type="tel"
                                        required
                                        placeholder="Phone number *"
                                        value={formData.phone}
                                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                                        className="h-14 w-full min-w-0 border border-[#DDE1E4] px-4 text-[15px] text-[#3B454E] outline-none placeholder:text-[#A1A8AE] transition-all focus:border-[#3B454E]"
                                    />

                                    <input
                                        type="text"
                                        placeholder="Company"
                                        value={formData.company}
                                        onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                                        className="h-14 w-full min-w-0 border border-[#DDE1E4] px-4 text-[15px] text-[#3B454E] outline-none placeholder:text-[#A1A8AE] transition-all focus:border-[#3B454E]"
                                    />


                                    <div className="relative w-full">
                                        {/* SELECT BUTTON */}
                                        <button
                                            type="button"
                                            onClick={() => setProductOpen(!productOpen)}
                                            className={`group flex h-14 w-full items-center justify-between border bg-white px-4 text-left transition-all duration-300 ${productOpen
                                                ? "border-[#3B454E]"
                                                : "border-[#DDE1E4] hover:border-[#3B454E]"
                                                }`}
                                        >
                                            <div className="flex items-center gap-3">
                                                <div className="flex h-9 w-9 items-center justify-center bg-[#F1F3F4] text-[#3B454E]">
                                                    <ScanEye size={18} />
                                                </div>

                                                <div>
                                                    <p className="text-[8px] tracking-[0.2em] text-[#929BA2]">
                                                        PRODUCT SELECTION
                                                    </p>
                                                    <p className="mt-1 text-[14px] font-semibold text-[#3B454E]">
                                                        {formData.interest || "Choose your solution"}
                                                    </p>
                                                </div>
                                            </div>

                                            <ChevronDown
                                                size={18}
                                                className={`text-[#3B454E] transition-transform duration-300 ${productOpen ? "rotate-180" : ""
                                                    }`}
                                            />
                                        </button>

                                        {/* DROPDOWN OPTIONS */}
                                        <AnimatePresence>
                                            {productOpen && (
                                                <motion.div
                                                    initial={{ opacity: 0, y: -8, scale: 0.98 }}
                                                    animate={{ opacity: 1, y: 0, scale: 1 }}
                                                    exit={{ opacity: 0, y: -8, scale: 0.98 }}
                                                    transition={{ duration: 0.2 }}
                                                    className="absolute left-0 top-full z-50 mt-2 w-full border border-[#DDE1E4] bg-white p-2 shadow-[0_15px_35px_rgba(30,40,50,0.12)]"
                                                >
                                                    <p className="px-3 py-2 text-[8px] tracking-[0.2em] text-[#929BA2]">
                                                        EXPLORE OUR SOLUTIONS
                                                    </p>

                                                    {products.map((product) => (
                                                        <button
                                                            key={product.id}
                                                            type="button"
                                                            onClick={() => {
                                                                setFormData({
                                                                    ...formData,
                                                                    interest: product.id,
                                                                });
                                                                setProductOpen(false);
                                                            }}
                                                            className={`group flex w-full items-center gap-3 border-b border-[#F0F1F2] px-3 py-3 text-left transition-all last:border-0 hover:bg-[#F4F6F7] ${formData.interest === product.id
                                                                ? "bg-[#F1F3F4]"
                                                                : ""
                                                                }`}
                                                        >
                                                            <span className="text-xs font-bold text-[#A1AAB1] transition-colors group-hover:text-[#3B454E]">
                                                                {product.number}
                                                            </span>

                                                            <div className="min-w-0 flex-1">
                                                                <p className="text-[10px] font-semibold text-[#3B454E]">
                                                                    {product.id}
                                                                </p>
                                                                <p className="mt-1 text-[10px] text-[#929BA2]">
                                                                    {product.description}
                                                                </p>
                                                            </div>

                                                            {formData.interest === product.id && (
                                                                <Check size={16} className="text-[#3B454E]" />
                                                            )}
                                                        </button>
                                                    ))}
                                                </motion.div>
                                            )}
                                        </AnimatePresence>
                                    </div>

                                    <input
                                        type="text"
                                        required
                                        placeholder="Subject *"
                                        value={formData.subject}
                                        onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                                        className="h-14 w-full min-w-0 border border-[#DDE1E4] px-4 text-[15px] text-[#3B454E] outline-none placeholder:text-[#A1A8AE] transition-all focus:border-[#3B454E]"
                                    />

                                </div>

                                {/* MESSAGE */}
                                <textarea
                                    required
                                    rows={2}
                                    placeholder="Your requirements *"
                                    value={formData.message}
                                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                                    className="w-full resize-none border border-[#DDE1E4] px-3 py-4 text-[15px] text-[#3B454E] outline-none placeholder:text-[#A1A8AE] focus:border-[#3B454E]"
                                />

                                {/* IMAGE UPLOAD */}
                                <label
                                    htmlFor="enquiry-image"
                                    className="flex h-11 cursor-pointer items-center justify-center gap-3 border border-dashed border-[#BFC6CC] text-[10px] text-[#3B454E] transition hover:border-[#3B454E]"
                                >
                                    + ATTACH IMAGE
                                    <span className="text-[#929BA2]">PNG / JPG / WEBP</span>
                                </label>

                                <input
                                    id="enquiry-image"
                                    type="file"
                                    accept="image/png,image/jpeg,image/webp"
                                    className="hidden"
                                    onChange={(e) => {
                                        const file = e.target.files?.[0];
                                        if (file && file.size > 10 * 1024 * 1024) {
                                            alert("Image must be smaller than 10 MB");
                                            e.target.value = "";
                                            return;
                                        }
                                        setSelectedImage(file || null);
                                    }}
                                />

                                {selectedImage && (
                                    <div className="flex items-center justify-between text-[10px] text-[#3B454E]">
                                        <span className="max-w-[80%] truncate">{selectedImage.name}</span>
                                        <button type="button" onClick={() => {
                                            setSelectedImage(null);
                                            const input = document.getElementById("enquiry-image") as HTMLInputElement;
                                            if (input) input.value = "";
                                        }} className="text-red-500">
                                            Remove
                                        </button>
                                    </div>
                                )}

                                {/* SUBMIT */}
                                <motion.button
                                    type="submit"
                                    whileHover={{ backgroundColor: "#3B454E", color: "#FFFFFF" }}
                                    whileTap={{ scale: 0.98 }}
                                    className="cursor-pointer h-16 w-full border border-[#3B454E] bg-white text-[16px] font-semibold tracking-[0.2em] text-[#3B454E] transition-colors"
                                >
                                    SEND ENQUIRY
                                </motion.button>

                            </form>


                            {/* PRODUCT PHASES */}
                            <div className="mt-9">

                                <p className="mb-5 text-center font-['Orbitron'] text-[9px] font-bold tracking-[0.2em]">
                                    EXPLORE OUR PLATFORM
                                </p>

                                <div className="grid grid-cols-3 gap-2 border-t border-[#E5E8EB] pt-5 text-center">

                                    <div>
                                        <p className="font-['Orbitron'] text-xs font-bold">01</p>
                                        <p className="mt-2 text-[9px] font-semibold tracking-wider text-[#87919A]">
                                            SMART<br />ATTENDANCE
                                        </p>
                                    </div>

                                    <div className="border-x border-[#E5E8EB]">
                                        <p className="font-['Orbitron'] text-xs font-bold">02</p>
                                        <p className="mt-2 text-[9px] font-semibold tracking-wider text-[#87919A]">
                                            RETRO<br />TRACKING
                                        </p>
                                    </div>

                                    <div>
                                        <p className="font-['Orbitron'] text-xs font-bold">03</p>
                                        <p className="mt-2 text-[9px] font-semibold tracking-wider text-[#87919A]">
                                            INTELTRACE
                                        </p>
                                    </div>

                                </div>
                            </div>

                        </div>
                    </motion.div>

                </div>

                {/* BOTTOM FOOTER */}
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="flex flex-col items-center justify-between gap-3 py-7 text-center sm:flex-row sm:text-left"
                >
                    <p className="font-['Orbitron'] text-[10px] font-semibold tracking-[0.2em]">
                        EYEVISION
                    </p>

                    <p className="text-xs text-[#929BA2]">
                        Powered by Computer Vision. Driven by Intelligence.
                    </p>
                </motion.div>

            </div>
        </section>
    );
}
