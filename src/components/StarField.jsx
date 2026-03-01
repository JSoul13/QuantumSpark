import React, { useEffect, useRef } from 'react';

const StarField = () => {
    const canvasRef = useRef(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        const ctx = canvas.getContext('2d');
        let animationId;

        const resize = () => {
            canvas.width = window.innerWidth;
            canvas.height = document.body.scrollHeight;
        };

        // Create stars
        const starCount = 350;
        const stars = Array.from({ length: starCount }, () => ({
            x: Math.random() * window.innerWidth,
            y: Math.random() * window.innerHeight * 5,
            radius: Math.random() * 1.5 + 0.2,
            opacity: Math.random(),
            speed: Math.random() * 0.3 + 0.05,
            twinkleSpeed: Math.random() * 0.02 + 0.005,
            twinkleDirection: Math.random() > 0.5 ? 1 : -1,
        }));

        // Nebula clouds
        const nebulas = [
            { x: 0.2, y: 0.15, r: 300, color: 'rgba(0, 68, 255, 0.07)' },
            { x: 0.75, y: 0.4, r: 250, color: 'rgba(255, 0, 255, 0.06)' },
            { x: 0.45, y: 0.7, r: 350, color: 'rgba(0, 100, 200, 0.05)' },
            { x: 0.85, y: 0.85, r: 200, color: 'rgba(180, 0, 255, 0.05)' },
        ];

        const draw = () => {
            canvas.width = window.innerWidth;
            canvas.height = document.body.scrollHeight;
            ctx.clearRect(0, 0, canvas.width, canvas.height);

            // Background
            const bg = ctx.createLinearGradient(0, 0, 0, canvas.height);
            bg.addColorStop(0, '#000005');
            bg.addColorStop(0.5, '#020010');
            bg.addColorStop(1, '#000005');
            ctx.fillStyle = bg;
            ctx.fillRect(0, 0, canvas.width, canvas.height);

            // Nebula glow
            nebulas.forEach(n => {
                const grd = ctx.createRadialGradient(
                    n.x * canvas.width, n.y * canvas.height, 0,
                    n.x * canvas.width, n.y * canvas.height, n.r
                );
                grd.addColorStop(0, n.color);
                grd.addColorStop(1, 'transparent');
                ctx.fillStyle = grd;
                ctx.fillRect(0, 0, canvas.width, canvas.height);
            });

            // Stars
            stars.forEach(star => {
                star.opacity += star.twinkleSpeed * star.twinkleDirection;
                if (star.opacity > 1 || star.opacity < 0.1) {
                    star.twinkleDirection *= -1;
                }
                star.y -= star.speed;
                if (star.y < 0) {
                    star.y = canvas.height;
                    star.x = Math.random() * canvas.width;
                }

                ctx.beginPath();
                ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
                ctx.fillStyle = `rgba(255, 255, 255, ${star.opacity})`;
                ctx.fill();

                // Bright stars get a tiny glow cross
                if (star.radius > 1.2) {
                    ctx.strokeStyle = `rgba(180, 180, 255, ${star.opacity * 0.4})`;
                    ctx.lineWidth = 0.5;
                    ctx.beginPath();
                    ctx.moveTo(star.x - star.radius * 3, star.y);
                    ctx.lineTo(star.x + star.radius * 3, star.y);
                    ctx.moveTo(star.x, star.y - star.radius * 3);
                    ctx.lineTo(star.x, star.y + star.radius * 3);
                    ctx.stroke();
                }
            });

            animationId = requestAnimationFrame(draw);
        };

        resize();
        draw();

        return () => {
            cancelAnimationFrame(animationId);
        };
    }, []);

    return (
        <canvas
            ref={canvasRef}
            data-starfield="true"
            style={{
                position: 'fixed',
                top: 0,
                left: 0,
                width: '100%',
                height: '100%',
                zIndex: -1,
                pointerEvents: 'none',
            }}
        />
    );
};

export default StarField;
