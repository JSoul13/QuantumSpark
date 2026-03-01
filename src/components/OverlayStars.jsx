import React, { useEffect, useRef } from 'react';

/**
 * Renders a small twinkling star canvas overlaid on a Spline scene section.
 * Uses mix-blend-mode: screen so stars appear only on dark areas and
 * naturally disappear on brighter robot surfaces.
 */
const OverlayStars = () => {
    const canvasRef = useRef(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        const ctx = canvas.getContext('2d');
        let animationId;

        const resize = () => {
            canvas.width = canvas.offsetWidth;
            canvas.height = canvas.offsetHeight;
        };

        const starCount = 120;
        const stars = Array.from({ length: starCount }, () => ({
            x: Math.random(),
            y: Math.random(),
            radius: Math.random() * 1.2 + 0.3,
            opacity: Math.random() * 0.7 + 0.1,
            twinkleSpeed: Math.random() * 0.015 + 0.003,
            twinkleDir: Math.random() > 0.5 ? 1 : -1,
        }));

        const draw = () => {
            canvas.width = canvas.offsetWidth;
            canvas.height = canvas.offsetHeight;
            ctx.clearRect(0, 0, canvas.width, canvas.height);

            stars.forEach(star => {
                star.opacity += star.twinkleSpeed * star.twinkleDir;
                if (star.opacity >= 0.9 || star.opacity <= 0.05) star.twinkleDir *= -1;

                ctx.beginPath();
                ctx.arc(
                    star.x * canvas.width,
                    star.y * canvas.height,
                    star.radius,
                    0, Math.PI * 2
                );
                ctx.fillStyle = `rgba(200, 220, 255, ${star.opacity})`;
                ctx.fill();
            });

            animationId = requestAnimationFrame(draw);
        };

        resize();
        draw();

        const resizeObserver = new ResizeObserver(resize);
        resizeObserver.observe(canvas);

        return () => {
            cancelAnimationFrame(animationId);
            resizeObserver.disconnect();
        };
    }, []);

    return (
        <canvas
            ref={canvasRef}
            style={{
                position: 'absolute',
                top: 0,
                left: 0,
                width: '100%',
                height: '100%',
                zIndex: 2,
                pointerEvents: 'none',
                mixBlendMode: 'screen',
            }}
        />
    );
};

export default OverlayStars;
