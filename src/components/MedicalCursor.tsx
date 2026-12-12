
import { useEffect, useRef } from "react";
import * as THREE from "three";

export default function MedicalCursor() {
    const mountRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const container = mountRef.current;
        if (!container) return;

        document.body.style.cursor = "none";

        // Scene
        const scene = new THREE.Scene();

        // Camera
        const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 100);
        camera.position.z = 6;

        // Renderer
        const renderer = new THREE.WebGLRenderer({
            alpha: true,
            antialias: true,
        });

        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        renderer.setSize(160, 160);
        renderer.setClearColor(0x000000, 0);
        renderer.toneMapping = THREE.ACESFilmicToneMapping;
        renderer.toneMappingExposure = 1.4;

        container.appendChild(renderer.domElement);

        // Capsule group
        const capsuleGroup = new THREE.Group();
        capsuleGroup.scale.setScalar(0.7);
        scene.add(capsuleGroup);

        // Capsule material
        const capsuleMaterial = new THREE.MeshPhysicalMaterial({
            color: "#3B454E",
            metalness: 0.3,
            roughness: 0.18,
            clearcoat: 1,
            clearcoatRoughness: 0.08,
        });

        const seamMaterial = new THREE.MeshPhysicalMaterial({
            color: "#252D34",
            metalness: 0.5,
            roughness: 0.2,
            clearcoat: 1,
        });

        // Capsule body
        const capsule = new THREE.Mesh(
            new THREE.CapsuleGeometry(0.38, 0.9, 16, 64),
            capsuleMaterial
        );

        capsule.rotation.z = Math.PI / 2;
        capsuleGroup.add(capsule);

        // Center seam
        const seam = new THREE.Mesh(
            new THREE.TorusGeometry(0.38, 0.012, 16, 80),
            seamMaterial
        );

        seam.rotation.y = Math.PI / 2;
        capsuleGroup.add(seam);

        // Background glow texture
        const glowCanvas = document.createElement("canvas");
        glowCanvas.width = 256;
        glowCanvas.height = 256;

        const ctx = glowCanvas.getContext("2d");

        if (ctx) {
            const gradient = ctx.createRadialGradient(
                128, 128, 5,
                128, 128, 120
            );

            gradient.addColorStop(0, "rgba(59,69,78,0.35)");
            gradient.addColorStop(0.4, "rgba(59,69,78,0.18)");
            gradient.addColorStop(1, "rgba(59,69,78,0)");

            ctx.fillStyle = gradient;
            ctx.fillRect(0, 0, 256, 256);
        }

        const glowTexture = new THREE.CanvasTexture(glowCanvas);

        const glow = new THREE.Mesh(
            new THREE.PlaneGeometry(3.2, 3.2),
            new THREE.MeshBasicMaterial({
                map: glowTexture,
                transparent: true,
                depthWrite: false,
                opacity: 1,
            })
        );

        glow.position.z = -0.7;
        capsuleGroup.add(glow);

        // Soft shadow
        const shadow = new THREE.Mesh(
            new THREE.PlaneGeometry(2.8, 1.5),
            new THREE.MeshBasicMaterial({
                map: glowTexture,
                transparent: true,
                depthWrite: false,
                opacity: 0.7,
            })
        );

        shadow.position.set(0, -0.65, -0.5);
        capsuleGroup.add(shadow);

        // Lighting
        scene.add(
            new THREE.HemisphereLight(0xffffff, 0x3B454E, 2)
        );

        const keyLight = new THREE.DirectionalLight(0xffffff, 5);
        keyLight.position.set(-3, 5, 6);
        scene.add(keyLight);

        const rimLight = new THREE.PointLight(0xffffff, 35, 12);
        rimLight.position.set(3, 2, -2);
        scene.add(rimLight);

        const frontLight = new THREE.PointLight(0xDCE6EF, 20, 10);
        frontLight.position.set(-2, 1, 4);
        scene.add(frontLight);

        const fillLight = new THREE.PointLight(0xffffff, 8, 10);
        fillLight.position.set(-3, -3, 3);
        scene.add(fillLight);

        // Fixed capsule angle - no rotation animation
        capsuleGroup.rotation.set(0.3, 0.35, 0.3);

        // Mouse tracking
        // const mouse = {
        //     x: window.innerWidth / 2,
        //     y: window.innerHeight / 2,
        // };
        // Mouse tracking

        // const target = { ...mouse };

        // const handleMouseMove = (event: MouseEvent) => {
        //     mouse.x = event.clientX;
        //     mouse.y = event.clientY;
        // };

        // Mouse tracking
        const mouse = {
            x: window.innerWidth / 2,
            y: window.innerHeight / 2,
        };

        const target = { ...mouse };

        const handleMouseMove = (event: MouseEvent) => {
            mouse.x = event.clientX;
            mouse.y = event.clientY;

            const element = event.target as HTMLElement;

            // Detect text and interactive elements
            const isText = element.closest(`
        p, h1, h2, h3, h4, h5, h6,
        span, label, li, a, button, main,
        input, textarea, select,
        [contenteditable="true"],
        .cursor-text,
        [data-normal-cursor]
    `);

            if (isText) {
                container.style.opacity = "0";
                document.body.style.cursor = "auto";
            } else {
                container.style.opacity = "1";
                document.body.style.cursor = "none";
            }
        };

        window.addEventListener("mousemove", handleMouseMove);

        // Animation
        const clock = new THREE.Clock();
        let animationId = 0;

        const animate = () => {
            animationId = requestAnimationFrame(animate);

            const elapsed = clock.getElapsedTime();

            // Smooth cursor movement
            target.x += (mouse.x - target.x) * 0.14;
            target.y += (mouse.y - target.y) * 0.14;

            // Follow mouse position
            container.style.transform = `
                translate3d(
                    ${target.x - 80}px,
                    ${target.y - 80}px,
                    0
                )
            `;

            // Subtle floating only - no rotation
            capsuleGroup.position.y = Math.sin(elapsed * 2) * 0.025;

            renderer.render(scene, camera);
        };

        animate();




        // Cleanup
        return () => {
            cancelAnimationFrame(animationId);
            window.removeEventListener("mousemove", handleMouseMove);

            document.body.style.cursor = "auto";

            scene.traverse((object) => {
                if (object instanceof THREE.Mesh) {
                    object.geometry.dispose();

                    if (Array.isArray(object.material)) {
                        object.material.forEach((material) => material.dispose());
                    } else {
                        object.material.dispose();
                    }
                }
            });

            capsuleMaterial.dispose();
            seamMaterial.dispose();
            glowTexture.dispose();

            renderer.dispose();

            if (container.contains(renderer.domElement)) {
                container.removeChild(renderer.domElement);
            }
        };


    }, []);

    return (
        <div
            ref={mountRef}
            className="pointer-events-none fixed left-0 top-0 z-[99999] hidden h-[160px] w-[160px] opacity-100 transition-opacity duration-200 md:block"
        />
    );
}
