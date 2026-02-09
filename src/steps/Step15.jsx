import React, { useState } from 'react';

/**
 * Step 15: QQ Equality (Bot Detection)
 * 
 * Detecting coordinated manipulation through statistical patterns.
 */

export default function Step15() {
    const [showBotPattern, setShowBotPattern] = useState(false);

    return (
        <div className="step-content">
            <div className="step-header">
                <span className="step-badge">Step 15</span>
                <h1>🤖 Bot Detection</h1>
            </div>

            <div className="step-explanation">
                <div className="concept-card">
                    <h3>🔍 The Problem</h3>
                    <p>
                        Even with temporal coherence, a sophisticated attacker might
                        coordinate <strong>many bots</strong> that all move smoothly
                        but vote identically.
                    </p>
                    <p>
                        How do we catch this?
                    </p>
                </div>

                <div className="concept-card highlight">
                    <h3>The Insight: Humans Are Messy</h3>
                    <p>
                        Real humans show <strong>contextuality</strong> — their decisions
                        depend on framing and order. When asked about related issues,
                        they show variation.
                    </p>
                    <p>
                        <strong>Bots follow rigid scripts</strong> — "always YES on fiscal,
                        always NO on social" — creating unnaturally clean patterns.
                    </p>
                </div>
            </div>

            <div className="qq-demo">
                <h4>📊 QQ Equality Test</h4>
                <p>
                    Quantum cognition predicts that for two related proposals A and B:
                </p>
                <code className="qq-formula">
                    P(A_yes, B_no) + P(A_no, B_yes) = P(B_yes, A_no) + P(B_no, A_yes)
                </code>
                <p>
                    This "disagreement symmetry" should hold for humans.
                    <br />
                    <strong>Bots violate it</strong> because they don't show contextual variation.
                </p>

                <button
                    className="pattern-btn"
                    onClick={() => setShowBotPattern(!showBotPattern)}
                >
                    {showBotPattern ? 'Hide' : 'Show'} Bot vs Human Pattern
                </button>

                {showBotPattern && (
                    <div className="pattern-comparison">
                        <div className="pattern human-pattern">
                            <h5>👤 Human Voting Pattern</h5>
                            <div className="pattern-grid">
                                <div className="cell" style={{ opacity: 0.4 }}>A:Y, B:Y</div>
                                <div className="cell" style={{ opacity: 0.3 }}>A:Y, B:N</div>
                                <div className="cell" style={{ opacity: 0.2 }}>A:N, B:Y</div>
                                <div className="cell" style={{ opacity: 0.1 }}>A:N, B:N</div>
                            </div>
                            <p className="pattern-desc">Spread across quadrants — natural variation ✓</p>
                        </div>

                        <div className="pattern bot-pattern">
                            <h5>🤖 Bot Voting Pattern</h5>
                            <div className="pattern-grid">
                                <div className="cell" style={{ opacity: 1 }}>A:Y, B:N</div>
                                <div className="cell" style={{ opacity: 0.02 }}>A:Y, B:Y</div>
                                <div className="cell" style={{ opacity: 0.02 }}>A:N, B:Y</div>
                                <div className="cell" style={{ opacity: 0.02 }}>A:N, B:N</div>
                            </div>
                            <p className="pattern-desc">All in one quadrant — suspicious! ✗</p>
                        </div>
                    </div>
                )}
            </div>

            <div className="step-response">
                <h4>🚨 When Detected</h4>
                <div className="response-list">
                    <div className="response-item">
                        <span className="response-icon">⏸️</span>
                        <p>Delay proposal execution</p>
                    </div>
                    <div className="response-item">
                        <span className="response-icon">📊</span>
                        <p>Require supermajority</p>
                    </div>
                    <div className="response-item">
                        <span className="response-icon">🔔</span>
                        <p>Alert governance council</p>
                    </div>
                </div>
                <p className="response-note">
                    Note: This doesn't punish individuals — it flags the <strong>outcome</strong>
                    as potentially manipulated.
                </p>
            </div>

            <div className="step-key-point">
                <h3>🔑 Key Takeaway</h3>
                <p>
                    QQ equality monitoring is the protocol's <strong>immune system</strong>.
                    It catches statistical fingerprints of coordination that individual
                    checks miss — completing the defense-in-depth against manipulation.
                </p>
            </div>
        </div>
    );
}
