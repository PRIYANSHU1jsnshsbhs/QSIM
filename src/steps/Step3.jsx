import React, { useState } from 'react';
import BlochSphere from '../components/BlochSphere';
import { createProjector, vote, fidelity } from '../simulation/quantum';

/**
 * Step 3: Voting = An Irreversible Snap
 * 
 * When you vote, your arrow snaps to YES or NO.
 * The probability depends on your current alignment.
 * This is a one-way door — no take-backs!
 */

export default function Step3({ state, setState }) {
    const [preVoteState, setPreVoteState] = useState(null);
    const [voteResult, setVoteResult] = useState(null);
    const [axisType, setAxisType] = useState(0);

    const projector = createProjector(axisType);

    // Calculate probabilities before voting
    const pYes = state ? fidelity(state, projector.yesState) : 0.5;
    const pNo = 1 - pYes;

    const handleVote = () => {
        if (!state) return;

        setPreVoteState([...state]);
        const result = vote(state, projector);
        setVoteResult(result);
        setState(result.newState);
    };

    const handleReset = () => {
        if (preVoteState) {
            setState(preVoteState);
            setVoteResult(null);
            setPreVoteState(null);
        }
    };

    return (
        <div className="step-content">
            <div className="step-header">
                <span className="step-badge">Step 3</span>
                <h1>Voting = Snap!</h1>
            </div>

            <div className="step-explanation">
                <div className="concept-card">
                    <h3>🎰 The Big Idea</h3>
                    <p>
                        When you vote, your opinion arrow <strong>snaps</strong> to either
                        YES or NO on the proposal's axis. This is probabilistic — the closer
                        your arrow already points to YES, the more likely it snaps there.
                    </p>
                </div>

                <div className="concept-card warning">
                    <h3>⚠️ No Take-Backs!</h3>
                    <p>
                        After voting, your arrow <strong>stays locked</strong> at its new position.
                        This is intentional — it encodes <em>commitment</em>. You can't vote YES
                        on solar panels then immediately flip to NO.
                    </p>
                </div>
            </div>

            <div className="step-interactive">
                <div className="visualization-pair">
                    <div className="viz-item">
                        <h4>Before Vote</h4>
                        <BlochSphere
                            state={preVoteState || state}
                            proposalAxis={axisType}
                            size={240}
                        />
                        <div className="probability-bars">
                            <div className="prob-bar">
                                <span>YES: {(pYes * 100).toFixed(1)}%</span>
                                <div className="bar-container">
                                    <div className="bar yes" style={{ width: `${pYes * 100}%` }}></div>
                                </div>
                            </div>
                            <div className="prob-bar">
                                <span>NO: {(pNo * 100).toFixed(1)}%</span>
                                <div className="bar-container">
                                    <div className="bar no" style={{ width: `${pNo * 100}%` }}></div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="viz-arrow">→</div>

                    <div className="viz-item">
                        <h4>After Vote</h4>
                        <BlochSphere
                            state={voteResult ? voteResult.newState : state}
                            proposalAxis={axisType}
                            size={240}
                        />
                        {voteResult && (
                            <div className={`vote-result ${voteResult.outcome}`}>
                                <span className="result-label">Voted:</span>
                                <span className="result-value">{voteResult.outcome.toUpperCase()}</span>
                                <span className="result-prob">
                                    (was {(voteResult.probability * 100).toFixed(1)}% likely)
                                </span>
                            </div>
                        )}
                    </div>
                </div>

                <div className="controls">
                    <div className="axis-selector">
                        <label>Proposal Axis:</label>
                        <select value={axisType} onChange={(e) => setAxisType(parseInt(e.target.value))}>
                            <option value={0}>Vertical (0°)</option>
                            <option value={45}>Diagonal (45°)</option>
                            <option value={90}>Horizontal (90°)</option>
                        </select>
                    </div>

                    <div className="action-buttons">
                        <button
                            className="vote-btn"
                            onClick={handleVote}
                            disabled={voteResult !== null}
                        >
                            🗳️ Cast Vote
                        </button>

                        {voteResult && (
                            <button className="reset-btn" onClick={handleReset}>
                                ↩️ Reset to See Again
                            </button>
                        )}
                    </div>
                </div>
            </div>

            <div className="step-math">
                <h3>📐 The Math: Born Rule</h3>
                <div className="math-box">
                    <p>Probability of voting YES:</p>
                    <code>P(yes) = |⟨ψ|yes⟩|² = cos²(angle/2)</code>
                    <p>
                        The closer your arrow to the YES direction,
                        the higher the probability of snapping there.
                    </p>
                </div>
            </div>

            <div className="step-key-point">
                <h3>🔑 Key Takeaway</h3>
                <p>
                    Voting isn't just recording a preference — it's a <strong>state change</strong>
                    that locks your arrow into a new position. This irreversibility is how
                    the protocol encodes genuine commitment.
                </p>
            </div>
        </div>
    );
}
