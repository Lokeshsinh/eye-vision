
import { useEffect, useRef } from "react";
import * as THREE from "three";

interface RetroTrackingSceneProps {
    className?: string;
}

export default function RetroTrackingScene({
    className = "",
}: RetroTrackingSceneProps) {

    const mountRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const container = mountRef.current;
        if (!container) return;

        const scene = new THREE.Scene();
        scene.background = new THREE.Color("#E9EFF0");

        const camera = new THREE.PerspectiveCamera(
            38,
            1,
            0.1,
            100
        );

        camera.position.set(8, 8, 11);
        camera.lookAt(0, 0.8, 0);

        const renderer = new THREE.WebGLRenderer({
            antialias: true,
            alpha: true,
        });

        renderer.setPixelRatio(
            Math.min(window.devicePixelRatio, 2)
        );

        renderer.shadowMap.enabled = true;
        renderer.shadowMap.type = THREE.PCFSoftShadowMap;
        renderer.outputColorSpace = THREE.SRGBColorSpace;
        renderer.toneMapping = THREE.ACESFilmicToneMapping;
        renderer.toneMappingExposure = 1.2;

        container.appendChild(renderer.domElement);

        // Lighting
        scene.add(
            new THREE.AmbientLight("#FFFFFF", 2.1)
        );

        const light = new THREE.DirectionalLight(
            "#FFFFFF",
            3
        );

        light.position.set(5, 9, 6);
        light.castShadow = true;
        scene.add(light);

        // Ground
        const ground = new THREE.Mesh(
            new THREE.PlaneGeometry(16, 16),
            new THREE.MeshStandardMaterial({
                color: "#E3EAEC",
                roughness: 0.9,
            })
        );

        ground.rotation.x = -Math.PI / 2;
        ground.position.y = -0.1;
        ground.receiveShadow = true;
        scene.add(ground);

        const grid = new THREE.GridHelper(
            16,
            32,
            "#B8C9CC",
            "#CFDADD"
        );

        grid.position.y = -0.085;
        scene.add(grid);

        // Building platform
        const platform = new THREE.Mesh(
            new THREE.BoxGeometry(7, 0.24, 5.5),
            new THREE.MeshStandardMaterial({
                color: "#FFFFFF",
                roughness: 0.8,
            })
        );

        platform.position.y = 0.05;
        platform.receiveShadow = true;
        platform.castShadow = true;
        scene.add(platform);

        // Office room blocks
        const roomMaterial = new THREE.MeshStandardMaterial({
            color: "#D2DEE0",
            roughness: 0.8,
        });

        const createRoom = (
            x: number,
            z: number,
            width: number,
            depth: number
        ) => {
            const room = new THREE.Mesh(
                new THREE.BoxGeometry(
                    width,
                    0.12,
                    depth
                ),
                roomMaterial
            );

            room.position.set(x, 0.24, z);
            room.castShadow = true;
            room.receiveShadow = true;
            scene.add(room);
        };

        createRoom(-2, -1.6, 2.3, 1.1);
        createRoom(2, -1.6, 2.3, 1.1);
        createRoom(-2, 1.6, 2.3, 1.1);
        createRoom(2, 1.6, 2.3, 1.1);

        // Walls
        const wallMaterial = new THREE.MeshStandardMaterial({
            color: "#F5F8F8",
            roughness: 0.8,
        });

        const createWall = (
            x: number,
            z: number,
            width: number,
            depth: number,
            height: number
        ) => {
            const wall = new THREE.Mesh(
                new THREE.BoxGeometry(
                    width,
                    height,
                    depth
                ),
                wallMaterial
            );

            wall.position.set(x, height / 2 + 0.2, z);
            wall.castShadow = true;
            scene.add(wall);
        };

        createWall(-3.35, 0, 0.12, 5.5, 1.3);
        createWall(3.35, 0, 0.12, 5.5, 1.3);
        createWall(0, -2.7, 6.7, 0.12, 1.3);

        // Route positions
        const routePoints = [
            new THREE.Vector3(-2.5, 0.45, 1.8),
            new THREE.Vector3(-1.1, 0.45, 0.9),
            new THREE.Vector3(0.7, 0.45, 1.5),
            new THREE.Vector3(2.4, 0.45, 0.3),
            new THREE.Vector3(1.6, 0.45, -1.7),
        ];

        const curve = new THREE.CatmullRomCurve3(
            routePoints
        );

        const routeGeometry = new THREE.BufferGeometry().setFromPoints(
            curve.getPoints(100)
        );

        const routeMaterial = new THREE.LineDashedMaterial({
            color: "#55B99A",
            dashSize: 0.16,
            gapSize: 0.09,
            linewidth: 1,
            transparent: true,
            opacity: 0.85,
        });

        const route = new THREE.Line(
            routeGeometry,
            routeMaterial
        );

        route.computeLineDistances();
        route.position.y = 0.1;
        scene.add(route);

        // Camera locations
        const cameraPositions = [
            new THREE.Vector3(-2.5, 1.4, 1.8),
            new THREE.Vector3(0.7, 1.4, 1.5),
            new THREE.Vector3(2.4, 1.4, 0.3),
        ];

        const cameras: THREE.Group[] = [];
        const cameraRings: THREE.Mesh[] = [];

        cameraPositions.forEach((position, index) => {
            const group = new THREE.Group();

            const body = new THREE.Mesh(
                new THREE.BoxGeometry(0.48, 0.3, 0.35),
                new THREE.MeshStandardMaterial({
                    color: "#3B454E",
                    metalness: 0.45,
                    roughness: 0.4,
                })
            );

            group.add(body);

            const lens = new THREE.Mesh(
                new THREE.CylinderGeometry(
                    0.085,
                    0.11,
                    0.16,
                    24
                ),
                new THREE.MeshStandardMaterial({
                    color: "#1E6670",
                    emissive: "#168E98",
                    emissiveIntensity: 1.3,
                    metalness: 0.6,
                })
            );

            lens.rotation.x = Math.PI / 2;
            lens.position.z = 0.22;
            group.add(lens);

            // Camera mount
            const mount = new THREE.Mesh(
                new THREE.CylinderGeometry(
                    0.035,
                    0.035,
                    0.35,
                    12
                ),
                new THREE.MeshStandardMaterial({
                    color: "#89989D",
                    metalness: 0.5,
                })
            );

            mount.position.y = 0.25;
            group.add(mount);

            group.position.set(
                position.x,
                position.y,
                position.z
            );

            group.rotation.y = -0.5 + index * 0.7;

            scene.add(group);
            cameras.push(group);

            // Camera coverage ring
            const ring = new THREE.Mesh(
                new THREE.RingGeometry(0.25, 0.3, 48),
                new THREE.MeshBasicMaterial({
                    color: "#55B99A",
                    transparent: true,
                    opacity: 0.7,
                    side: THREE.DoubleSide,
                })
            );

            ring.rotation.x = -Math.PI / 2;
            ring.position.set(
                position.x,
                0.19,
                position.z
            );

            scene.add(ring);
            cameraRings.push(ring);
        });

        // Person model
        const person = new THREE.Group();

        const bodyMaterial = new THREE.MeshStandardMaterial({
            color: "#668B99",
            roughness: 0.65,
        });

        const skinMaterial = new THREE.MeshStandardMaterial({
            color: "#D6A17B",
            roughness: 0.8,
        });

        const head = new THREE.Mesh(
            new THREE.SphereGeometry(0.13, 20, 20),
            skinMaterial
        );

        head.position.y = 0.95;
        person.add(head);

        const body = new THREE.Mesh(
            new THREE.CapsuleGeometry(0.14, 0.38, 5, 12),
            bodyMaterial
        );

        body.position.y = 0.58;
        person.add(body);

        const legMaterial = new THREE.MeshStandardMaterial({
            color: "#344C5C",
        });

        const legs: THREE.Mesh[] = [];

        [-0.08, 0.08].forEach((x) => {
            const leg = new THREE.Mesh(
                new THREE.CylinderGeometry(
                    0.045,
                    0.055,
                    0.38,
                    12
                ),
                legMaterial
            );

            leg.position.set(x, 0.19, 0);
            person.add(leg);
            legs.push(leg);
        });

        person.position.copy(routePoints[0]);
        person.scale.setScalar(0.9);

        scene.add(person);

        // Glowing marker below person
        const marker = new THREE.Mesh(
            new THREE.RingGeometry(0.18, 0.23, 48),
            new THREE.MeshBasicMaterial({
                color: "#49B994",
                transparent: true,
                opacity: 0.95,
                side: THREE.DoubleSide,
            })
        );

        marker.rotation.x = -Math.PI / 2;
        marker.position.y = 0.03;
        person.add(marker);

        // Tracking point
        const trackingPoint = new THREE.Mesh(
            new THREE.SphereGeometry(0.065, 20, 20),
            new THREE.MeshBasicMaterial({
                color: "#50D5A5",
            })
        );

        trackingPoint.position.y = 1.2;
        person.add(trackingPoint);

        // Connecting camera paths
        const connections: THREE.Line[] = [];

        cameraPositions.forEach((position) => {
            const points = [
                new THREE.Vector3(
                    position.x,
                    0.4,
                    position.z
                ),
                new THREE.Vector3(
                    position.x,
                    1.1,
                    position.z
                ),
            ];

            const line = new THREE.Line(
                new THREE.BufferGeometry().setFromPoints(points),
                new THREE.LineBasicMaterial({
                    color: "#69B99E",
                    transparent: true,
                    opacity: 0.3,
                })
            );

            scene.add(line);
            connections.push(line);
        });

        // Scanning particle
        const particle = new THREE.Mesh(
            new THREE.SphereGeometry(0.055, 16, 16),
            new THREE.MeshBasicMaterial({
                color: "#3EC99B",
            })
        );

        scene.add(particle);

        // Responsive resizing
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

            // Camera rotation
            cameras.forEach((cam, index) => {
                cam.rotation.y =
                    -0.5 +
                    index * 0.7 +
                    Math.sin(elapsed * 0.6 + index) * 0.08;
            });

            // Camera detection pulses
            cameraRings.forEach((ring, index) => {
                const pulse =
                    1 + Math.sin(elapsed * 2.5 + index) * 0.2;

                ring.scale.setScalar(pulse);
                (
                    ring.material as THREE.MeshBasicMaterial
                ).opacity =
                    0.4 + Math.sin(elapsed * 3 + index) * 0.25;
            });

            // Person moves across historical route
            const progress = (elapsed * 0.09) % 1;

            const point = curve.getPointAt(progress);
            const tangent = curve.getTangentAt(progress);

            person.position.set(
                point.x,
                0,
                point.z
            );

            person.rotation.y = Math.atan2(
                tangent.x,
                tangent.z
            );

            // Walking animation
            legs[0].rotation.x = Math.sin(elapsed * 5) * 0.5;
            legs[1].rotation.x = -Math.sin(elapsed * 5) * 0.5;

            person.position.y =
                Math.abs(Math.sin(elapsed * 5)) * 0.025;

            // Route particle
            const particleProgress = (progress + 0.13) % 1;
            const particlePoint = curve.getPointAt(
                particleProgress
            );

            particle.position.set(
                particlePoint.x,
                0.5,
                particlePoint.z
            );

            // Camera connections
            connections.forEach((line, index) => {
                const material = line.material as THREE.LineBasicMaterial;

                material.opacity =
                    0.2 +
                    Math.max(
                        0,
                        Math.sin(elapsed * 2 + index * 2)
                    ) * 0.55;
            });

            // Scene movement
            scene.rotation.y = Math.sin(elapsed * 0.18) * 0.035;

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
            className={`h-full min-h-[350px] w-full ${className}`}
        />
    );
}
