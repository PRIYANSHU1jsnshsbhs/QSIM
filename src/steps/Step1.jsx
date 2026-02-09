import React, { useState } from 'react';
import BlochSphere from '../components/BlochSphere';
import { createState, stateToBloch } from '../simulation/quantum';

/**
 * Step 1: Your Opinion = An Arrow
 * 
 * This is the foundation. We model your opinion as a direction in space.
 * Like a compass needle that can point anywhere.
 */

export default function Step1({ state, setState }) {
    const [theta, setTheta] = useState(Math.PI / 4);
    const [phi, setPhi] = useState(0);

    const handleThetaChange = (e) => {
        const newTheta = parseFloat(e.target.value);
        setTheta(newTheta);
        setState(createState(newTheta, phi));
    };

    const handlePhiChange = (e) => {
        const newPhi = parseFloat(e.target.value);
        setPhi(newPhi);
        setState(createState(theta, newPhi));
    };

    const bloch = state ? stateToBloch(state) : { x: 0, y: 0, z: 1 };

    // Calculate probabilities
    const pYes = state ? (state[0].re * state[0].re + state[0].im * state[0].im) : 1;
    const pNo = 1 - pYes;

    return (
        <div className="step-content">
            <div className="step-header">
                <span className="step-badge">Step 1</span>
                <h1>Your Opinion = An Arrow</h1>
            </div>

            <div className="step-explanation">
                <div className="concept-card">
                    <h3>🧭 The Big Idea</h3>
                    <p>
                        Imagine your opinion on any issue as a <strong>compass needle</strong> that can point
                        anywhere on a sphere. This is much richer than just "yes" or "no" — it captures
                        <em> how strongly</em> you lean and <em>how certain</em> you are.
                    </p>
                </div>

                <div className="concept-card highlight">
                    <h3>Why an Arrow?</h3>
                    <ul>
                        <li>↑ <strong>Pointing up</strong> = "Strongly YES"</li>
                        <li>↓ <strong>Pointing down</strong> = "Strongly NO"</li>
                        <li>→ <strong>Pointing sideways</strong> = "50/50, could go either way"</li>
                        <li>↗ <strong>Diagonal</strong> = "Leaning YES but not certain"</li>
                    </ul>
                </div>
            </div>

            <div className="step-interactive">
                <div className="visualization">
                    <BlochSphere state={state} size={320} />
                </div>

                <div className="controls">
                    <h3>🎮 Try It Yourself</h3>
                    <p>Drag the sliders to move your opinion arrow:</p>

                    <div className="slider-group">
                        <label>
                            <span>Tilt (θ): How much YES vs NO</span>
                            <input
                                type="range"
                                min="0"
                                max={Math.PI}
                                step="0.01"
                                value={theta}
                                onChange={handleThetaChange}
                            />
                            <span className="slider-value">{(theta * 180 / Math.PI).toFixed(0)}°</span>
                        </label>
                    </div>

                    <div className="slider-group">
                        <label>
                            <span>Spin (φ): Your unique perspective</span>
                            <input
                                type="range"
                                min="0"
                                max={Math.PI * 2}
                                step="0.01"
                                value={phi}
                                onChange={handlePhiChange}
                            />
                            <span className="slider-value">{(phi * 180 / Math.PI).toFixed(0)}°</span>
                        </label>
                    </div>

                    <div className="metrics">
                        <div className="metric">
                            <span className="metric-label">Probability of YES</span>
                            <span className="metric-value yes">{(pYes * 100).toFixed(1)}%</span>
                        </div>
                        <div className="metric">
                            <span className="metric-label">Probability of NO</span>
                            <span className="metric-value no">{(pNo * 100).toFixed(1)}%</span>
                        </div>
                    </div>
                </div>
            </div>

            <div className="step-math">
                <h3>📐 The Math (Optional)</h3>
                <div className="math-box">
                    <p>Your state is a 2D complex vector:</p>
                    <code>|ψ⟩ = α|yes⟩ + β|no⟩</code>
                    <p>where |α|² + |β|² = 1 (probabilities sum to 100%)</p>
                    <p className="current-values">
                        Current: α² = {pYes.toFixed(3)}, β² = {pNo.toFixed(3)}
                    </p>
                </div>
            </div>

            <div className="step-key-point">
                <h3>🔑 Key Takeaway</h3>
                <p>
                    Unlike normal voting where you just pick YES or NO, here your opinion
                    is a <strong>direction</strong> with built-in uncertainty. The arrow
                    always has length 1 (normalized) so probabilities make sense.
                </p>
            </div>
        </div>
    );
}
