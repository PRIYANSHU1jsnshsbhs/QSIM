import React, { useState, useEffect } from 'react';
import BlochSphere from '../components/BlochSphere';
import { createState, applyRotation, fidelity, stateToBloch, blochToAngles } from '../simulation/quantum';

/**
 * Step 5: Opinions Drift Between Votes
 * 
 * Your arrow can slowly rotate between votes.
 * This represents genuine opinion change.
 */

export default function Step5({ state, setState }) {
    const [rotation, setRotation] = useState({ theta: 0, phi: 0 });
    const [history, setHistory] = useState([]);
    const [isAnimating, setIsAnimating] = useState(false);
    const [demoStep, setDemoStep] = useState(0);

    // Auto-play demo
    const runDemo = () => {
        setIsAnimating(true);
        setDemoStep(0);

        // Reset state to center
        const initialState = createState(Math.PI / 4, 0);
        setState(initialState);
        setHistory([]);
    };

    useEffect(() => {
        if (!isAnimating) return;

        const steps = [
            { theta: 5, phi: 10, label: "Day 1: Read an article" },
            { theta: 8, phi: 5, label: "Day 2: Talked to a friend" },
            { theta: -3, phi: 7, label: "Day 3: Thought about it more" },
            { theta: 4, phi: -5, label: "Day 4: Saw new data" },
            { theta: 6, phi: 3, label: "Day 5: Made up your mind" },
        ];

        if (demoStep >= steps.length) {
            setIsAnimating(false);
            return;
        }

        const timer = setTimeout(() => {
            const step = steps[demoStep];
            const thetaDelta = (step.theta * Math.PI) / 180;
            const phiDelta = (step.phi * Math.PI) / 180;

            const prevState = [...state];
            const newState = applyRotation(state, thetaDelta, phiDelta);
            const f = fidelity(prevState, newState);

            setHistory(prev => [...prev, {
                label: step.label,
                rotation: step,
                fidelity: f
            }]);

            setState(newState);
            setDemoStep(prev => prev + 1);
        }, 1200);

        return () => clearTimeout(timer);
    }, [isAnimating, demoStep, state, setState]);

    const applyManualRotation = () => {
        const prevState = [...state];
        const thetaDelta = (rotation.theta * Math.PI) / 180;
        const phiDelta = (rotation.phi * Math.PI) / 180;

        const newState = applyRotation(state, thetaDelta, phiDelta);
        const f = fidelity(prevState, newState);

        setHistory(prev => [...prev, {
            label: "Manual rotation",
            rotation: { ...rotation },
            fidelity: f
        }]);

        setState(newState);
        setRotation({ theta: 0, phi: 0 });
    };

    const currentBloch = state ? stateToBloch(state) : { x: 0, y: 0, z: 1 };
    const angles = blochToAngles(currentBloch);

    return (
        <div className="step-content">
            <div className="step-header">
                <span className="step-badge">Step 5</span>
                <h1>Opinions Drift Over Time</h1>
            </div>

            <div className="step-explanation">
                <div className="concept-card">
                    <h3>🌅 The Big Idea</h3>
                    <p>
                        Between votes, your opinion can change. Maybe you:
                    </p>
                    <ul>
                        <li>📰 Read an article that changed your mind</li>
                        <li>💬 Had a conversation with someone knowledgeable</li>
                        <li>🤔 Simply thought about it more deeply</li>
                    </ul>
                    <p style={{ marginTop: '12px' }}>
                        This is modeled as your arrow <strong>rotating slowly</strong> on the sphere.
                    </p>
                </div>

                <div className="concept-card highlight">
                    <h3>⚠️ The Critical Rule: Smooth Movement Only</h3>
                    <p>
                        Your arrow can rotate, but it must stay the <strong>same length</strong> (always = 1).
                    </p>
                    <div className="movement-rules">
                        <div className="rule allowed">
                            <span className="rule-icon">✓</span>
                            <span>Small rotations (few degrees per day)</span>
                        </div>
                        <div className="rule forbidden">
                            <span className="rule-icon">✗</span>
                            <span>Teleporting (instant 180° flip)</span>
                        </div>
                        <div className="rule forbidden">
                            <span className="rule-icon">✗</span>
                            <span>Stretching or shrinking the arrow</span>
                        </div>
                    </div>
                    <p style={{ marginTop: '12px', fontSize: '0.9rem', color: '#a0a0b0' }}>
                        This is called a "unitary transformation" — like turning a globe without denting it.
                    </p>
                </div>
            </div>

            <div className="step-interactive">
                <div className="evolution-demo">
                    <div className="sphere-section">
                        <BlochSphere state={state} size={300} />
                        <div className="position-display">
                            <span>Position: θ = {((angles.theta * 180) / Math.PI).toFixed(0)}°</span>
                            <span>φ = {((angles.phi * 180) / Math.PI).toFixed(0)}°</span>
                        </div>
                    </div>

                    <div className="demo-controls">
                        <h3>🎬 Watch Opinion Evolve</h3>
                        <p>See how opinions drift naturally over 5 days:</p>

                        <button
                            className={`run-btn ${isAnimating ? 'playing' : ''}`}
                            onClick={runDemo}
                            disabled={isAnimating}
                        >
                            {isAnimating ? '🔄 Evolving...' : '▶️ Run 5-Day Demo'}
                        </button>

                        {history.length > 0 && (
                            <div className="evolution-log">
                                <h4>Evolution Log</h4>
                                {history.map((h, i) => (
                                    <div key={i} className={`log-item ${h.fidelity > 0.95 ? 'smooth' : h.fidelity > 0.8 ? 'moderate' : 'rough'}`}>
                                        <span className="log-label">{h.label}</span>
                                        <span className="log-rotation">
                                            Δθ={h.rotation.theta}° Δφ={h.rotation.phi}°
                                        </span>
                                        <span className="log-fidelity">
                                            F = {(h.fidelity * 100).toFixed(0)}%
                                        </span>
                                    </div>
                                ))}
                                <div className="total-fidelity">
                                    <span>Total fidelity score:</span>
                                    <span className="total-value">
                                        {history.reduce((sum, h) => sum + h.fidelity, 0).toFixed(2)}
                                    </span>
                                </div>
                            </div>
                        )}
                    </div>
                </div>

                <div className="manual-controls">
                    <h3>🎮 Try It Yourself</h3>
                    <p>Apply your own rotation to see how fidelity changes:</p>

                    <div className="slider-row">
                        <label>
                            <span>Tilt (up/down):</span>
                            <input
                                type="range"
                                min="-45"
                                max="45"
                                step="1"
                                value={rotation.theta}
                                onChange={(e) => setRotation({ ...rotation, theta: parseInt(e.target.value) })}
                            />
                            <span className="slider-value">{rotation.theta}°</span>
                        </label>
                    </div>

                    <div className="slider-row">
                        <label>
                            <span>Spin (left/right):</span>
                            <input
                                type="range"
                                min="-45"
                                max="45"
                                step="1"
                                value={rotation.phi}
                                onChange={(e) => setRotation({ ...rotation, phi: parseInt(e.target.value) })}
                            />
                            <span className="slider-value">{rotation.phi}°</span>
                        </label>
                    </div>

                    <button className="apply-btn" onClick={applyManualRotation}>
                        🔄 Apply Rotation
                    </button>
                </div>
            </div>

            <div className="step-key-point">
                <h3>🔑 Key Takeaway</h3>
                <p>
                    <strong>Opinions can change, but only gradually.</strong> The protocol
                    allows rotation (genuine change of heart) but measures how smooth it is.
                    Small daily changes = high fidelity. Sudden jumps = low fidelity.
                </p>
                <p style={{ marginTop: '12px' }}>
                    This is the foundation of attack resistance: attackers who need to
                    instantly flip their position get <strong>caught by the smoothness test</strong>.
                </p>
            </div>
        </div>
    );
}
