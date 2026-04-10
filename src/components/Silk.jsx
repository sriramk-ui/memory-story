import { useEffect, useRef } from 'react';

const Silk = ({
    speed = 5,
    scale = 1,
    color = '#7B7481',
    noiseIntensity = 1.5,
    rotation = 0
}) => {
    const canvasRef = useRef(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        const ctx = canvas.getContext('2d');
        let frameId;
        let time = 0;

        const resize = () => {
            if (canvas.parentElement) {
                canvas.width = canvas.parentElement.offsetWidth;
                canvas.height = canvas.parentElement.offsetHeight;
            }
        };
        window.addEventListener('resize', resize);
        resize();

        // Simple noise function placeholder
        // In a real implementation with dependencies, we'd use simplex-noise
        const noise = (x, y) => {
            return Math.sin(x * 0.01 * scale + time) * Math.cos(y * 0.01 * scale + time);
        };

        const draw = () => {
            ctx.fillStyle = getComputedStyle(document.body).backgroundColor || '#000';
            ctx.clearRect(0, 0, canvas.width, canvas.height); // Clear but keep transparent background possible

            ctx.strokeStyle = color;
            ctx.lineWidth = 1;

            const lines = 20; // Number of silk threads
            const spacing = canvas.height / lines;

            ctx.save();
            // Apply rotation around center
            ctx.translate(canvas.width / 2, canvas.height / 2);
            ctx.rotate(rotation * Math.PI / 180);
            ctx.translate(-canvas.width / 2, -canvas.height / 2);

            for (let i = 0; i < lines * 2; i++) { // Draw extra lines to cover rotation coverage
                ctx.beginPath();
                let yBase = (i - lines / 2) * spacing;

                for (let x = -100; x < canvas.width + 100; x += 10) {
                    // Create wave effect
                    let noiseVal = noise(x, i * 50);
                    let yOffset = noiseVal * noiseIntensity * 20;

                    // Add flowing movement
                    let wave = Math.sin(x * 0.005 * scale + time * speed * 0.1 + i * 0.5);
                    let y = yBase + yOffset + wave * 50;

                    if (x === -100) ctx.moveTo(x, y);
                    else ctx.lineTo(x, y);
                }
                ctx.stroke();
            }

            ctx.restore();

            time += 0.01;
            frameId = requestAnimationFrame(draw);
        };

        draw();

        return () => {
            window.removeEventListener('resize', resize);
            cancelAnimationFrame(frameId);
        };
    }, [speed, scale, color, noiseIntensity, rotation]);

    return <canvas ref={canvasRef} style={{ width: '100%', height: '100%', display: 'block' }} />;
};

export default Silk;
