import { useEffect, useRef } from "react";
import "../styles/AnimatedBackground.css";

function AnimatedBackground() {
    const backgroundRef = useRef(null);

    useEffect(() => {
        const handleMouseMove = (event) => {
            if (!backgroundRef.current) return;

            backgroundRef.current.style.setProperty(
                "--mouse-x",
                `${event.clientX}px`
            );

            backgroundRef.current.style.setProperty(
                "--mouse-y",
                `${event.clientY}px`
            );
        };

        window.addEventListener("mousemove", handleMouseMove);

        return () => {
            window.removeEventListener("mousemove", handleMouseMove);
        };
    }, []);

    return (
        <div
            className="animated-background"
            ref={backgroundRef}
            aria-hidden="true"
        >
            <div className="background-grid" />

            <div className="glow-orb orb-one" />
            <div className="glow-orb orb-two" />
            <div className="glow-orb orb-three" />

            <div className="cursor-glow" />

            <div className="background-particles">
                {Array.from({ length: 25 }, (_, index) => (
                    <span
                        key={index}
                        className="background-particle"
                        style={{
                            left: `${(index * 37) % 100}%`,
                            top: `${(index * 23) % 100}%`,
                            animationDelay: `${index * 0.4}s`,
                            animationDuration: `${5 + index % 7}s`
                        }}
                    />
                ))}
            </div>
        </div>
    );
}

export default AnimatedBackground;