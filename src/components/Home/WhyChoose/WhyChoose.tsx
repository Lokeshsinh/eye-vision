
import { useEffect, useRef } from "react";
import * as THREE from "three";
import {
    GraduationCap,
    Building2,
    Factory,
    Store,
} from "lucide-react";
import camera from '../../../assets/whychoose/camera.png'
import whyChoose from '../../../assets/whychoose/whoChoose.jpg'
import whyChoose1 from '../../../assets/whychoose/whyChoose1.jpg'
import { motion } from 'motion/react'
import robo from '../../../assets/whychoose/camera.png'

type Industry = {
    id: number;
    title: string;
    description: string;
    icon: React.ElementType;
};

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



export default function WhyChoose() {
    return (
        <main id="industries" className="mx-auto w-full max-w-[1600px] overflow-hidden p-2">
            <motion.section
                initial={{ opacity: 0, y: 60 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.3 }}
                transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
                className="relative isolate h-[270px] overflow-hidden rounded-xl min-[1100px]:h-[330px]">
                <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: false }}
                    transition={{ duration: 1.2 }}
                    className="absolute left-1/2 top-1/2 z-0 w-full -translate-x-1/2 -translate-y-1/2 text-center">
                    <h1 className="whitespace-nowrap text-[clamp(30px,10vw,120px)] font-['Orbitron'] font-medium leading-none tracking-[-0.04em] text-[#3B454E]">
                        WHERE EYEVISION FIT
                    </h1>
                </motion.div>

                <Camera3D />
            </motion.section>

            {/* ASYMMETRIC CARD LAYOUT */}


            <div className="mt-10 flex w-full flex-col items-center px-4 pb-10 sm:px-6 lg:px-8">
                <div className="flex w-full max-w-[1400px] flex-col gap-4 sm:gap-5">

                    {/* Healthcare Hero */}
                    <motion.div
                        initial={{ opacity: 0, y: 100, scale: 0.95 }}
                        whileInView={{ opacity: 1, y: 0, scale: 1 }}
                        viewport={{ once: false, amount: 0.2 }}
                        transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
                        className="relative min-h-[540px] w-full overflow-hidden rounded-2xl border border-gray-300 shadow-md sm:min-h-[580px] lg:h-[520px] lg:min-h-0"
                    >
                        {/* Heading */}
                        <div className="absolute left-5 top-5 z-20 sm:left-8 sm:top-7 lg:left-10">
                            <h2 className="text-2xl font-semibold tracking-tight text-[#24282D] sm:text-3xl">
                                Healthcare
                            </h2>
                            <p className="mt-1 text-xs text-gray-400 sm:text-sm">
                                Intelligent Vision. Advanced Technology.
                            </p>
                        </div>

                        {/* Background Title */}
                        <div className="absolute inset-0 flex items-center justify-center overflow-hidden">
                            <h1 className="whitespace-nowrap font-['Orbitron'] text-[clamp(2.7rem,10vw,8rem)] font-semibold leading-none tracking-[-0.07em] text-[#3B454E]">
                                HEALTHCARE
                            </h1>
                        </div>

                        {/* Camera Image */}
                        <div className="absolute inset-x-0 bottom-0 z-10 hidden justify-center min-[601px]:flex">
                            <img
                                src={camera}
                                alt="EyeVision Product"
                                className="h-[340px] w-auto max-w-[90%] object-contain object-bottom sm:h-[420px] lg:h-[490px]"
                            />
                        </div>

                        {/* Mobile Camera Image */}
                        <div className="absolute inset-0 z-10 flex items-center justify-center min-[601px]:hidden">
                            <img
                                src={robo}
                                alt="EyeVision Mobile Product"
                                className="h-[250px] w-auto max-w-[80%] object-contain"
                            />
                        </div>
                        {/* Description */}
                        <div className="absolute bottom-5 left-5 z-20 max-w-[90%] sm:bottom-7 sm:left-8 sm:max-w-[400px] lg:bottom-10 lg:left-10 lg:max-w-[500px]">
                            <p className="text-sm leading-6 text-gray-600 sm:text-base sm:leading-7">
                                Staff attendance, visitor movement investigation,
                                unknown-person detection and watchlist monitoring
                                across hospital premises.
                            </p>
                        </div>
                    </motion.div>

                    {/* Industry Grid */}
                    <section className="w-full py-1">
                        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-12">

                            {/* Education */}
                            <motion.div
                                initial={{ opacity: 0, x: -100 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: false, amount: 0.2 }}
                                transition={{ duration: 0.9 }}
                                className="group relative flex min-h-[350px] flex-col justify-between overflow-hidden rounded-xl bg-[#064A9B] p-6 text-white sm:min-h-[400px] sm:p-7 lg:col-span-4 lg:row-span-2 lg:min-h-[420px] lg:p-9"
                            >
                                <img
                                    src={whyChoose}
                                    alt="Education"
                                    className="absolute inset-0 h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                                />

                                <div className="absolute inset-0 bg-black/70" />

                                <div className="relative z-10">
                                    <p className="text-[10px] uppercase tracking-[0.2em] text-white/80">
                                        01 / Education
                                    </p>

                                    <h3 className="mt-8 max-w-[280px] font-['Orbitron'] text-3xl font-light leading-tight tracking-tight sm:text-4xl lg:mt-8 lg:text-5xl">
                                        {industriess[0].title}
                                    </h3>
                                </div>

                                <p className="relative z-10 max-w-[350px] text-sm leading-7 text-white/90 sm:text-base">
                                    {industriess[0].description}
                                </p>
                            </motion.div>

                            {/* Corporate */}
                            <motion.div
                                initial={{ opacity: 0, y: 100 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: false, amount: 0.2 }}
                                transition={{ duration: 1, delay: 0.15 }}
                                className="flex min-h-[280px] flex-col justify-between rounded-xl border border-gray-300 p-6 sm:min-h-[350px] sm:p-7 lg:col-span-3 lg:row-span-2 lg:min-h-[420px] lg:p-8"
                            >
                                <div>
                                    <p className="text-[10px] uppercase tracking-[0.2em] text-[#697782]">
                                        02 / Corporate
                                    </p>

                                    <h3 className="mt-8 font-['Orbitron'] text-2xl font-medium leading-tight tracking-tight text-[#151B20] sm:text-3xl lg:text-4xl">
                                        {industriess[1].title}
                                    </h3>
                                </div>

                                <p className="max-w-[300px] text-sm leading-7 text-[#697782] sm:text-base">
                                    {industriess[1].description}
                                </p>
                            </motion.div>

                            {/* Industrial */}
                            <motion.div
                                initial={{ opacity: 0, x: 100 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: false, amount: 0.2 }}
                                transition={{ duration: 1, delay: 0.2 }}
                                className="flex min-h-[250px] flex-col justify-between rounded-xl border border-gray-300 p-6 sm:min-h-[280px] sm:p-7 lg:col-span-5 lg:min-h-[200px] lg:p-8"
                            >
                                <p className="text-[10px] uppercase tracking-[0.2em] text-[#697782]">
                                    03 / Industrial
                                </p>

                                <div>
                                    <h3 className="mb-3 font-['Orbitron'] text-2xl font-medium tracking-tight text-[#151B20] sm:text-3xl lg:text-4xl">
                                        {industriess[2].title}
                                    </h3>

                                    <p className="max-w-[430px] text-sm leading-6 text-[#697782] sm:text-base">
                                        {industriess[2].description}
                                    </p>
                                </div>
                            </motion.div>

                            {/* Commercial */}
                            <motion.div
                                initial={{ opacity: 0, scale: 0.8 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: false, amount: 0.2 }}
                                transition={{ duration: 1, delay: 0.25 }}
                                className="group relative flex min-h-[280px] flex-col justify-between overflow-hidden rounded-xl p-6 text-white sm:min-h-[300px] sm:p-7 lg:col-span-5 lg:min-h-[200px] lg:p-8"
                            >
                                <motion.img
                                    src={whyChoose1}
                                    initial={{ scale: 1.2 }}
                                    whileInView={{ scale: 1 }}
                                    viewport={{ once: false }}
                                    transition={{ duration: 1.5 }}
                                    alt="Commercial Sites"
                                    className="absolute inset-0 h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                                />

                                <div className="absolute inset-0 bg-black/60" />

                                <p className="relative z-10 text-[10px] uppercase tracking-[0.2em] text-white/70">
                                    04 / Commercial
                                </p>

                                <div className="relative z-10">
                                    <h3 className="mb-3 font-['Orbitron'] text-2xl font-medium tracking-tight sm:text-3xl lg:text-4xl">
                                        {industriess[3].title}
                                    </h3>

                                    <p className="max-w-[450px] text-sm leading-6 text-white/80 sm:text-base">
                                        {industriess[3].description}
                                    </p>
                                </div>
                            </motion.div>

                        </div>
                    </section>
                </div>
            </div>


        </main>
    );
}
