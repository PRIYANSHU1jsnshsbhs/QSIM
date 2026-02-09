import React, { useState } from 'react';
import BlochSphere from '../components/BlochSphere';
import { createState, createProjector, vote } from '../simulation/quantum';

/**
 * Step 4: Order Sensitivity - A Natural Consequence
 * 
 * This step shows that vote order naturally affects outcomes 
 * because of the geometry - it's not a designed feature,
 * just how the math works.
 */

export default function Step4({ state }) {
    const [hasRun, setHasRun] = useState(false);
    const [results, setResults] = useState(null);

    const runComparison = () => {
        // Start from a diagonal state (45°)
        const initialState = createState(Math.PI / 4, 0);

        const projA = createProjector(0);   // Vertical
        const projB = createProjector(90);  // Horizontal

        // Run multiple trials to show probabilistic nature
        const trials = 100;
        let abYesYes = 0, abYesNo = 0, abNoYes = 0, abNoNo = 0;
        let baYesYes = 0, baYesNo = 0, baNoYes = 0, baNoNo = 0;

        for (let i = 0; i < trials; i++) {
            // Path A→B
            const voteA1 = vote(initialState, projA);
            const voteB1 = vote(voteA1.newState, projB);

            if (voteA1.outcome === 'yes' && voteB1.outcome === 'yes') abYesYes++;
            else if (voteA1.outcome === 'yes' && voteB1.outcome === 'no') abYesNo++;
            else if (voteA1.outcome === 'no' && voteB1.outcome === 'yes') abNoYes++;
            else abNoNo++;

            // Path B→A
            const voteB2 = vote(initialState, projB);
            const voteA2 = vote(voteB2.newState, projA);

            if (voteB2.outcome === 'yes' && voteA2.outcome === 'yes') baYesYes++;
            else if (voteB2.outcome === 'yes' && voteA2.outcome === 'no') baYesNo++;
            else if (voteB2.outcome === 'no' && voteA2.outcome === 'yes') baNoYes++;
            else baNoNo++;
        }

        setResults({
            ab: { yy: abYesYes, yn: abYesNo, ny: abNoYes, nn: abNoNo },
            ba: { yy: baYesYes, yn: baYesNo, ny: baNoYes, nn: baNoNo },
            trials
        });
        setHasRun(true);
    };

    return (
        <div className="step-content">
            <div className="step-header">
                <span className="step-badge">Step 4</span>
                <h1>Order Naturally Affects Outcomes</h1>
            </div>

            <div className="step-explanation">
                <div className="concept-card">
                    <h3>🔄 What This Shows</h3>
                    <p>
                        Because voting <strong>moves your arrow</strong>, the sequence of proposals
                        naturally affects outcomes. This isn't a feature anyone designed —
                        it's just <strong>how the geometry works</strong>.
                    </p>
                </div>

                <div className="concept-card highlight">
                    <h3>Why Does This Happen?</h3>
                    <p>
                        When you vote on Proposal A, your arrow snaps to A's axis. Now you're
                        facing Proposal B from a <em>different starting position</em> than if
                        you'd voted on B first.
                    </p>
                    <div className="path-diagram">
                        <div className="path">
                            <span className="path-label">Path 1:</span>
                            <span>Start → Vote A → Snap! → Vote B → Snap!</span>
                        </div>
                        <div className="path">
                            <span className="path-label">Path 2:</span>
                            <span>Start → Vote B → Snap! → Vote A → Snap!</span>
                        </div>
                        <p className="path-conclusion">Same start, different paths → Different outcomes</p>
                    </div>
                </div>

                <div className="concept-card">
                    <h3>⚠️ Important Clarification</h3>
                    <p>
                        This is <strong>NOT a deliberate governance design feature</strong>.
                        No one is controlling the order to manipulate you. It's simply a
                        natural mathematical consequence of modeling opinions as arrows.
                    </p>
                    <p>
                        Think of it like physics: if you walk north then east, you end up
                        somewhere different than walking east then north. That's just geometry!
                    </p>
                </div>
            </div>

            <div className="step-interactive">
                <div className="order-demo">
                    <h3>📊 See It In Action</h3>
                    <p>
                        Starting from the same diagonal arrow, we vote on two proposals
                        (A: vertical axis, B: horizontal axis) in different orders.
                        Watch how the probability distributions differ naturally.
                    </p>

                    <button
                        className="run-btn"
                        onClick={runComparison}
                    >
                        🎲 Run 100 Trials
                    </button>

                    {results && (
                        <div className="comparison-results">
                            <div className="result-column">
                                <h4>Order: A → B</h4>
                                <p className="order-desc">Vote on A first, then B</p>
                                <table className="result-table">
                                    <thead>
                                        <tr><th></th><th>B: YES</th><th>B: NO</th></tr>
                                    </thead>
                                    <tbody>
                                        <tr>
                                            <td>A: YES</td>
                                            <td>{results.ab.yy}%</td>
                                            <td>{results.ab.yn}%</td>
                                        </tr>
                                        <tr>
                                            <td>A: NO</td>
                                            <td>{results.ab.ny}%</td>
                                            <td>{results.ab.nn}%</td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>

                            <div className="vs">VS</div>

                            <div className="result-column">
                                <h4>Order: B → A</h4>
                                <p className="order-desc">Vote on B first, then A</p>
                                <table className="result-table">
                                    <thead>
                                        <tr><th></th><th>A: YES</th><th>A: NO</th></tr>
                                    </thead>
                                    <tbody>
                                        <tr>
                                            <td>B: YES</td>
                                            <td>{results.ba.yy}%</td>
                                            <td>{results.ba.yn}%</td>
                                        </tr>
                                        <tr>
                                            <td>B: NO</td>
                                            <td>{results.ba.ny}%</td>
                                            <td>{results.ba.nn}%</td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    )}
                </div>
            </div>

            <div className="step-key-point">
                <h3>🔑 Key Takeaway</h3>
                <p>
                    Order sensitivity is a <strong>natural consequence</strong> of modeling
                    opinions as arrows on a sphere. It's not something anyone controls or
                    exploits — it's just built into the geometry of the model.
                </p>
                <p style={{ marginTop: '12px' }}>
                    <strong>What protects the system?</strong> Even though order affects
                    outcomes, attackers can't exploit this because:
                </p>
                <ul>
                    <li>Sudden opinion jumps are penalized by fidelity scores</li>
                    <li>Smooth evolution takes time — no shortcuts</li>
                    <li>Statistical anomalies flag coordinated manipulation</li>
                </ul>
            </div>
        </div>
    );
}
