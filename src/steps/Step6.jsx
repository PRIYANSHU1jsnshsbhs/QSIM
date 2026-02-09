import React, { useState, useEffect } from 'react';
import BlochSphere from '../components/BlochSphere';
import { createState, applyRotation, fidelity } from '../simulation/quantum';

/**
 * Step 6: Fidelity = Smoothness Score
 * 
 * Fidelity measures how much your arrow moved.
 * Small moves → high fidelity (good!)
 * Big jumps → low fidelity (suspicious!)
 */

export default function Step6({ state }) {
    const [demoState1, setDemoState1] = useState(createState(Math.PI / 4, 0));
    const [demoState2, setDemoState2] = useState(createState(Math.PI / 4, 0));
    const [rotationAngle, setRotationAngle] = useState(10);

    useEffect(() => {
        const newState = applyRotation(demoState1, (rotationAngle * Math.PI) / 180, 0);
        setDemoState2(newState);
    }, [rotationAngle, demoState1]);

    const f = fidelity(demoState1, demoState2);

    const fidelityExamples = [
        { angle: 5, label: "Tiny shift (5°)", desc: "Reading one article" },
        { angle: 20, label: "Small shift (20°)", desc: "Week of reflection" },
        { angle: 45, label: "Medium shift (45°)", desc: "Major realization" },
        { angle: 90, label: "Big shift (90°)", desc: "Complete rethink" },
        { angle: 180, label: "Total flip (180°)", desc: "Flash-loan attack!" }
    ];

    const getFidelityColor = (f) => {
        if (f > 0.9) return '#22c55e';
        if (f > 0.7) return '#84cc16';
        if (f > 0.5) return '#eab308';
        if (f > 0.3) return '#f97316';
        return '#ef4444';
    };

    const getFidelityLabel = (f) => {
        if (f > 0.9) return 'Excellent ✓';
        if (f > 0.7) return 'Good';
        if (f > 0.5) return 'Moderate';
        if (f > 0.3) return 'Suspicious';
        return 'Attack Detected! ✗';
    };

    return (
        <div className="step-content">
            <div className="step-header">
                <span className="step-badge">Step 6</span>
                <h1>Fidelity: Your Smoothness Score</h1>
            </div>

            <div className="step-explanation">
                <div className="concept-card">
                    <h3>📏 The Big Idea</h3>
                    <p>
                        <strong>Fidelity</strong> measures how much your opinion arrow
                        moved between two time points. It's the "overlap" between your
                        old and new positions.
                    </p>
                    <ul>
                        <li><strong>F ≈ 1.0:</strong> Almost no movement → Thoughtful, consistent</li>
                        <li><strong>F ≈ 0.5:</strong> Moderate change → Evolving views</li>
                        <li><strong>F ≈ 0.0:</strong> Complete flip → Suspicious!</li>
                    </ul>
                </div>

                <div className="concept-card formula">
                    <h3>The Formula</h3>
                    <code className="big-formula">F = cos²(angle / 2)</code>
                    <p>The smaller the angle between old and new arrow, the higher the fidelity.</p>
                </div>
            </div>

            <div className="step-interactive">
                <div className="fidelity-demo">
                    <div className="sphere-comparison">
                        <div className="sphere-item">
                            <BlochSphere state={demoState1} size={200} label="Before" />
                        </div>
                        <div className="arrow-between">→</div>
                        <div className="sphere-item">
                            <BlochSphere state={demoState2} size={200} label="After" />
                        </div>
                    </div>

                    <div className="fidelity-meter">
                        <h4>Fidelity Score</h4>
                        <div className="meter-container">
                            <div
                                className="meter-fill"
                                style={{
                                    width: `${f * 100}%`,
                                    backgroundColor: getFidelityColor(f)
                                }}
                            />
                        </div>
                        <div className="meter-value" style={{ color: getFidelityColor(f) }}>
                            F = {(f * 100).toFixed(1)}% — {getFidelityLabel(f)}
                        </div>
                    </div>

                    <div className="controls">
                        <label>
                            <span>Rotation angle: {rotationAngle}°</span>
                            <input
                                type="range"
                                min="0"
                                max="180"
                                step="5"
                                value={rotationAngle}
                                onChange={(e) => setRotationAngle(parseInt(e.target.value))}
                            />
                        </label>
                    </div>
                </div>

                <div className="fidelity-table">
                    <h4>Quick Reference</h4>
                    <table>
                        <thead>
                            <tr>
                                <th>Rotation</th>
                                <th>Fidelity</th>
                                <th>Meaning</th>
                            </tr>
                        </thead>
                        <tbody>
                            {fidelityExamples.map(ex => {
                                const exF = Math.cos((ex.angle * Math.PI / 180) / 2) ** 2;
                                return (
                                    <tr
                                        key={ex.angle}
                                        className={rotationAngle === ex.angle ? 'highlight' : ''}
                                        onClick={() => setRotationAngle(ex.angle)}
                                        style={{ cursor: 'pointer' }}
                                    >
                                        <td>{ex.label}</td>
                                        <td style={{ color: getFidelityColor(exF) }}>
                                            {(exF * 100).toFixed(1)}%
                                        </td>
                                        <td>{ex.desc}</td>
                                    </tr>
                                );
                            })}
                        </tbody>
                    </table>
                </div>
            </div>

            <div className="step-key-point">
                <h3>🔑 Key Takeaway</h3>
                <p>
                    Fidelity is the protocol's <strong>trust thermometer</strong>. High fidelity
                    means you're engaging thoughtfully. Low fidelity triggers suspicion.
                    An attacker who needs to flip instantly gets caught with F ≈ 0.
                </p>
            </div>
        </div>
    );
}
