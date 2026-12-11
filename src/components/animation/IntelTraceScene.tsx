
import { useEffect, useRef } from "react";
import * as THREE from "three";

interface IntelTraceSceneProps {
    className?: string;
}

export default function IntelTraceScene({
    className = "",
}: IntelTraceSceneProps) {
    const mountRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const container = mountRef.current;
        if (!container) return;

        const scene = new THREE.Scene();
        scene.background = new THREE.Color("#E8EFF0");

        const camera = new THREE.PerspectiveCamera(
            40,
            1,
            0.1,
            100
        );

        camera.position.set(7, 6, 10);
        camera.lookAt(0, 1, 0);

        const renderer = new THREE.WebGLRenderer({
            antialias: true,
            alpha: true,
        });

        renderer.setPixelRatio(
            Math.min(window.devicePixelRatio, 2)
        );

        renderer.outputColorSpace = THREE.SRGBColorSpace;
        renderer.toneMapping = THREE.ACESFilmicToneMapping;
        renderer.toneMappingExposure = 1.15;
        renderer.shadowMap.enabled = true;

        container.appendChild(renderer.domElement);

        // Lighting
        scene.add(
            new THREE.AmbientLight("#FFFFFF", 2)
        );

        const mainLight = new THREE.DirectionalLight(
            "#FFFFFF",
            3
        );

        mainLight.position.set(5, 8, 6);
        mainLight.castShadow = true;
        scene.add(mainLight);

        const accentLight = new THREE.PointLight(
            "#63B99B",
            15,
            12
        );

        accentLight.position.set(0, 3, 0);
        scene.add(accentLight);

        // Floor
        const floor = new THREE.Mesh(
            new THREE.PlaneGeometry(15, 15),
            new THREE.MeshStandardMaterial({
                color: "#E1E9EA",
                roughness: 0.9,
            })
        );

        floor.rotation.x = -Math.PI / 2;
        floor.position.y = -0.08;
        floor.receiveShadow = true;
        scene.add(floor);

        const grid = new THREE.GridHelper(
            15,
            30,
            "#AFC6C5",
            "#D0DEDE"
        );

        grid.position.y = -0.06;
        scene.add(grid);

        // Central intelligence platform
        const platform = new THREE.Mesh(
            new THREE.CylinderGeometry(
                2.3,
                2.5,
                0.18,
                64
            ),
            new THREE.MeshStandardMaterial({
                color: "#F9FCFC",
                metalness: 0.2,
                roughness: 0.45,
            })
        );

        platform.position.y = 0.12;
        platform.receiveShadow = true;
        scene.add(platform);

        // Central holographic rings
        const rings: THREE.Mesh[] = [];

        [1.65, 1.95, 2.2].forEach((radius, index) => {
            const ring = new THREE.Mesh(
                new THREE.TorusGeometry(
                    radius,
                    0.018,
                    8,
                    100
                ),
                new THREE.MeshBasicMaterial({
                    color: index === 1 ? "#56B89A" : "#A4C7C1",
                    transparent: true,
                    opacity: 0.75,
                })
            );

            ring.rotation.x = Math.PI / 2;
            ring.position.y = 0.25 + index * 0.015;

            scene.add(ring);
            rings.push(ring);
        });

        // Create 3D person
        const createPerson = (
            color: string,
            position: THREE.Vector3
        ) => {
            const group = new THREE.Group();

            const clothing = new THREE.MeshStandardMaterial({
                color,
                roughness: 0.7,
            });

            const skin = new THREE.MeshStandardMaterial({
                color: "#C99473",
                roughness: 0.8,
            });

            const head = new THREE.Mesh(
                new THREE.SphereGeometry(0.13, 20, 20),
                skin
            );

            head.position.y = 1.05;
            group.add(head);

            const body = new THREE.Mesh(
                new THREE.CapsuleGeometry(
                    0.14,
                    0.4,
                    5,
                    12
                ),
                clothing
            );

            body.position.y = 0.65;
            group.add(body);

            const legs: THREE.Mesh[] = [];

            [-0.08, 0.08].forEach((x) => {
                const leg = new THREE.Mesh(
                    new THREE.CylinderGeometry(
                        0.045,
                        0.055,
                        0.38,
                        12
                    ),
                    clothing
                );

                leg.position.set(x, 0.19, 0);
                group.add(leg);
                legs.push(leg);
            });

            const trackingBox = new THREE.Mesh(
                new THREE.BoxGeometry(0.52, 1.5, 0.5),
                new THREE.MeshBasicMaterial({
                    color: "#54B998",
                    wireframe: true,
                    transparent: true,
                    opacity: 0.55,
                })
            );

            trackingBox.position.y = 0.6;
            group.add(trackingBox);

            group.position.copy(position);
            scene.add(group);

            return {
                group,
                legs,
                trackingBox,
            };
        };

        const people = [
            createPerson(
                "#547F91",
                new THREE.Vector3(-1.1, 0, 0.1)
            ),
            createPerson(
                "#9B8069",
                new THREE.Vector3(0.2, 0, -0.7)
            ),
            createPerson(
                "#667D99",
                new THREE.Vector3(1.2, 0, 0.5)
            ),
        ];

        // Detection rings below individuals
        const detectionRings: THREE.Mesh[] = [];

        people.forEach((person, index) => {
            const ring = new THREE.Mesh(
                new THREE.RingGeometry(0.18, 0.23, 48),
                new THREE.MeshBasicMaterial({
                    color: index === 1 ? "#E6A45B" : "#56B99B",
                    side: THREE.DoubleSide,
                    transparent: true,
                    opacity: 0.8,
                })
            );

            ring.rotation.x = -Math.PI / 2;
            ring.position.y = 0.02;
            person.group.add(ring);

            detectionRings.push(ring);
        });

        // CCTV cameras
        const cameras: THREE.Group[] = [];

        const cameraPositions = [
            [-3, 2.7, -1.7],
            [3, 2.7, -1.7],
            [-3, 2.7, 2],
            [3, 2.7, 2],
        ];

        cameraPositions.forEach(([x, y, z], index) => {
            const group = new THREE.Group();

            const body = new THREE.Mesh(
                new THREE.BoxGeometry(0.55, 0.32, 0.38),
                new THREE.MeshStandardMaterial({
                    color: "#3B454E",
                    metalness: 0.45,
                    roughness: 0.4,
                })
            );

            group.add(body);

            const lens = new THREE.Mesh(
                new THREE.CylinderGeometry(
                    0.09,
                    0.12,
                    0.16,
                    24
                ),
                new THREE.MeshStandardMaterial({
                    color: "#1C6872",
                    emissive: "#178F96",
                    emissiveIntensity: 1.4,
                })
            );

            lens.rotation.x = Math.PI / 2;
            lens.position.z = 0.23;
            group.add(lens);

            const mount = new THREE.Mesh(
                new THREE.CylinderGeometry(
                    0.035,
                    0.035,
                    0.35,
                    12
                ),
                new THREE.MeshStandardMaterial({
                    color: "#7C9298",
                })
            );

            mount.position.y = 0.28;
            group.add(mount);

            group.position.set(x, y, z);
            group.rotation.y = index % 2 === 0 ? 0.45 : -0.45;

            scene.add(group);
            cameras.push(group);
        });

        // Camera network connecting lines
        const networkMaterial = new THREE.LineBasicMaterial({
            color: "#56B99B",
            transparent: true,
            opacity: 0.35,
        });

        const networkLines: THREE.Line[] = [];

        const networkPositions = [
            [-3, 2.7, -1.7],
            [3, 2.7, -1.7],
            [-3, 2.7, 2],
            [3, 2.7, 2],
        ];

        networkPositions.forEach(([x, y, z]) => {
            const line = new THREE.Line(
                new THREE.BufferGeometry().setFromPoints([
                    new THREE.Vector3(x, y, z),
                    new THREE.Vector3(0, 0.8, 0),
                ]),
                networkMaterial.clone()
            );

            scene.add(line);
            networkLines.push(line);
        });

        // Alert beacon
        const alert = new THREE.Group();

        const beacon = new THREE.Mesh(
            new THREE.SphereGeometry(0.12, 24, 24),
            new THREE.MeshStandardMaterial({
                color: "#E6A45B",
                emissive: "#D87935",
                emissiveIntensity: 1.8,
            })
        );

        alert.add(beacon);

        const alertRing = new THREE.Mesh(
            new THREE.TorusGeometry(0.23, 0.018, 8, 48),
            new THREE.MeshBasicMaterial({
                color: "#E6A45B",
                transparent: true,
                opacity: 0.8,
            })
        );

        alert.add(alertRing);
        alert.position.set(0, 2.8, 0);
        scene.add(alert);

        // Scanning particle
        const scanParticle = new THREE.Mesh(
            new THREE.SphereGeometry(0.065, 16, 16),
            new THREE.MeshBasicMaterial({
                color: "#51CBA0",
            })
        );

        scene.add(scanParticle);

        // Orbiting network nodes
        const nodes: THREE.Mesh[] = [];

        for (let i = 0; i < 12; i++) {
            const node = new THREE.Mesh(
                new THREE.SphereGeometry(0.055, 12, 12),
                new THREE.MeshBasicMaterial({
                    color: i % 3 === 0 ? "#DDA15C" : "#56B99B",
                })
            );

            scene.add(node);
            nodes.push(node);
        }

        // Resize
        const resizeObserver = new ResizeObserver(() => {
            const width = container.clientWidth;
            const height = container.clientHeight;

            if (!width || !height) return;

            camera.aspect = width / height;
            camera.updateProjectionMatrix();

            renderer.setSize(width, height);
        });

        resizeObserver.observe(container);

        // Animation
        const clock = new THREE.Clock();

        let animationId = 0;
        let active = true;

        const animate = () => {
            if (!active) return;

            animationId = requestAnimationFrame(animate);

            const elapsed = clock.getElapsedTime();

            // Intelligence rings
            rings.forEach((ring, index) => {
                ring.rotation.z =
                    elapsed * (index % 2 === 0 ? 0.18 : -0.16);

                ring.scale.setScalar(
                    1 + Math.sin(elapsed * 1.5 + index) * 0.025
                );
            });

            // Camera movement
            cameras.forEach((cam, index) => {
                cam.rotation.y +=
                    Math.sin(elapsed * 0.7 + index) * 0.0008;
            });

            // Human movement
            people.forEach((person, index) => {
                const walk = elapsed * 2.3 + index * 2;

                person.group.position.x =
                    [-1.1, 0.2, 1.2][index] +
                    Math.sin(elapsed * 0.45 + index) * 0.24;

                person.group.position.z =
                    [0.1, -0.7, 0.5][index] +
                    Math.cos(elapsed * 0.4 + index) * 0.2;

                person.legs[0].rotation.x =
                    Math.sin(walk) * 0.35;

                person.legs[1].rotation.x =
                    -Math.sin(walk) * 0.35;

                person.group.position.y =
                    Math.abs(Math.sin(walk * 2)) * 0.025;

                person.trackingBox.scale.y =
                    1 + Math.sin(elapsed * 2 + index) * 0.025;
            });

            // Detection rings
            detectionRings.forEach((ring, index) => {
                const scale =
                    1 + Math.abs(
                        Math.sin(elapsed * 2 + index)
                    ) * 0.6;

                ring.scale.setScalar(scale);

                (
                    ring.material as THREE.MeshBasicMaterial
                ).opacity =
                    0.3 + Math.sin(elapsed * 3 + index) * 0.25;
            });

            // Camera network pulse
            networkLines.forEach((line, index) => {
                const material = line.material as THREE.LineBasicMaterial;

                material.opacity =
                    0.2 +
                    Math.max(
                        0,
                        Math.sin(elapsed * 2 + index * 1.5)
                    ) * 0.5;
            });

            // Alert animation
            const alertPulse =
                1 + Math.sin(elapsed * 3) * 0.15;

            alert.scale.setScalar(alertPulse);
            alert.rotation.y = elapsed * 0.6;

            // Scan particle moving around the central network
            const angle = elapsed * 0.6;

            scanParticle.position.set(
                Math.cos(angle) * 2,
                0.9 + Math.sin(elapsed * 2) * 0.35,
                Math.sin(angle) * 2
            );

            // Network nodes
            nodes.forEach((node, index) => {
                const angle =
                    (index / nodes.length) * Math.PI * 2 +
                    elapsed * 0.15;

                node.position.set(
                    Math.cos(angle) * 2.6,
                    0.65 + Math.sin(elapsed * 1.5 + index) * 0.25,
                    Math.sin(angle) * 2.6
                );
            });

            // Gentle camera movement
            camera.position.x =
                7 + Math.sin(elapsed * 0.15) * 0.18;

            camera.lookAt(0, 1, 0);

            renderer.render(scene, camera);
        };

        animate();

        return () => {
            active = false;
            cancelAnimationFrame(animationId);
            resizeObserver.disconnect();

            scene.traverse((object) => {
                if (
                    object instanceof THREE.Mesh ||
                    object instanceof THREE.Line
                ) {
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
            renderer.domElement.remove();
        };
    }, []);

    return (
        <div
            ref={mountRef}
            className={`h-full min-h-[350px] w-full overflow-hidden ${className}`}
        />
    );
}
