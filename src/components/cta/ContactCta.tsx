
import { motion } from "motion/react";
import {
  ArrowUpRight,
  Mail,
  Phone,
  MapPin,
  ShieldCheck,
  ScanEye,
} from "lucide-react";

const contactItems = [
  {
    icon: Mail,
    label: "EMAIL US",
    value: "info@eyevision.ai",
    href: "mailto:info@eyevision.ai",
  },
  {
    icon: Phone,
    label: "CALL US",
    value: "+91 XXXXX XXXXX",
    href: "tel:+91XXXXXXXXXX",
  },
  {
    icon: MapPin,
    label: "OUR LOCATION",
    value: "India",
    href: "#contact",
  },
];

export default function ContactCta() {
  return (
    <section
      id="contact"
      className="relative isolate overflow-hidden bg-white px-5 py-20 sm:px-8 lg:py-28"
    >
      {/* Background Grid */}
      <div
        className="pointer-events-none absolute inset-0 -z-10 opacity-[0.035]"
        style={{
          backgroundImage:
            "linear-gradient(#3B454E 1px, transparent 1px), linear-gradient(90deg, #3B454E 1px, transparent 1px)",
          backgroundSize: "45px 45px",
        }}
      />

      {/* Decorative Circles */}
      <div className="pointer-events-none absolute -right-40 -top-40 -z-10 h-[450px] w-[450px] rounded-full border border-[#3B454E]/10" />
      <div className="pointer-events-none absolute -right-20 -top-20 -z-10 h-[320px] w-[320px] rounded-full border border-[#3B454E]/10" />

      <div className="mx-auto max-w-7xl">

        <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-2 lg:gap-20">

          {/* LEFT CONTENT */}
          <motion.div
            initial={{ opacity: 0, x: -35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >

            {/* Label */}
            <div className="mb-7 inline-flex items-center gap-2 border border-[#3B454E]/20 px-4 py-2">
              <span className="h-2 w-2 animate-pulse rounded-full bg-[#3B454E]" />

              <span className="font-['Orbitron'] text-[9px] font-semibold tracking-[2px] text-[#3B454E]">
                LET'S CONNECT
              </span>
            </div>

            {/* Heading */}
            <h2 className="font-['Orbitron'] text-3xl font-bold leading-[1.35] text-[#3B454E] sm:text-4xl lg:text-5xl">
              Let's Build
              <span className="block text-[#89939B]">
                Intelligent
              </span>
              <span className="block">
                Security Together.
              </span>
            </h2>

            {/* Description */}
            <p className="mt-7 max-w-lg text-sm leading-7 text-[#69747D] sm:text-base">
              Ready to transform your surveillance infrastructure?
              Connect with our team and discover how EyeVision brings
              intelligent monitoring, visual tracking, and AI-powered
              security to your organization.
            </p>

            {/* CTA Button */}
            <a
              href="mailto:info@eyevision.ai"
              className="group mt-9 inline-flex items-center gap-4 bg-[#3B454E] px-7 py-4 rounded-2xl text-[10px] font-semibold tracking-[1.5px] text-white transition-all duration-300 hover:bg-[#252E35] sm:text-xs"
            >
              START A CONVERSATION

              <ArrowUpRight
                size={18}
                className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
              />
            </a>

            {/* Trust text */}
            <div className="mt-10 flex items-center gap-3">
              <ShieldCheck size={20} className="text-[#3B454E]" />

              <p className="font-['Orbitron'] text-[9px] tracking-wider text-[#69747D]">
                POWERED BY COMPUTER VISION
              </p>
            </div>

          </motion.div>

          {/* RIGHT CONTACT CARD */}
          <motion.div
            initial={{ opacity: 0, x: 35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >

            {/* Card */}
            <div className="relative border border-[#3B454E]/15 bg-white p-6 shadow-[0_15px_60px_rgba(59,69,78,0.06)] sm:p-9">

              {/* Card Header */}
              <div className="flex items-center justify-between border-b border-[#3B454E]/15 pb-7">

                <div>
                  <span className="font-['Orbitron'] text-[9px] tracking-[2px] text-[#89939B]">
                    CONTACT INFORMATION
                  </span>

                  <h3 className="mt-3 font-['Orbitron'] text-lg font-bold text-[#3B454E] sm:text-xl">
                    Get In Touch
                  </h3>
                </div>

                <div className="flex h-12 w-12 items-center justify-center bg-[#3B454E] text-white">
                  <ScanEye size={23} />
                </div>

              </div>

              {/* Contact Details */}
              <div className="mt-5 flex flex-col">

                {contactItems.map((item, index) => {
                  const Icon = item.icon;

                  return (
                    <motion.a
                      key={item.label}
                      href={item.href}
                      whileHover={{ x: 5 }}
                      transition={{ duration: 0.25 }}
                      className={`group flex items-center gap-5 py-6 ${
                        index !== contactItems.length - 1
                          ? "border-b border-[#3B454E]/10"
                          : ""
                      }`}
                    >

                      <div className="flex h-12 w-12 shrink-0 items-center justify-center border border-[#3B454E]/15 text-[#3B454E] transition-all duration-300 group-hover:bg-[#3B454E] group-hover:text-white">
                        <Icon size={20} />
                      </div>

                      <div className="min-w-0 flex-1">
                        <p className="font-['Orbitron'] text-[9px] tracking-[1.5px] text-[#89939B]">
                          {item.label}
                        </p>

                        <p className="mt-2 break-words text-sm font-medium text-[#3B454E] sm:text-base">
                          {item.value}
                        </p>
                      </div>

                      <ArrowUpRight
                        size={18}
                        className="shrink-0 text-[#3B454E] transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
                      />

                    </motion.a>
                  );
                })}

              </div>

              {/* Bottom Status */}
              <div className="mt-5 flex items-center justify-between border-t border-[#3B454E]/15 pt-6">

                <span className="font-['Orbitron'] text-[9px] tracking-wider text-[#69747D]">
                  EYE VISION INTELLIGENCE
                </span>

                <div className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-green-500" />

                  <span className="font-['Orbitron'] text-[9px] tracking-wider text-[#3B454E]">
                    CONNECT WITH US
                  </span>
                </div>

              </div>

            </div>

            {/* Decorative corner */}
            <div className="absolute -bottom-3 -right-3 -z-10 h-24 w-24 border-b-2 border-r-2 border-[#3B454E]/30" />

          </motion.div>

        </div>
      </div>
    </section>
  );
}
