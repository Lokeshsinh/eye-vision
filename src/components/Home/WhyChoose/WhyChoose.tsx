
import { useEffect, useRef } from "react";
import * as THREE from "three";
import { motion, useMotionValue, useSpring } from "motion/react";
import {
    GraduationCap,
    Building2,
    Factory,
    Store,
    ArrowUpRight,
    HeartPulse,
} from "lucide-react";
import camera from '../../../assets/whychoose/camera.png'
import whyChoose from '../../../assets/whychoose/whoChoose.jpg'
import whyChoose1 from '../../../assets/whychoose/whyChoose1.jpg'

type Industry = {
    id: number;
    title: string;
    description: string;
    icon: React.ElementType;
};
const industries = [
    {
        title: "Healthcare",
        number: "01",
        icon: HeartPulse,
        image: "/images/healthcare.jpg",
        description:
            "Staff attendance, visitor movement investigation, unknown-person detection and watchlist monitoring across hospital premises.",
    },
    {
        title: "Education",
        number: "02",
        icon: GraduationCap,
        description:
            "Staff attendance, campus movement tracking, unknown visitor detection and security alerts.",
    },
    {
        title: "Corporate Offices",
        number: "03",
        icon: Building2,
        description:
            "Attendance, employee and visitor identification, historical investigation and premises security.",
    },
    {
        title: "Commercial Sites",
        number: "04",
        icon: Store,
        description:
            "Staff attendance, visitor movement analysis, historical CCTV search and incident investigation.",
    },
    {
        title: "Industrial Facilities",
        number: "05",
        icon: Factory,
        image: "/images/industrial.jpg",
        description:
            "Workforce attendance, movement tracking across facilities and automated alerts for unknown individuals.",
    },
];

const industriess: Industry[] = [
    {
        id: 1,
        title: "Education",
        description:
            "Staff attendance, campus movement tracking, unknown visitor detection and security alerts.",
        icon: GraduationCap,
    },
    {
        id: 2,
        title: "Corporate Offices",
        description:
            "Attendance, employee and visitor identification, historical investigation and premises security.",
        icon: Building2,
    },
    {
        id: 3,
        title: "Industrial Facilities",
        description:
            "Workforce attendance, movement tracking across facilities and automated alerts for unknown individuals.",
        icon: Factory,
    },
    {
        id: 4,
        title: "Commercial Sites",
        description:
            "Staff attendance, visitor movement analysis, historical CCTV search and incident investigation.",
        icon: Store,
    },
];


function Camera3D() {
    const mountRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const container = mountRef.current;
        if (!container) return;

        const scene = new THREE.Scene();

        const camera = new THREE.PerspectiveCamera(
            35,
            container.clientWidth / container.clientHeight,
            0.1,
            100
        );

        camera.position.z = 8;

        const renderer = new THREE.WebGLRenderer({
            alpha: true,
            antialias: true,
        });

        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        renderer.setSize(container.clientWidth, container.clientHeight);
        renderer.outputColorSpace = THREE.SRGBColorSpace;

        container.appendChild(renderer.domElement);

        scene.add(new THREE.AmbientLight(0xffffff, 1.8));

        const light = new THREE.DirectionalLight(0xffffff, 3);
        light.position.set(3, 5, 6);
        scene.add(light);

        const blueLight = new THREE.PointLight(0x4a91ff, 15, 10);
        blueLight.position.set(-3, 1, 3);
        scene.add(blueLight);

        const device = new THREE.Group();
        scene.add(device);

        const dark = new THREE.MeshPhysicalMaterial({
            color: "#171c23",
            metalness: 0.8,
            roughness: 0.2,
            clearcoat: 1,
        });

        const silver = new THREE.MeshStandardMaterial({
            color: "#8995a3",
            metalness: 0.85,
            roughness: 0.25,
        });

        const glass = new THREE.MeshPhysicalMaterial({
            color: "#101e39",
            metalness: 0.9,
            roughness: 0.08,
            clearcoat: 1,
        });

        // Camera head
        const head = new THREE.Mesh(
            new THREE.SphereGeometry(0.85, 48, 48),
            dark
        );

        head.scale.set(0.75, 1.05, 0.65);
        head.position.y = 0.6;
        device.add(head);

        // Camera body
        const body = new THREE.Mesh(
            new THREE.CapsuleGeometry(0.48, 0.8, 8, 24),
            silver
        );

        body.position.y = -0.65;
        body.scale.set(1, 1.1, 0.8);
        device.add(body);

        // Camera lens
        const lensGroup = new THREE.Group();
        lensGroup.position.set(0, 0.55, 0.53);
        device.add(lensGroup);

        const lens = new THREE.Mesh(
            new THREE.CylinderGeometry(0.24, 0.29, 0.22, 48),
            dark
        );

        lens.rotation.x = Math.PI / 2;
        lensGroup.add(lens);

        const glassLens = new THREE.Mesh(
            new THREE.SphereGeometry(0.19, 32, 32),
            glass
        );

        glassLens.position.z = 0.13;
        lensGroup.add(glassLens);

        const ring = new THREE.Mesh(
            new THREE.TorusGeometry(0.25, 0.035, 12, 64),
            silver
        );

        ring.position.z = 0.15;
        lensGroup.add(ring);

        // Side camera sensors
        [-1, 1].forEach((side) => {
            const arm = new THREE.Mesh(
                new THREE.CylinderGeometry(0.09, 0.12, 0.75, 24),
                dark
            );

            arm.position.set(side * 0.75, -0.25, 0);
            arm.rotation.z = side * -0.3;
            device.add(arm);

            const joint = new THREE.Mesh(
                new THREE.SphereGeometry(0.23, 32, 32),
                silver
            );

            joint.position.set(side * 0.85, 0.05, 0.1);
            device.add(joint);

            const sensor = new THREE.Mesh(
                new THREE.SphereGeometry(0.12, 24, 24),
                glass
            );

            sensor.position.set(side * 0.85, 0.05, 0.28);
            device.add(sensor);
        });

        // Scanning rings
        const rings = new THREE.Group();
        device.add(rings);

        [1.3, 1.48, 1.65].forEach((radius, index) => {
            const scanRing = new THREE.Mesh(
                new THREE.TorusGeometry(radius, 0.009, 8, 100),
                new THREE.MeshBasicMaterial({
                    color: "#347acb",
                    transparent: true,
                    opacity: 0.38 - index * 0.08,
                })
            );

            scanRing.rotation.x = Math.PI / 2.4;
            rings.add(scanRing);
        });

        device.scale.setScalar(1.12);
        device.position.y = -0.05;

        const clock = new THREE.Clock();
        let frame = 0;

        const animate = () => {
            frame = requestAnimationFrame(animate);

            const time = clock.getElapsedTime();

            device.position.y = -0.05 + Math.sin(time) * 0.09;
            device.rotation.y = Math.sin(time * 0.5) * 0.12;
            device.rotation.x = Math.sin(time * 0.7) * 0.035;

            rings.rotation.z = time * 0.3;
            lensGroup.rotation.y = Math.sin(time * 0.8) * 0.08;

            renderer.render(scene, camera);
        };

        animate();

        const resize = () => {
            if (!container) return;

            camera.aspect =
                container.clientWidth / container.clientHeight;

            camera.updateProjectionMatrix();

            renderer.setSize(
                container.clientWidth,
                container.clientHeight
            );
        };

        window.addEventListener("resize", resize);

        return () => {
            cancelAnimationFrame(frame);
            window.removeEventListener("resize", resize);

            scene.traverse((object) => {
                if (object instanceof THREE.Mesh) {
                    object.geometry.dispose();

                    const materials = Array.isArray(object.material)
                        ? object.material
                        : [object.material];

                    materials.forEach((material) => material.dispose());
                }
            });

            renderer.dispose();
            container.removeChild(renderer.domElement);
        };
    }, []);

    return (
        <div
            ref={mountRef}
            className="absolute bottom-[-12%] left-1/2 z-20 h-[115%] w-[44%] -translate-x-1/2 pointer-events-none"
        />
    );
}

function SideCard({
    item,
}: {
    item: (typeof industries)[number];
}) {
    const Icon = item.icon;

    return (
        <article
            className="group relative min-w-0 overflow-hidden rounded-xl bg-cover bg-center text-white transition-all duration-500 hover:-translate-y-1"
            style={{ backgroundImage: `url(${item.image})` }}
        >
            <div className="absolute inset-0 bg-gradient-to-b from-slate-950/10 via-slate-950/20 to-slate-950/95 transition-opacity duration-500 group-hover:opacity-90" />

            <div className="absolute left-4 right-4 top-4 flex items-center justify-between">
                <span className="text-[9px] tracking-widest">
                    {item.number} / 05
                </span>
                <Icon size={19} />
            </div>

            <div className="absolute bottom-4 left-4 right-4">
                <span className="text-[8px] tracking-[3px] text-blue-200">
                    EYEVISION INTELLIGENCE
                </span>

                <h2 className="mt-2 text-xl font-bold">
                    {item.title}
                </h2>

                <p className="mt-2 text-[10px] leading-relaxed text-white/80">
                    {item.description}
                </p>

                <ArrowUpRight className="mt-3 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" size={20} />
            </div>
        </article>
    );
}

function InfoCard({
    item,
}: {
    item: (typeof industries)[number];
}) {
    const Icon = item.icon;

    return (
        <article className="group flex min-w-0 flex-col rounded-xl bg-white p-3 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
            <div className="flex items-center justify-between text-slate-400">
                <span className="text-[8px] tracking-wider">
                    {item.number} / 05
                </span>
                <Icon size={19} className="text-[#315f92]" />
            </div>

            <h3 className="mt-4 text-sm font-bold leading-snug text-slate-800">
                {item.title}
            </h3>

            <p className="mt-2 text-[9px] leading-relaxed text-slate-500">
                {item.description}
            </p>

            <div className="mt-auto flex items-center justify-between pt-3 text-[9px] text-blue-800">
                Discover more
                <ArrowUpRight size={15} />
            </div>
        </article>
    );
}

export default function WhyChoose() {
    return (
        <main className="mx-auto w-full max-w-[1600px] overflow-hidden p-2">
            <section className="relative isolate h-[270px] overflow-hidden rounded-xl min-[1100px]:h-[330px]">
                <div className="absolute left-1/2 top-1/2 z-0 w-full -translate-x-1/2 -translate-y-1/2 text-center">
                    <h1 className="whitespace-nowrap text-[clamp(50px,17vw,120px)] font-['Orbitron'] font-medium leading-none tracking-[-8px] text-[#3B454E]">
                        WHY EYEVISION
                    </h1>
                </div>

                <Camera3D />
            </section>

            {/* ASYMMETRIC CARD LAYOUT */}

            <div className="flex flex-col justify-center items-center mt-[40px] px-4 pb-10">
                <div className="w-full max-w-[1400px] flex flex-col gap-5">
                    <div className="relative w-full max-w-[1400px] h-[520px] overflow-hidden border border-gray-300 rounded-2xl">
                        <div className="absolute left-10 top-5 z-20">
                            <h2 className="text-[2rem] font-semibold tracking-tight text-[#24282D]">
                                Healthcare
                            </h2>
                            <p className="mt-1 text-[14px] text-gray-400">
                                Intelligent Vision. Advanced Technology.
                            </p>
                        </div>
                        <div className="absolute inset-0 flex items-center justify-center">
                            <h1 className="whitespace-nowrap text-[8rem] font-semibold leading-none tracking-[-0.07em] text-[#3B454E] font-['Orbitron'] font-semobold">
                                HEALTHCARE
                            </h1>
                        </div>
                        <div className="absolute bottom-0 left-1/2 z-10 flex -translate-x-1/2 justify-center">
                            <img
                                src={camera}
                                alt="EyeVision Product"
                                className="h-[490px] w-auto object-contain object-bottom"
                            />
                        </div>
                        <div className="absolute bottom-10 left-10 z-20">
                            <p className="text-[1.2rem] leading-tight text-black text-gray-500 w-[500px]">
                                Staff attendance, visitor movement investigation, unknown-person detection and watchlist monitoring across hospital premises.
                            </p>
                        </div>
                    </div>

                    <section className="w-full py-[5px]">
                        <div className="grid grid-cols-1 gap-3 md:grid-cols-12">

                            {/* Education */}

                            <div className="group relative flex h-[240px] flex-col justify-between overflow-hidden rounded-xl bg-[#064A9B] p-7 text-white md:col-span-4 md:row-span-2 md:min-h-[410px] md:p-9
                            ">
                                <img
                                    src={whyChoose}
                                    alt="Education"
                                    className="absolute inset-0 h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                                />
                                <div className="absolute inset-0 bg-black/70" />
                                <div className="relative z-10">
                                    <p className="text-[10px] uppercase tracking-[0.2em] text-white/80">
                                        01 /Industrial facilities
                                    </p>
                                    <h3 className="mt-8 max-w-[280px] text-4xl font-light leading-tight tracking-tight md:text-5xl font-['Orbitron']">
                                        {industriess[0].title}
                                    </h3>

                                </div>
                                <p className="relative z-10 max-w-[350px] text-[1rem] leading-7 text-white/90">
                                    {industriess[0].description}
                                </p>

                            </div>


                            {/* Corporate */}
                            <div className="flex h-[240px] flex-col justify-between rounded-xl p-7 md:col-span-3 md:row-span-2 md:min-h-[410px] md:p-8
                            border border-gray-300">
                                <div>
                                    <p className="text-[10px] uppercase tracking-[0.2em] text-[#697782]">
                                        02 / Corporate
                                    </p>

                                    <h3 className="mt-8 text-3xl font-medium leading-tight tracking-tight text-[#151B20] md:text-4xl font-['Orbitron']">
                                        {industriess[1].title}
                                    </h3>
                                </div>

                                <p className="max-w-[300px] text-[1rem] leading-7 text-[#697782]">
                                    {industriess[1].description}
                                </p>
                            </div>

                            {/* Industrial */}
                            <div className="flex min-h-[220px] flex-col justify-between rounded-xl p-7 md:col-span-5 md:min-h-[190px] md:p-8
                             border border-gray-300">
                                <p className="text-[10px] uppercase tracking-[0.2em] text-[#697782]">
                                    03 / Industrial
                                </p>

                                <div>
                                    <h3 className="mb-3 text-3xl font-medium tracking-tight text-[#151B20] md:text-4xl font-['Orbitron']">
                                        {industriess[2].title}
                                    </h3>

                                    <p className="max-w-[430px] text-[1rem] leading-6 text-[#697782]">
                                        {industriess[2].description}
                                    </p>
                                </div>
                            </div>

                            {/* Commercial */}

                            <div className="group relative flex min-h-[220px] flex-col justify-between overflow-hidden rounded-xl p-7 text-white md:col-span-5 md:min-h-[190px] md:p-8
                            ">

                                {/* Background Image */}
                                <img
                                    src={whyChoose1}
                                    alt="Commercial Sites"
                                    className="absolute inset-0 h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                                />
                                <div className="absolute inset-0 bg-black/60" />
                                <p className="relative z-10 text-[10px] uppercase tracking-[0.2em] text-white/70">
                                    04 / Commercial
                                </p>
                                <div className="relative z-10">
                                    <h3 className="mb-3 text-3xl font-medium tracking-tight md:text-4xl font-['Orbitron']">
                                        {industriess[3].title}
                                    </h3>

                                    <p className="max-w-[450px] text-[1rem] leading-6 text-white/80">
                                        {industriess[3].description}
                                    </p>
                                </div>
                            </div>


                        </div>
                    </section>

                </div>
            </div>

        </main>
    );
}
