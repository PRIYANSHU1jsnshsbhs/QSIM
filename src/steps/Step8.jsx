import React, { useState, useEffect } from 'react';
import BlochSphere from '../components/BlochSphere';
import { simulateHonestVoter, simulateAttacker, createState } from '../simulation/quantum';

/**
 * Step 8: Flash-Loan Attack Demo
 * 
 * The "aha!" moment: shows WHY this protocol defeats instant attacks.
 * Now with side-by-side Bloch spheres!
 */

export default function Step8({ state }) {
    const [currentEpoch, setCurrentEpoch] = useState(0);
    const [isPlaying, setIsPlaying] = useState(false);
    const [honestSim, setHonestSim] = useState(null);
    const [attackerSim, setAttackerSim] = useState(null);

    const epochs = 10;
    const attackEpoch = 5;

    // Run simulations on mount
    useEffect(() => {
        setHonestSim(simulateHonestVoter(epochs));
        setAttackerSim(simulateAttacker(epochs, attackEpoch));
    }, []);

    // Animation playback
    useEffect(() => {
        if (!isPlaying || !honestSim) return;

        const timer = setInterval(() => {
            setCurrentEpoch(prev => {
                if (prev >= epochs - 1) {
                    setIsPlaying(false);
                    return prev;
                }
                return prev + 1;
            });
        }, 800);

        return () => clearInterval(timer);
    }, [isPlaying, honestSim]);

    const honestState = honestSim?.history[currentEpoch]?.state || createState(Math.PI / 4, 0);
    const attackerState = attackerSim?.history[currentEpoch]?.state || createState(Math.PI / 4, 0);

    const honestWeight = honestSim?.history
        .slice(0, currentEpoch + 1)
        .reduce((sum, h) => sum + h.fidelity, 0) || 0;
    const attackerWeight = attackerSim?.history
        .slice(0, currentEpoch + 1)
        .reduce((sum, h) => sum + h.fidelity, 0) || 0;

    const isAttackDay = currentEpoch === attackEpoch;

    return (
        <div className="step-content">
            <div className="step-header">
                <span className="step-badge">Step 8</span>
                <h1>⚔️ Why Flash-Loan Attacks Fail</h1>
            </div>

            <div className="step-explanation">
                <div className="concept-card danger">
                    <h3>🦹 The Attack (What Hackers Try)</h3>
                    <p>In traditional DAO governance:</p>
                    <ol>
                        <li><strong>Borrow</strong> millions of tokens (flash loan)</li>
                        <li><strong>Vote</strong> on a malicious proposal</li>
                        <li><strong>Return</strong> the tokens instantly</li>
                    </ol>
                    <p style={{ marginTop: '12px' }}>
                        <strong>Cost:</strong> Almost nothing. <strong>Damage:</strong> Potentially millions.
                    </p>
                </div>

                <div className="concept-card success">
                    <h3>🛡️ Why It Fails Here</h3>
                    <p>
                        To vote YES, your arrow must point toward YES. An attacker starting at NO
                        must <strong>flip 180°</strong> — which gives them <strong>zero fidelity</strong> and
                        therefore <strong>zero voting weight</strong>.
                    </p>
                </div>
            </div>

            <div className="step-interactive">
                <h3>🎮 Watch Both: Honest Voter vs Attacker</h3>
                <p>Side-by-side comparison. The attacker jumps on day {attackEpoch + 1}:</p>

                <div className="dual-sphere-container">
                    <div className="sphere-panel honest-panel">
                        <h4>👤 Honest Voter</h4>
                        <BlochSphere state={honestState} size={220} />
                        <div className="panel-stats">
                            <div className="panel-stat">
                                <span className="stat-label">Fidelity</span>
                                <span className="stat-value good">
                                    {honestSim ? (honestSim.history[currentEpoch]?.fidelity * 100).toFixed(0) : 0}%
                                </span>
                            </div>
                            <div className="panel-stat">
                                <span className="stat-label">Total Weight</span>
                                <span className="stat-value good">{honestWeight.toFixed(2)}</span>
                            </div>
                        </div>
                    </div>

                    <div className="vs-divider">
                        <span>VS</span>
                        <div className="epoch-display">Day {currentEpoch + 1}</div>
                        {isAttackDay && <div className="attack-alert">⚠️ ATTACK!</div>}
                    </div>

                    <div className={`sphere-panel attacker-panel ${isAttackDay ? 'attacking' : ''}`}>
                        <h4>🦹 Attacker</h4>
                        <BlochSphere state={attackerState} size={220} />
                        <div className="panel-stats">
                            <div className="panel-stat">
                                <span className="stat-label">Fidelity</span>
                                <span className={`stat-value ${attackerSim?.history[currentEpoch]?.isAttack ? 'bad' : 'good'}`}>
                                    {attackerSim ? (attackerSim.history[currentEpoch]?.fidelity * 100).toFixed(0) : 0}%
                                </span>
                            </div>
                            <div className="panel-stat">
                                <span className="stat-label">Total Weight</span>
                                <span className="stat-value bad">{attackerWeight.toFixed(2)}</span>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="playback-controls">
                    <button
                        className="control-btn"
                        onClick={() => setCurrentEpoch(Math.max(0, currentEpoch - 1))}
                        disabled={currentEpoch === 0}
                    >
                        ⏮️ Prev
                    </button>
                    <button
                        className="control-btn play"
                        onClick={() => {
                            if (currentEpoch >= epochs - 1) setCurrentEpoch(0);
                            setIsPlaying(!isPlaying);
                        }}
                    >
                        {isPlaying ? '⏸️ Pause' : '▶️ Play'}
                    </button>
                    <button
                        className="control-btn"
                        onClick={() => setCurrentEpoch(Math.min(epochs - 1, currentEpoch + 1))}
                        disabled={currentEpoch === epochs - 1}
                    >
                        Next ⏭️
                    </button>
                </div>

                <div className="dual-fidelity-bars">
                    <div className="fidelity-row">
                        <span className="row-label">Honest:</span>
                        <div className="mini-bars">
                            {honestSim?.history.map((h, i) => (
                                <div
                                    key={i}
                                    className={`mini-bar ${i === currentEpoch ? 'current' : ''}`}
                                    style={{
                                        height: `${h.fidelity * 40}px`,
                                        backgroundColor: '#22c55e'
                                    }}
                                    onClick={() => setCurrentEpoch(i)}
                                    title={`Day ${i + 1}: ${(h.fidelity * 100).toFixed(0)}%`}
                                />
                            ))}
                        </div>
                    </div>
                    <div className="fidelity-row">
                        <span className="row-label">Attacker:</span>
                        <div className="mini-bars">
                            {attackerSim?.history.map((h, i) => (
                                <div
                                    key={i}
                                    className={`mini-bar ${i === currentEpoch ? 'current' : ''}`}
                                    style={{
                                        height: `${h.fidelity * 40}px`,
                                        backgroundColor: h.isAttack ? '#ef4444' : '#22c55e'
                                    }}
                                    onClick={() => setCurrentEpoch(i)}
                                    title={`Day ${i + 1}: ${(h.fidelity * 100).toFixed(0)}%${h.isAttack ? ' (ATTACK)' : ''}`}
                                />
                            ))}
                        </div>
                    </div>
                </div>

                {honestSim && attackerSim && currentEpoch === epochs - 1 && (
                    <div className="final-verdict">
                        <h4>📊 Final Result</h4>
                        <div className="verdict-numbers">
                            <div className="verdict-item">
                                <span className="label">Honest Voter</span>
                                <span className="value good">{honestSim.totalWeight.toFixed(2)}</span>
                            </div>
                            <div className="verdict-item">
                                <span className="label">Attacker</span>
                                <span className="value bad">{attackerSim.totalWeight.toFixed(2)}</span>
                            </div>
                        </div>
                        <p className="verdict-conclusion">
                            The attacker has only <strong>{((attackerSim.totalWeight / honestSim.totalWeight) * 100).toFixed(0)}%</strong> of
                            the honest voter's influence. Even with millions of borrowed tokens, their vote is nearly worthless!
                        </p>
                    </div>
                )}
            </div>

            <div className="step-key-point">
                <h3>🔑 Key Takeaway</h3>
                <p>
                    <strong>Watch the arrows!</strong> The honest voter's arrow drifts gently.
                    The attacker's arrow jumps wildly on day {attackEpoch + 1} — making their
                    fidelity crash to nearly zero.
                </p>
                <p style={{ marginTop: '12px' }}>
                    <strong>No lockups. No identity checks. Just geometry defeating greed.</strong>
                </p>
            </div>
        </div>
    );
}
