
import { useEffect, useRef } from "react";
import * as THREE from "three";

export default function EyeCta() {
    const mountRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const container = mountRef.current;
        if (!container) return;

        const scene = new THREE.Scene();

        const camera = new THREE.PerspectiveCamera(
            40,
            container.clientWidth / container.clientHeight,
            0.1,
            100
        );

        camera.position.set(0, 0, 8);

        const renderer = new THREE.WebGLRenderer({
            alpha: true,
            antialias: true,
        });

        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        renderer.setSize(container.clientWidth, container.clientHeight);
        renderer.setClearColor(0xffffff, 0);

        renderer.outputColorSpace = THREE.SRGBColorSpace;
        renderer.toneMapping = THREE.ACESFilmicToneMapping;

        container.appendChild(renderer.domElement);

        // Lighting
        scene.add(new THREE.AmbientLight(0xffffff, 2));

        const mainLight = new THREE.DirectionalLight(0xffffff, 3);
        mainLight.position.set(4, 5, 6);
        scene.add(mainLight);

        const sideLight = new THREE.PointLight(0x8fa8bc, 30);
        sideLight.position.set(-4, 1, 3);
        scene.add(sideLight);

        // Camera group
        const cameraGroup = new THREE.Group();
        scene.add(cameraGroup);

        // Camera body
        const bodyGeometry = new THREE.BoxGeometry(2.8, 1.65, 1.15);

        const bodyMaterial = new THREE.MeshStandardMaterial({
            color: "#E8ECEF",
            metalness: 0.65,
            roughness: 0.3,
        });

        const body = new THREE.Mesh(bodyGeometry, bodyMaterial);
        cameraGroup.add(body);

        // Front panel
        const panel = new THREE.Mesh(
            new THREE.BoxGeometry(2.65, 1.48, 0.08),
            new THREE.MeshStandardMaterial({
                color: "#BFC9D0",
                metalness: 0.7,
                roughness: 0.28,
            })
        );

        panel.position.z = 0.6;
        cameraGroup.add(panel);

        // Lens holder
        const holder = new THREE.Mesh(
            new THREE.CylinderGeometry(0.7, 0.75, 0.3, 64),
            new THREE.MeshStandardMaterial({
                color: "#3B454E",
                metalness: 0.8,
                roughness: 0.25,
            })
        );

        holder.rotation.x = Math.PI / 2;
        holder.position.z = 0.82;
        cameraGroup.add(holder);

        // Main lens
        const lens = new THREE.Mesh(
            new THREE.CylinderGeometry(0.55, 0.55, 0.4, 64),
            new THREE.MeshPhysicalMaterial({
                color: "#243746",
                metalness: 0.85,
                roughness: 0.08,
                clearcoat: 1,
                clearcoatRoughness: 0.05,
            })
        );

        lens.rotation.x = Math.PI / 2;
        lens.position.z = 1.12;
        cameraGroup.add(lens);

        // Inner glass
        const glass = new THREE.Mesh(
            new THREE.CircleGeometry(0.43, 64),
            new THREE.MeshPhysicalMaterial({
                color: "#172B3C",
                metalness: 0.5,
                roughness: 0.05,
                transparent: true,
                opacity: 0.95,
                clearcoat: 1,
            })
        );

        glass.position.z = 1.34;
        cameraGroup.add(glass);

        // Lens rings
        const ringMaterial = new THREE.MeshStandardMaterial({
            color: "#8999A5",
            metalness: 0.9,
            roughness: 0.2,
        });

        const lensRing = new THREE.Mesh(
            new THREE.TorusGeometry(0.55, 0.035, 12, 64),
            ringMaterial
        );

        lensRing.position.z = 1.35;
        cameraGroup.add(lensRing);

        const innerRing = new THREE.Mesh(
            new THREE.TorusGeometry(0.36, 0.018, 12, 64),
            new THREE.MeshBasicMaterial({ color: "#8FA8BC" })
        );

        innerRing.position.z = 1.36;
        cameraGroup.add(innerRing);

        // Lens reflection
        const reflection = new THREE.Mesh(
            new THREE.CircleGeometry(0.12, 32),
            new THREE.MeshBasicMaterial({
                color: "#A8D5EF",
                transparent: true,
                opacity: 0.7,
            })
        );

        reflection.position.set(-0.15, 0.17, 1.37);
        cameraGroup.add(reflection);

        // Small camera indicator
        const indicator = new THREE.Mesh(
            new THREE.SphereGeometry(0.07, 20, 20),
            new THREE.MeshBasicMaterial({ color: "#4C9E79" })
        );

        indicator.position.set(1.1, 0.55, 0.7);
        cameraGroup.add(indicator);

        // Top camera mount
        const mount = new THREE.Mesh(
            new THREE.BoxGeometry(0.7, 0.25, 0.7),
            bodyMaterial
        );

        mount.position.set(0, -0.95, 0);
        cameraGroup.add(mount);

        const stand = new THREE.Mesh(
            new THREE.CylinderGeometry(0.12, 0.2, 0.5, 32),
            ringMaterial
        );

        stand.position.set(0, -1.3, 0);
        cameraGroup.add(stand);

        // Camera scanning ring
        const scanRing = new THREE.Mesh(
            new THREE.TorusGeometry(1.85, 0.012, 8, 120),
            new THREE.MeshBasicMaterial({
                color: "#3B454E",
                transparent: true,
                opacity: 0.18,
            })
        );

        scanRing.position.z = -0.5;
        cameraGroup.add(scanRing);

        // Capture flash
        const flash = new THREE.PointLight(0x8fd4ff, 0, 5);
        flash.position.set(0, 0, 2);
        cameraGroup.add(flash);

        // Animation
        const clock = new THREE.Clock();

        let animationId = 0;
        let captureTime = 0;

        const animate = () => {
            animationId = requestAnimationFrame(animate);

            const elapsed = clock.getElapsedTime();

            // Floating camera
            cameraGroup.position.y = Math.sin(elapsed * 0.8) * 0.12;

            // Subtle camera movement
            cameraGroup.rotation.y = Math.sin(elapsed * 0.35) * 0.12;
            cameraGroup.rotation.x = Math.sin(elapsed * 0.5) * 0.035;

            // Rotating lens
            lensRing.rotation.z = elapsed * 0.35;
            innerRing.rotation.z = -elapsed * 0.5;

            // Scanning ring
            scanRing.rotation.z = elapsed * 0.25;

            // Capture every few seconds
            const cycle = elapsed % 4;

            if (cycle < 0.35) {
                captureTime = 1 - cycle / 0.35;
            } else {
                captureTime = 0;
            }

            flash.intensity = captureTime * 7;
            indicator.material = new THREE.MeshBasicMaterial({
                color: cycle < 0.35 ? "#72C5FF" : "#4C9E79",
            });

            renderer.render(scene, camera);
        };

        animate();

        // Responsive resize
        const resizeObserver = new ResizeObserver(() => {
            const width = container.clientWidth;
            const height = container.clientHeight;

            if (!width || !height) return;

            camera.aspect = width / height;
            camera.updateProjectionMatrix();

            renderer.setSize(width, height);
        });

        resizeObserver.observe(container);

        return () => {
            cancelAnimationFrame(animationId);
            resizeObserver.disconnect();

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
            renderer.domElement.remove();
        };
    }, []);

    return (
        <div
            ref={mountRef}
            className="h-full min-h-[320px] w-full sm:min-h-[420px] lg:min-h-[500px]"
        />
    );
}
