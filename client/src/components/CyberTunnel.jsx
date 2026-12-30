import { useEffect, useRef } from "react";
import * as THREE from "three";
import "../styles/CyberTunnel.css";

function CyberTunnel() {
    const containerRef = useRef(null);

    useEffect(() => {
        const container = containerRef.current;

        if (!container) return;

        // Create 3D Scene
        const scene = new THREE.Scene();

        scene.background = new THREE.Color("#070b14");
        scene.fog = new THREE.FogExp2("#070b14", 0.035);

        // Create Camera
        const camera = new THREE.PerspectiveCamera(
            75,
            container.clientWidth / Math.max(container.clientHeight, 1),
            0.1,
            200
        );

        camera.position.set(0, 0, 0);

        // Create Renderer
        let renderer;

        try {
            renderer = new THREE.WebGLRenderer({
                antialias: true
            });
        } catch {
            return;
        }

        renderer.setSize(
            container.clientWidth,
            container.clientHeight
        );

        renderer.setPixelRatio(
            Math.min(window.devicePixelRatio, 1.5)
        );

        container.appendChild(renderer.domElement);

        // Tunnel Configuration
        const rings = [];
        const ringCount = 45;
        const spacing = 3;
        const radius = 6;

        // Hexagonal Tunnel Geometry
        const geometry = new THREE.TorusGeometry(
            radius,
            0.045,
            8,
            6
        );

        const purpleMaterial = new THREE.MeshBasicMaterial({
            color: "#8b5cf6"
        });

        const cyanMaterial = new THREE.MeshBasicMaterial({
            color: "#22d3ee"
        });

        // Create Tunnel Rings
        for (let i = 0; i < ringCount; i++) {
            const material =
                i % 2 === 0
                    ? purpleMaterial
                    : cyanMaterial;

            const ring = new THREE.Mesh(
                geometry,
                material
            );

            ring.position.z = -i * spacing - spacing;

            ring.rotation.z = Math.PI / 6;

            scene.add(ring);
            rings.push(ring);
        }

        // Create Connecting Tunnel Lines
        const linePoints = [];

        for (let i = 0; i < 6; i++) {
            const angle =
                (i / 6) * Math.PI * 2 + Math.PI / 6;

            const x = Math.cos(angle) * radius;
            const y = Math.sin(angle) * radius;

            linePoints.push(
                new THREE.Vector3(x, y, 2),
                new THREE.Vector3(
                    x,
                    y,
                    -ringCount * spacing
                )
            );
        }

        const lineGeometry =
            new THREE.BufferGeometry().setFromPoints(
                linePoints
            );

        const lineMaterial = new THREE.LineBasicMaterial({
            color: "#4338ca",
            transparent: true,
            opacity: 0.35
        });

        const tunnelLines = new THREE.LineSegments(
            lineGeometry,
            lineMaterial
        );

        scene.add(tunnelLines);

        // Slow Cinematic Movement
        const speed = 3.0;

        const reducedMotion = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        );

        let animationId;
        let previousTime = performance.now();

        function animate(currentTime) {
            const delta = Math.min(
                (currentTime - previousTime) / 1000,
                0.05
            );

            previousTime = currentTime;

            if (!reducedMotion.matches) {
                rings.forEach((ring) => {
                    ring.position.z += speed * delta;

                    if (ring.position.z > 0) {
                        ring.position.z -=
                            ringCount * spacing;
                    }
                });
            }

            renderer.render(scene, camera);

            animationId =
                requestAnimationFrame(animate);
        }

        animationId = requestAnimationFrame(animate);

        // Responsive Resize
        function handleResize() {
            camera.aspect =
                container.clientWidth /
                Math.max(container.clientHeight, 1);

            camera.updateProjectionMatrix();

            renderer.setSize(
                container.clientWidth,
                container.clientHeight
            );
        }

        const resizeObserver =
            new ResizeObserver(handleResize);

        resizeObserver.observe(container);

        // Cleanup
        return () => {
            cancelAnimationFrame(animationId);

            resizeObserver.disconnect();

            geometry.dispose();
            purpleMaterial.dispose();
            cyanMaterial.dispose();

            lineGeometry.dispose();
            lineMaterial.dispose();

            renderer.dispose();
            renderer.domElement.remove();
        };

    }, []);

    return (
        <div className="cyber-tunnel" aria-hidden="true">
            <div
                className="tunnel-canvas"
                ref={containerRef}
            />

            <div className="tunnel-overlay" />
        </div>
    );
}

export default CyberTunnel;