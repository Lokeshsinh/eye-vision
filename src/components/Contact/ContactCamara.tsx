import { useEffect, useRef } from "react";
import * as THREE from "three";
import { motion } from 'motion/react'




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
function ContactCamera() {
    return (
        <>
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
                        Contact Us
                    </h1>
                </motion.div>
                <Camera3D />


            </motion.section>
        </>
    );
}

export default ContactCamera;