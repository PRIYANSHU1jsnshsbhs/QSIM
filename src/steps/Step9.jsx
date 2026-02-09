import React from 'react';

/**
 * Step 9: The Three Rules (Constraints)
 * 
 * Every state transition must satisfy three fundamental rules.
 * These are what the zk-proofs enforce.
 */

export default function Step9() {
    return (
        <div className="step-content">
            <div className="step-header">
                <span className="step-badge">Step 9</span>
                <h1>The Three Rules</h1>
            </div>

            <div className="step-explanation">
                <div className="concept-card">
                    <h3>📜 The Big Idea</h3>
                    <p>
                        For the protocol to work, every state transition must satisfy
                        <strong>three fundamental rules</strong>. The zero-knowledge proofs
                        verify these rules are followed without revealing private data.
                    </p>
                </div>
            </div>

            <div className="rule-cards">
                <div className="rule-card">
                    <div className="rule-number">1</div>
                    <h3>Normalization</h3>
                    <p className="rule-desc">Your arrow must always have length = 1</p>
                    <code className="rule-formula">⟨ψ|ψ⟩ = 1</code>
                    <p className="rule-why">
                        <strong>Why:</strong> Ensures probabilities sum to 100%.
                        You can't claim 150% certainty!
                    </p>
                </div>

                <div className="rule-card">
                    <div className="rule-number">2</div>
                    <h3>Unitary Evolution</h3>
                    <p className="rule-desc">Rotations must preserve arrow length</p>
                    <code className="rule-formula">U†U = I</code>
                    <p className="rule-why">
                        <strong>Why:</strong> Prevents "stretching" or "shrinking" your arrow.
                        Only genuine rotations allowed.
                    </p>
                </div>

                <div className="rule-card">
                    <div className="rule-number">3</div>
                    <h3>Valid Projection</h3>
                    <p className="rule-desc">Vote collapse must follow the rules</p>
                    <code className="rule-formula">P|ψ⟩ = λ|ψ'⟩</code>
                    <p className="rule-why">
                        <strong>Why:</strong> Your post-vote state must be on the proposal's
                        YES/NO axis. No fake votes!
                    </p>
                </div>
            </div>

            <div className="step-visual">
                <h4>🔍 What Gets Checked</h4>
                <div className="check-flow">
                    <div className="check-item">
                        <span className="check-icon">✓</span>
                        <span>Arrow length = 1</span>
                    </div>
                    <div className="check-arrow">→</div>
                    <div className="check-item">
                        <span className="check-icon">✓</span>
                        <span>Rotation is valid</span>
                    </div>
                    <div className="check-arrow">→</div>
                    <div className="check-item">
                        <span className="check-icon">✓</span>
                        <span>Collapse is legal</span>
                    </div>
                    <div className="check-arrow">→</div>
                    <div className="check-item success">
                        <span className="check-icon">✓</span>
                        <span>State accepted!</span>
                    </div>
                </div>
            </div>

            <div className="step-key-point">
                <h3>🔑 Key Takeaway</h3>
                <p>
                    These three rules are the <strong>laws of physics</strong> for the protocol.
                    They can't be broken, and the zk-proofs mathematically verify every
                    transition obeys them — without revealing your actual opinion.
                </p>
            </div>
        </div>
    );
}
