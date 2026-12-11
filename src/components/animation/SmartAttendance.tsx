
import { useEffect, useRef } from "react";
import * as THREE from "three";

interface SmartAttendanceSceneProps {
    className?: string;
}

interface Employee {
    group: THREE.Group;
    leftArm: THREE.Group;
    rightArm: THREE.Group;
    leftLeg: THREE.Group;
    rightLeg: THREE.Group;
    detection: THREE.Group;
    initialX: number;
    speed: number;
    offset: number;
}

function createEmployee(
    scene: THREE.Scene,
    x: number,
    color: string,
    speed: number,
    offset: number
): Employee {

    const group = new THREE.Group();

    const material = new THREE.MeshStandardMaterial({
        color,
        roughness: 0.65,
    });

    const skin = new THREE.MeshStandardMaterial({
        color: "#D6A17B",
        roughness: 0.8,
    });

    const dark = new THREE.MeshStandardMaterial({
        color: "#26333E",
        roughness: 0.7,
    });

    // Head
    const head = new THREE.Mesh(
        new THREE.SphereGeometry(0.16, 24, 24),
        skin
    );

    head.position.y = 1.65;
    group.add(head);

    // Hair
    const hair = new THREE.Mesh(
        new THREE.SphereGeometry(0.165, 20, 20),
        dark
    );

    hair.scale.set(1, 0.55, 1);
    hair.position.set(0, 1.74, 0);
    group.add(hair);

    // Body
    const body = new THREE.Mesh(
        new THREE.BoxGeometry(0.48, 0.65, 0.27),
        material
    );

    body.position.y = 1.12;
    group.add(body);

    // Neck
    const neck = new THREE.Mesh(
        new THREE.CylinderGeometry(0.065, 0.065, 0.12, 16),
        skin
    );

    neck.position.y = 1.52;
    group.add(neck);

    // Arms
    const createLimb = (
        radius: number,
        length: number,
        mat: THREE.Material
    ) => {
        const pivot = new THREE.Group();

        const mesh = new THREE.Mesh(
            new THREE.CylinderGeometry(
                radius * 0.8,
                radius,
                length,
                12
            ),
            mat
        );

        mesh.position.y = -length / 2;
        pivot.add(mesh);

        return pivot;
    };

    const leftArm = createLimb(0.075, 0.55, material);
    const rightArm = createLimb(0.075, 0.55, material);

    leftArm.position.set(-0.3, 1.36, 0);
    rightArm.position.set(0.3, 1.36, 0);

    group.add(leftArm, rightArm);

    // Legs
    const leftLeg = createLimb(0.095, 0.65, dark);
    const rightLeg = createLimb(0.095, 0.65, dark);

    leftLeg.position.set(-0.13, 0.78, 0);
    rightLeg.position.set(0.13, 0.78, 0);

    group.add(leftLeg, rightLeg);

    // Shoes
    [-0.13, 0.13].forEach((position) => {
        const shoe = new THREE.Mesh(
            new THREE.BoxGeometry(0.2, 0.1, 0.32),
            dark
        );

        shoe.position.set(position, 0.09, 0.07);
        group.add(shoe);
    });

    // Detection frame
    const detection = new THREE.Group();

    const points = [
        [-0.4, 0, -0.25],
        [0.4, 0, -0.25],
        [0.4, 1.95, -0.25],
        [-0.4, 1.95, -0.25],
    ];

    const corners = [
        [0, 0], [1, 0],
        [1, 1], [0, 1],
    ];

    corners.forEach(([index]) => {
        const p = points[index];

        const geometry = new THREE.BufferGeometry().setFromPoints([
            new THREE.Vector3(p[0], p[1], p[2]),
        ]);

        const dot = new THREE.Points(
            geometry,
            new THREE.PointsMaterial({
                color: "#69E6B2",
                size: 0.06,
            })
        );

        detection.add(dot);
    });

    const frameMaterial = new THREE.LineBasicMaterial({
        color: "#69E6B2",
        transparent: true,
        opacity: 0.9,
    });

    const framePoints = [
        new THREE.Vector3(-0.4, 0, -0.25),
        new THREE.Vector3(0.4, 0, -0.25),
        new THREE.Vector3(0.4, 1.95, -0.25),
        new THREE.Vector3(-0.4, 1.95, -0.25),
        new THREE.Vector3(-0.4, 0, -0.25),
    ];

    detection.add(
        new THREE.Line(
            new THREE.BufferGeometry().setFromPoints(framePoints),
            frameMaterial
        )
    );

    detection.visible = false;
    group.add(detection);

    group.position.x = x;
    group.position.y = 0;

    scene.add(group);

    return {
        group,
        leftArm,
        rightArm,
        leftLeg,
        rightLeg,
        detection,
        initialX: x,
        speed,
        offset,
    };
}

export default function SmartAttendanceScene({
    className = "",
}: SmartAttendanceSceneProps) {

    const mountRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const container = mountRef.current;
        if (!container) return;

        const scene = new THREE.Scene();

        scene.background = new THREE.Color("#E9EEF0");

        const camera = new THREE.PerspectiveCamera(
            42,
            1,
            0.1,
            100
        );

        camera.position.set(5, 4.5, 8);
        camera.lookAt(0, 1.1, 0);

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
        const ambient = new THREE.AmbientLight(
            "#FFFFFF",
            2
        );

        scene.add(ambient);

        const directional = new THREE.DirectionalLight(
            "#FFFFFF",
            3
        );

        directional.position.set(4, 8, 5);
        directional.castShadow = true;
        scene.add(directional);

        // Floor
        const floor = new THREE.Mesh(
            new THREE.PlaneGeometry(20, 20),
            new THREE.MeshStandardMaterial({
                color: "#DCE3E6",
                roughness: 0.9,
            })
        );

        floor.rotation.x = -Math.PI / 2;
        floor.position.y = -0.04;
        floor.receiveShadow = true;
        scene.add(floor);

        // Floor grid
        const grid = new THREE.GridHelper(
            20,
            35,
            "#B8C8CE",
            "#CCD6DA"
        );

        grid.position.y = -0.025;
        scene.add(grid);

        // Back wall
        const wall = new THREE.Mesh(
            new THREE.BoxGeometry(12, 5, 0.2),
            new THREE.MeshStandardMaterial({
                color: "#F7F9FA",
                roughness: 0.9,
            })
        );

        wall.position.set(0, 2.4, -3);
        scene.add(wall);

        // CCTV Camera
        const cctv = new THREE.Group();

        const cameraBody = new THREE.Mesh(
            new THREE.BoxGeometry(0.85, 0.42, 0.55),
            new THREE.MeshStandardMaterial({
                color: "#3B454E",
                metalness: 0.5,
                roughness: 0.35,
            })
        );

        cctv.add(cameraBody);

        // Camera lens
        const lens = new THREE.Mesh(
            new THREE.CylinderGeometry(
                0.16,
                0.2,
                0.2,
                32
            ),
            new THREE.MeshStandardMaterial({
                color: "#172B36",
                metalness: 0.7,
                roughness: 0.2,
            })
        );

        lens.rotation.x = Math.PI / 2;
        lens.position.z = 0.35;
        cctv.add(lens);

        const glass = new THREE.Mesh(
            new THREE.SphereGeometry(0.105, 24, 24),
            new THREE.MeshStandardMaterial({
                color: "#52C5DC",
                emissive: "#147D99",
                emissiveIntensity: 1.5,
                metalness: 0.7,
                roughness: 0.1,
            })
        );

        glass.position.set(0, 0, 0.46);
        cctv.add(glass);

        // Camera mounting arm
        const mount = new THREE.Mesh(
            new THREE.CylinderGeometry(0.045, 0.045, 0.7, 16),
            new THREE.MeshStandardMaterial({
                color: "#65737B",
                metalness: 0.5,
            })
        );

        mount.position.y = 0.48;
        cctv.add(mount);

        cctv.position.set(1.8, 3.3, -1.8);
        cctv.rotation.x = -0.2;
        scene.add(cctv);

        // Camera detection beam
        const beamGeometry = new THREE.ConeGeometry(
            1.9,
            4.6,
            32,
            1,
            true
        );

        const beamMaterial = new THREE.MeshBasicMaterial({
            color: "#59BFA0",
            transparent: true,
            opacity: 0.075,
            side: THREE.DoubleSide,
            depthWrite: false,
        });

        const beam = new THREE.Mesh(
            beamGeometry,
            beamMaterial
        );

        beam.rotation.x = Math.PI / 2;
        beam.position.set(0, -1.4, 0.5);
        cctv.add(beam);

        // Scanning laser
        const scanGeometry = new THREE.BufferGeometry();

        const scanPositions = new Float32Array([
            -2.2, 0, 0,
            2.2, 0, 0,
        ]);

        scanGeometry.setAttribute(
            "position",
            new THREE.BufferAttribute(scanPositions, 3)
        );

        const scanLine = new THREE.Line(
            scanGeometry,
            new THREE.LineBasicMaterial({
                color: "#43B99A",
                transparent: true,
                opacity: 0.8,
            })
        );

        scene.add(scanLine);

        // Employees
        const employees = [
            createEmployee(scene, -2.6, "#527D92", 0.48, 0),
            createEmployee(scene, -0.6, "#B78A61", 0.42, 2),
            createEmployee(scene, 1.5, "#667C9A", 0.45, 4),
        ];

        employees.forEach((employee) => {
            employee.group.traverse((child) => {
                if (child instanceof THREE.Mesh) {
                    child.castShadow = true;
                }
            });
        });

        // Detection pulse
        const pulseGeometry = new THREE.RingGeometry(
            0.4,
            0.44,
            64
        );

        const pulseMaterial = new THREE.MeshBasicMaterial({
            color: "#3EC79A",
            transparent: true,
            opacity: 0.8,
            side: THREE.DoubleSide,
        });

        const pulse = new THREE.Mesh(
            pulseGeometry,
            pulseMaterial
        );

        pulse.rotation.x = -Math.PI / 2;
        pulse.position.set(0, 0.015, 0);
        scene.add(pulse);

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

        let frameId = 0;
        let active = true;

        const animate = () => {
            if (!active) return;

            frameId = requestAnimationFrame(animate);

            const elapsed = clock.getElapsedTime();

            // Camera scanning
            cctv.rotation.y = Math.sin(elapsed * 0.65) * 0.2;

            // Scan line
            const scanY = Math.sin(elapsed * 1.4) * 1.6;

            scanLine.position.set(
                0,
                1.3 + scanY,
                -0.5
            );

            // Employee walking
            employees.forEach((employee, index) => {

                const walkTime =
                    elapsed * employee.speed + employee.offset;

                const movement =
                    Math.sin(walkTime) * 0.8;

                // Walking from left to right
                const progress =
                    (elapsed * employee.speed * 0.45 +
                        employee.offset * 0.17) % 6;

                employee.group.position.x = -3.2 + progress;

                employee.group.position.z =
                    index * 0.42 - 0.5;

                // Walking animation
                employee.leftLeg.rotation.x = movement;
                employee.rightLeg.rotation.x = -movement;

                employee.leftArm.rotation.x = -movement * 0.65;
                employee.rightArm.rotation.x = movement * 0.65;

                employee.group.position.y =
                    Math.abs(Math.sin(walkTime * 2)) * 0.045;

                // Detection zone
                const detected =
                    employee.group.position.x > 0.2 &&
                    employee.group.position.x < 1.8;

                employee.detection.visible = detected;

                if (detected) {
                    const glow = 0.7 +
                        Math.sin(elapsed * 8) * 0.3;

                    employee.detection.scale.setScalar(
                        1 + Math.sin(elapsed * 5) * 0.015
                    );

                    employee.detection.traverse((child) => {
                        if (child instanceof THREE.Line) {
                            const mat = child.material as THREE.LineBasicMaterial;
                            mat.opacity = glow;
                        }
                    });
                }
            });

            // Pulsating floor ring
            const pulseScale =
                1 + Math.abs(Math.sin(elapsed * 2)) * 1.5;

            pulse.scale.setScalar(pulseScale);

            pulseMaterial.opacity =
                0.5 - Math.abs(Math.sin(elapsed * 2)) * 0.35;

            renderer.render(scene, camera);
        };

        animate();

        return () => {
            active = false;
            cancelAnimationFrame(frameId);
            resizeObserver.disconnect();

            scene.traverse((object) => {
                if (object instanceof THREE.Mesh ||
                    object instanceof THREE.Line ||
                    object instanceof THREE.Points) {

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
            className={`relative h-full min-h-[350px] w-full overflow-hidden ${className}`}
        />
    );
}
