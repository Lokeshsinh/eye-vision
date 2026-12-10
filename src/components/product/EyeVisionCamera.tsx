
"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

interface Camera3DProps {
    sectionRef: React.RefObject<HTMLElement | null>;
}

export default function Camera3D({ sectionRef }: Camera3DProps) {
    const mountRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const container = mountRef.current;
        if (!container) return;

        // Scene
        const scene = new THREE.Scene();

        // Camera
        const camera = new THREE.PerspectiveCamera(
            35,
            container.clientWidth / container.clientHeight,
            0.1,
            100
        );

        camera.position.z = 8;

        // Renderer
        const renderer = new THREE.WebGLRenderer({
            alpha: true,
            antialias: true,
        });

        renderer.setPixelRatio(
            Math.min(window.devicePixelRatio, 2)
        );

        renderer.setSize(
            container.clientWidth,
            container.clientHeight
        );

        renderer.outputColorSpace = THREE.SRGBColorSpace;

        container.appendChild(renderer.domElement);

        // Lighting
        scene.add(new THREE.AmbientLight(0xffffff, 1.8));

        const light = new THREE.DirectionalLight(0xffffff, 3);
        light.position.set(3, 5, 6);
        scene.add(light);

        const blueLight = new THREE.PointLight(
            0x4a91ff,
            15,
            10
        );

        blueLight.position.set(-3, 1, 3);
        scene.add(blueLight);

        // Materials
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

        // Main device group
        const device = new THREE.Group();
        scene.add(device);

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

        // Camera lens group
        const lensGroup = new THREE.Group();

        lensGroup.position.set(0, 0.55, 0.53);
        device.add(lensGroup);

        // Lens housing
        const lens = new THREE.Mesh(
            new THREE.CylinderGeometry(
                0.24,
                0.29,
                0.22,
                48
            ),
            dark
        );

        lens.rotation.x = Math.PI / 2;
        lensGroup.add(lens);

        // Glass lens
        const glassLens = new THREE.Mesh(
            new THREE.SphereGeometry(0.19, 32, 32),
            glass
        );

        glassLens.position.z = 0.13;
        lensGroup.add(glassLens);

        // Lens ring
        const ring = new THREE.Mesh(
            new THREE.TorusGeometry(0.25, 0.035, 12, 64),
            silver
        );

        ring.position.z = 0.15;
        lensGroup.add(ring);

        // Side camera sensors
        [-1, 1].forEach((side) => {
            const arm = new THREE.Mesh(
                new THREE.CylinderGeometry(
                    0.09,
                    0.12,
                    0.75,
                    24
                ),
                dark
            );

            arm.position.set(side * 0.75, -0.25, 0);
            arm.rotation.z = side * -0.3;
            device.add(arm);

            // Sensor joint
            const joint = new THREE.Mesh(
                new THREE.SphereGeometry(0.23, 32, 32),
                silver
            );

            joint.position.set(
                side * 0.85,
                0.05,
                0.1
            );

            device.add(joint);

            // Sensor glass
            const sensor = new THREE.Mesh(
                new THREE.SphereGeometry(0.12, 24, 24),
                glass
            );

            sensor.position.set(
                side * 0.85,
                0.05,
                0.28
            );

            device.add(sensor);
        });

        // Scanning rings
        const rings = new THREE.Group();
        device.add(rings);

        [1.3, 1.48, 1.65].forEach((radius, index) => {
            const scanRing = new THREE.Mesh(
                new THREE.TorusGeometry(
                    radius,
                    0.009,
                    8,
                    100
                ),
                new THREE.MeshBasicMaterial({
                    color: "#347acb",
                    transparent: true,
                    opacity: 0.38 - index * 0.08,
                })
            );

            scanRing.rotation.x = Math.PI / 2.4;
            rings.add(scanRing);
        });

        // Initial position and size
        device.scale.setScalar(0.22);
        device.position.set(0, 1.5, 0);

        // Animation
        const clock = new THREE.Clock();

        let frame = 0;

        let currentX = 0;
        let currentY = 1.5;
        let currentRotation = 0;

        const animate = () => {
            frame = requestAnimationFrame(animate);

            const delta = Math.min(clock.getDelta(), 0.05);
            const time = clock.elapsedTime;

            const section = sectionRef.current;

            if (section) {
                const rect = section.getBoundingClientRect();

                const scrollRange =
                    rect.height - window.innerHeight;

                const progress = THREE.MathUtils.clamp(
                    scrollRange > 0
                        ? -rect.top / scrollRange
                        : 0,
                    0,
                    1
                );

                // Vertical scroll movement
                const targetY = THREE.MathUtils.lerp(
                    1.5,
                    -1.5,
                    progress
                );

                // Slight horizontal movement
                const targetX =
                    Math.sin(progress * Math.PI * 2) * 0.7;

                // Smooth camera rotation
                const targetRotation =
                    progress * Math.PI * 1.5;

                // Smooth transitions
                currentX = THREE.MathUtils.damp(
                    currentX,
                    targetX,
                    5,
                    delta
                );

                currentY = THREE.MathUtils.damp(
                    currentY,
                    targetY,
                    5,
                    delta
                );

                currentRotation = THREE.MathUtils.damp(
                    currentRotation,
                    targetRotation,
                    5,
                    delta
                );

                // Apply movement
                device.position.x = currentX;

                device.position.y =
                    currentY + Math.sin(time * 1.5) * 0.05;

                device.rotation.y =
                    currentRotation +
                    Math.sin(time * 0.5) * 0.04;

                device.rotation.x =
                    Math.sin(time * 0.7) * 0.035;
            }

            // Lens animation
            lensGroup.rotation.y =
                Math.sin(time * 0.8) * 0.08;

            // Scanning rings animation
            rings.rotation.z = time * 0.3;

            renderer.render(scene, camera);
        };

        animate();

        // Responsive resize
        const resize = () => {
            const width = container.clientWidth;
            const height = container.clientHeight;

            if (!width || !height) return;

            camera.aspect = width / height;
            camera.updateProjectionMatrix();

            renderer.setSize(width, height);
        };

        const observer = new ResizeObserver(resize);
        observer.observe(container);

        // Cleanup
        return () => {
            cancelAnimationFrame(frame);

            observer.disconnect();

            scene.traverse((object) => {
                if (object instanceof THREE.Mesh) {
                    object.geometry.dispose();

                    const materials = Array.isArray(object.material)
                        ? object.material
                        : [object.material];

                    materials.forEach((material) => {
                        material.dispose();
                    });
                }
            });

            renderer.dispose();

            if (container.contains(renderer.domElement)) {
                container.removeChild(renderer.domElement);
            }
        };
    }, [sectionRef]);

    return (
        <div
            ref={mountRef}
            className="
                pointer-events-none
                absolute
                top-0
                left-1/2
                z-20
                h-full
                w-[100%]
                -translate-x-1/2
            "
        />
    );
}
