import React, { useState, useEffect } from 'react';
import BlochSphere from '../components/BlochSphere';
import { createState, applyRotation, fidelity } from '../simulation/quantum';

/**
 * Step 7: Voting Weight = Sum of Fidelity Scores
 * 
 * Key insight: Weight is CUMULATIVE. Each low-fidelity transition
 * permanently damages your total. You can't "recover" from a bad jump.
 */

// Deterministic rotation noise to ensure Honest & Attacker match perfectly before attack
const getNoise = (i) => {
    // Simple pseudo-random function based on index
    const t = i * 123.456;
    const mt = t - Math.floor(t);

    // Theta: 5 to 15 degrees
    const theta = (5 + mt * 10) * Math.PI / 180;

    // Phi: -10 to +10 degrees
    const p = (i * 789.123);
    const mp = p - Math.floor(p);
    const phi = (-10 + mp * 20) * Math.PI / 180;

    return { theta, phi };
};

// Simulate an honest voter with small daily rotations
function simulateHonest(epochs) {
    const history = [];
    let currentState = createState(Math.PI / 4, 0);
    let totalWeight = 0;

    for (let i = 0; i < epochs; i++) {
        const prevState = [...currentState];
        const noise = getNoise(i);

        currentState = applyRotation(currentState, noise.theta, noise.phi);

        const f = fidelity(prevState, currentState);
        totalWeight += f;

        history.push({
            epoch: i,
            state: currentState,
            fidelity: f,
            weight: totalWeight,
            isAttack: false
        });
    }

    return { history, totalWeight };
}

// Simulate an attacker who jumps on a specific epoch
function simulateAttacker(epochs, attackEpoch) {
    const history = [];
    let currentState = createState(Math.PI / 4, 0);
    let totalWeight = 0;

    for (let i = 0; i < epochs; i++) {
        const prevState = [...currentState];

        if (i === attackEpoch) {
            // ATTACK: Flip 180 degrees instantly!
            // To ensure it's exactly opposite to initial state (PI/4, 0) -> (3PI/4, PI)
            // But we should really flip relative to CURRENT state to get 0 fidelity?
            // For simplicity in this demo, let's just make a huge jump to a fixed state
            currentState = createState(3 * Math.PI / 4, Math.PI);
        } else {
            // Normal small rotation (SAME noise as honest voter)
            const noise = getNoise(i);
            currentState = applyRotation(currentState, noise.theta, noise.phi);
        }

        const f = fidelity(prevState, currentState);
        totalWeight += f;

        history.push({
            epoch: i,
            state: currentState,
            fidelity: f,
            weight: totalWeight,
            isAttack: i === attackEpoch
        });
    }

    return { history, totalWeight };
}

export default function Step7({ state }) {
    const [mode, setMode] = useState('honest');
    const [currentEpoch, setCurrentEpoch] = useState(0);
    const [isPlaying, setIsPlaying] = useState(false);
    const [honestSim, setHonestSim] = useState(null);
    const [attackerSim, setAttackerSim] = useState(null);

    const epochs = 10;
    const attackEpoch = 5;

    // Run both simulations on mount
    useEffect(() => {
        setHonestSim(simulateHonest(epochs));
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
        }, 900);

        return () => clearInterval(timer);
    }, [isPlaying, honestSim]);

    const currentSim = mode === 'honest' ? honestSim : attackerSim;
    const currentState = currentSim?.history[currentEpoch]?.state || createState(Math.PI / 4, 0);

    const honestWeight = honestSim?.history[currentEpoch]?.weight || 0;
    const attackerWeight = attackerSim?.history[currentEpoch]?.weight || 0;

    return (
        <div className="step-content">
            <div className="step-header">
                <span className="step-badge">Step 7</span>
                <h1>Voting Weight: Your Behavioral Track Record</h1>
            </div>

            <div className="step-explanation">
                <div className="concept-card">
                    <h3>💡 The Core Concept</h3>
                    <p>
                        Your voting power isn't about how many tokens you hold. It's the
                        <strong> sum of all your fidelity scores over time</strong>:
                    </p>
                    <code className="big-formula">Weight = F₁ + F₂ + F₃ + ... + Fₙ</code>
                </div>

                <div className="concept-card highlight">
                    <h3>⚠️ Critical Point: Divergence</h3>
                    <p>
                        The honest voter and the attacker behave <strong>exactly the same</strong> until
                        the attack day. As soon as the attacker jumps, their accumulated weight
                        drops behind and <strong>can never catch up</strong>.
                    </p>
                </div>
            </div>

            <div className="step-interactive">
                <h3>🎮 Watch Weight Accumulate</h3>

                <div className="mode-toggle">
                    <button
                        className={`toggle-btn ${mode === 'honest' ? 'active' : ''}`}
                        onClick={() => setMode('honest')}
                    >
                        👤 Honest Voter
                    </button>
                    <button
                        className={`toggle-btn ${mode === 'attacker' ? 'active' : ''}`}
                        onClick={() => setMode('attacker')}
                    >
                        🦹 Attacker (jumps day {attackEpoch + 1})
                    </button>
                </div>

                <div className="weight-visualization">
                    <div className="sphere-section">
                        <BlochSphere state={currentState} size={260} />
                        <div className="epoch-indicator">
                            Day {currentEpoch + 1} of {epochs}
                            {mode === 'attacker' && currentEpoch === attackEpoch && (
                                <span className="attack-badge"> ⚠️ ATTACK!</span>
                            )}
                        </div>
                    </div>

                    <div className="weight-stats">
                        <div className="stat-block">
                            <span className="stat-label">Today's Fidelity</span>
                            <span className={`stat-big ${currentSim?.history[currentEpoch]?.isAttack ? 'bad' : 'good'}`}>
                                {currentSim ? (currentSim.history[currentEpoch]?.fidelity * 100).toFixed(0) : 0}%
                            </span>
                            <span className="stat-note">
                                {currentSim?.history[currentEpoch]?.isAttack
                                    ? '💥 Instant jump reported!'
                                    : '✓ Smooth behavior'}
                            </span>
                        </div>

                        <div className="stat-block primary">
                            <span className="stat-label">Accumulated Weight</span>
                            <span className={`stat-big ${mode === 'honest' ? 'good' : 'warning'}`}>
                                {mode === 'honest' ? honestWeight.toFixed(2) : attackerWeight.toFixed(2)}
                            </span>
                            <span className="stat-note">
                                Sum of F₁...F{currentEpoch + 1}
                            </span>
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
                        {isPlaying ? '⏸️ Pause' : '▶️ Play All Days'}
                    </button>
                    <button
                        className="control-btn"
                        onClick={() => setCurrentEpoch(Math.min(epochs - 1, currentEpoch + 1))}
                        disabled={currentEpoch === epochs - 1}
                    >
                        Next ⏭️
                    </button>
                </div>

                <div className="weight-timeline">
                    <h4>Weight Accumulation Over Time</h4>
                    <div className="timeline-bars">
                        {currentSim?.history.map((h, i) => (
                            <div
                                key={i}
                                className={`timeline-bar-wrapper ${i === currentEpoch ? 'current' : ''} ${i > currentEpoch ? 'future' : ''}`}
                                onClick={() => setCurrentEpoch(i)}
                            >
                                <div
                                    className="fidelity-bar"
                                    style={{
                                        height: `${h.fidelity * 60}px`,
                                        backgroundColor: h.isAttack ? '#ef4444' : '#22c55e'
                                    }}
                                />
                                <div
                                    className="weight-bar"
                                    style={{ height: `${(h.weight / epochs) * 60}px` }}
                                />
                                <span className="day-label">{i + 1}</span>
                            </div>
                        ))}
                    </div>
                    <div className="timeline-legend">
                        <span><span className="legend-box green"></span> Fidelity (Daily)</span>
                        <span><span className="legend-box purple"></span> Cumulative Weight</span>
                    </div>
                </div>

                {/* Voting Power Comparison */}
                {honestSim && attackerSim && (
                    <div className="voting-power-comparison">
                        <h4>📊 Voting Power Comparison (Day {currentEpoch + 1})</h4>
                        <div className="power-bars">
                            <div className="power-row">
                                <span className="power-label">👤 Honest Voter</span>
                                <div className="power-bar-container">
                                    <div
                                        className="power-bar honest"
                                        style={{ width: `${(honestWeight / epochs) * 100}%` }}
                                    >
                                        <span className="power-value">{honestWeight.toFixed(2)}</span>
                                    </div>
                                </div>
                            </div>
                            <div className="power-row">
                                <span className="power-label">🦹 Attacker</span>
                                <div className="power-bar-container">
                                    <div
                                        className="power-bar attacker"
                                        style={{ width: `${(attackerWeight / epochs) * 100}%` }}
                                    >
                                        <span className="power-value">{attackerWeight.toFixed(2)}</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <p className="power-conclusion">
                            {Math.abs(honestWeight - attackerWeight) < 0.01
                                ? 'Both voters are identical so far.'
                                : `Attack detected! The attacker is permanently ${Math.abs(honestWeight - attackerWeight).toFixed(2)} points behind.`
                            }
                        </p>
                    </div>
                )}
            </div>

            <div className="step-key-point">
                <h3>🔑 Key Takeaway</h3>
                <p>
                    <strong>Divergence is permanent.</strong> Before the attack, both voters are
                    identical. After the attack, the attacker continues "normally" but the
                    <strong> gap in weight never heals</strong>.
                </p>
            </div>
        </div>
    );
}
