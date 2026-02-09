import React, { useRef, useEffect, useState } from 'react';

/**
 * BlochSphere Component
 * 
 * Visualizes a quantum state as an arrow on a 3D sphere.
 * Features smooth animated transitions between states.
 */

// Helper to extract Bloch coordinates from quantum state
function stateToBloch(state) {
    if (!state) return { x: 0, y: 0, z: 1 };

    const [alpha, beta] = state;
    const alphaMagSq = alpha.re * alpha.re + alpha.im * alpha.im;
    const betaMagSq = beta.re * beta.re + beta.im * beta.im;

    const z = alphaMagSq - betaMagSq;
    const x = 2 * (alpha.re * beta.re + alpha.im * beta.im);
    const y = 2 * (alpha.re * beta.im - alpha.im * beta.re);

    return { x, y, z };
}

export default function BlochSphere({
    state,
    proposalAxis = null,
    size = 300,
    showAxes = true,
    label = null
}) {
    const canvasRef = useRef(null);
    const animationRef = useRef(null);
    const currentPosRef = useRef({ x: 0, y: 0, z: 1 });
    const targetPosRef = useRef({ x: 0, y: 0, z: 1 });

    // Update target when state changes
    useEffect(() => {
        targetPosRef.current = stateToBloch(state);
    }, [state]);

    // Animation loop for smooth transitions
    useEffect(() => {
        const canvas = canvasRef.current;
        const ctx = canvas.getContext('2d');
        const cx = size / 2;
        const cy = size / 2;
        const radius = size * 0.35;

        const lerp = (a, b, t) => a + (b - a) * t;
        const smoothing = 0.15; // Lower = smoother, higher = snappier

        const draw = () => {
            // Smoothly interpolate current position toward target
            const current = currentPosRef.current;
            const target = targetPosRef.current;

            current.x = lerp(current.x, target.x, smoothing);
            current.y = lerp(current.y, target.y, smoothing);
            current.z = lerp(current.z, target.z, smoothing);

            // Clear canvas
            ctx.fillStyle = '#0a0a0f';
            ctx.fillRect(0, 0, size, size);

            // Draw outer glow
            const gradient = ctx.createRadialGradient(cx, cy, radius * 0.8, cx, cy, radius * 1.2);
            gradient.addColorStop(0, 'rgba(99, 102, 241, 0.1)');
            gradient.addColorStop(1, 'rgba(99, 102, 241, 0)');
            ctx.fillStyle = gradient;
            ctx.fillRect(0, 0, size, size);

            // Draw sphere (wireframe style)
            ctx.strokeStyle = 'rgba(99, 102, 241, 0.3)';
            ctx.lineWidth = 1;

            // Main circle
            ctx.beginPath();
            ctx.arc(cx, cy, radius, 0, Math.PI * 2);
            ctx.stroke();

            // Equator ellipse
            ctx.beginPath();
            ctx.ellipse(cx, cy, radius, radius * 0.3, 0, 0, Math.PI * 2);
            ctx.stroke();

            // Vertical ellipse
            ctx.beginPath();
            ctx.ellipse(cx, cy, radius * 0.3, radius, 0, 0, Math.PI * 2);
            ctx.stroke();

            if (showAxes) {
                ctx.fillStyle = 'rgba(255, 255, 255, 0.5)';
                ctx.font = '12px monospace';
                ctx.textAlign = 'center';
                ctx.fillText('↑ YES', cx, cy - radius - 10);
                ctx.fillText('↓ NO', cx, cy + radius + 20);
                ctx.fillText('→', cx + radius + 10, cy + 4);
                ctx.fillText('←', cx - radius - 10, cy + 4);
            }

            // Draw proposal axis if provided
            if (proposalAxis !== null) {
                const axisAngle = (proposalAxis * Math.PI) / 180;
                ctx.strokeStyle = 'rgba(251, 191, 36, 0.6)';
                ctx.lineWidth = 2;
                ctx.setLineDash([5, 5]);

                const axisX = Math.sin(axisAngle) * radius;
                const axisZ = Math.cos(axisAngle) * radius;

                ctx.beginPath();
                ctx.moveTo(cx - axisX, cy + axisZ);
                ctx.lineTo(cx + axisX, cy - axisZ);
                ctx.stroke();
                ctx.setLineDash([]);
            }

            // Draw state arrow with smooth animated position
            const projX = cx + current.x * radius;
            const projY = cy - current.z * radius;

            // Draw arrow from center to state
            const arrowGradient = ctx.createLinearGradient(cx, cy, projX, projY);
            arrowGradient.addColorStop(0, 'rgba(34, 197, 94, 0.3)');
            arrowGradient.addColorStop(1, 'rgba(34, 197, 94, 1)');

            ctx.strokeStyle = arrowGradient;
            ctx.lineWidth = 3;
            ctx.lineCap = 'round';

            ctx.beginPath();
            ctx.moveTo(cx, cy);
            ctx.lineTo(projX, projY);
            ctx.stroke();

            // Draw arrowhead
            const angle = Math.atan2(projY - cy, projX - cx);
            const headLen = 12;

            ctx.fillStyle = 'rgba(34, 197, 94, 1)';
            ctx.beginPath();
            ctx.moveTo(projX, projY);
            ctx.lineTo(
                projX - headLen * Math.cos(angle - Math.PI / 6),
                projY - headLen * Math.sin(angle - Math.PI / 6)
            );
            ctx.lineTo(
                projX - headLen * Math.cos(angle + Math.PI / 6),
                projY - headLen * Math.sin(angle + Math.PI / 6)
            );
            ctx.closePath();
            ctx.fill();

            // Draw state point
            ctx.fillStyle = '#22c55e';
            ctx.beginPath();
            ctx.arc(projX, projY, 6, 0, Math.PI * 2);
            ctx.fill();

            // Add glow to point
            const pointGlow = ctx.createRadialGradient(projX, projY, 0, projX, projY, 15);
            pointGlow.addColorStop(0, 'rgba(34, 197, 94, 0.5)');
            pointGlow.addColorStop(1, 'rgba(34, 197, 94, 0)');
            ctx.fillStyle = pointGlow;
            ctx.beginPath();
            ctx.arc(projX, projY, 15, 0, Math.PI * 2);
            ctx.fill();

            // Draw label if provided
            if (label) {
                ctx.fillStyle = 'rgba(255, 255, 255, 0.8)';
                ctx.font = 'bold 14px system-ui';
                ctx.textAlign = 'center';
                ctx.fillText(label, cx, size - 10);
            }

            // Continue animation loop
            animationRef.current = requestAnimationFrame(draw);
        };

        // Start animation loop
        animationRef.current = requestAnimationFrame(draw);

        // Cleanup on unmount
        return () => {
            if (animationRef.current) {
                cancelAnimationFrame(animationRef.current);
            }
        };
    }, [size, showAxes, proposalAxis, label]);

    return (
        <canvas
            ref={canvasRef}
            width={size}
            height={size}
            style={{ borderRadius: '8px' }}
        />
    );
}
