import React, { useState } from 'react';
import BlochSphere from '../components/BlochSphere';
import { createProjector } from '../simulation/quantum';

/**
 * Step 2: Proposals Have Their Own YES/NO Axis
 * 
 * Each proposal paints a line through the sphere.
 * Different proposals use different lines.
 */

export default function Step2({ state }) {
    const [axisAngle, setAxisAngle] = useState(0);

    const proposalExamples = [
        { angle: 0, name: "Raise Taxes?", axis: "Vertical" },
        { angle: 90, name: "Fund Art?", axis: "Horizontal" },
        { angle: 45, name: "Climate Policy?", axis: "Diagonal" }
    ];

    return (
        <div className="step-content">
            <div className="step-header">
                <span className="step-badge">Step 2</span>
                <h1>Proposals Paint Their Own Lines</h1>
            </div>

            <div className="step-explanation">
                <div className="concept-card">
                    <h3>🎯 The Big Idea</h3>
                    <p>
                        When a proposal comes up, it defines what "YES" and "NO" mean
                        by drawing a <strong>line through the sphere</strong>.
                    </p>
                    <p>
                        Your arrow will eventually snap to one end of this line
                        (YES or NO) when you vote.
                    </p>
                </div>

                <div className="concept-card highlight">
                    <h3>Different Proposals, Different Lines</h3>
                    <p>
                        <strong>Key insight:</strong> Related issues should have similar lines.
                        Unrelated issues should have perpendicular lines.
                    </p>
                    <ul>
                        <li>"Raise taxes" and "Increase spending" → Similar lines (related issues)</li>
                        <li>"Raise taxes" and "Rename the logo" → Perpendicular lines (unrelated)</li>
                    </ul>
                </div>
            </div>

            <div className="step-interactive">
                <div className="visualization">
                    <BlochSphere
                        state={state}
                        proposalAxis={axisAngle}
                        size={320}
                    />
                    <p className="viz-caption">
                        The <span style={{ color: '#fbbf24' }}>yellow dashed line</span> is the proposal's YES/NO axis.
                        <br />
                        Your <span style={{ color: '#22c55e' }}>green arrow</span> will snap to one end when you vote.
                    </p>
                </div>

                <div className="controls">
                    <h3>🎮 Choose a Proposal Type</h3>

                    <div className="proposal-buttons">
                        {proposalExamples.map(p => (
                            <button
                                key={p.angle}
                                className={`proposal-btn ${axisAngle === p.angle ? 'active' : ''}`}
                                onClick={() => setAxisAngle(p.angle)}
                            >
                                <span className="proposal-name">{p.name}</span>
                                <span className="proposal-axis">{p.axis} Axis ({p.angle}°)</span>
                            </button>
                        ))}
                    </div>

                    <div className="slider-group">
                        <label>
                            <span>Or set custom axis angle:</span>
                            <input
                                type="range"
                                min="0"
                                max="180"
                                step="1"
                                value={axisAngle}
                                onChange={(e) => setAxisAngle(parseInt(e.target.value))}
                            />
                            <span className="slider-value">{axisAngle}°</span>
                        </label>
                    </div>
                </div>
            </div>

            <div className="step-comparison">
                <h3>📊 Visual Comparison</h3>
                <div className="sphere-row">
                    {proposalExamples.map(p => (
                        <div key={p.angle} className="sphere-item">
                            <BlochSphere
                                state={state}
                                proposalAxis={p.angle}
                                size={180}
                                showAxes={false}
                            />
                            <p>{p.name}</p>
                            <small>{p.axis} ({p.angle}°)</small>
                        </div>
                    ))}
                </div>
            </div>

            <div className="step-key-point">
                <h3>🔑 Key Takeaway</h3>
                <p>
                    Every proposal has its own YES/NO line. The angle of this line relative
                    to your current opinion determines <strong>how likely</strong> you are
                    to vote YES or NO. This is different from classical voting where
                    you just pick one.
                </p>
            </div>
        </div>
    );
}
