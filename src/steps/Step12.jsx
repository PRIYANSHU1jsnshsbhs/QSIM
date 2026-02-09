import React from 'react';

/**
 * Step 12: Unitary Verification
 * 
 * Proving that a rotation matrix is valid (U†U = I).
 */

export default function Step12() {
    return (
        <div className="step-content">
            <div className="step-header">
                <span className="step-badge">Step 12</span>
                <h1>Proving Your Rotation Was Legal</h1>
            </div>

            <div className="step-explanation">
                <div className="concept-card">
                    <h3>🔍 The Challenge</h3>
                    <p>
                        When you claim your opinion rotated from state A to state B,
                        the protocol needs to verify that the rotation was <strong>legal</strong>
                        (a proper rotation, not a stretch or teleport).
                    </p>
                    <p>
                        Mathematically: <strong>U†U = I</strong> (the rotation matrix times its
                        conjugate transpose equals identity).
                    </p>
                </div>
            </div>

            <div className="unitary-demo">
                <h4>📐 What "Unitary" Means</h4>

                <div className="unitary-checks">
                    <div className="unitary-check">
                        <div className="check-header">
                            <span className="check-num">1</span>
                            <h5>Columns are Normalized</h5>
                        </div>
                        <p>Each column of U has length 1</p>
                        <code>|u₁|² = 1, |u₂|² = 1</code>
                    </div>

                    <div className="unitary-check">
                        <div className="check-header">
                            <span className="check-num">2</span>
                            <h5>Columns are Orthogonal</h5>
                        </div>
                        <p>Different columns are perpendicular</p>
                        <code>⟨u₁|u₂⟩ = 0</code>
                    </div>
                </div>

                <div className="matrix-visual">
                    <h5>For a 2×2 Rotation Matrix</h5>
                    <div className="matrix">
                        <div className="matrix-bracket">[</div>
                        <div className="matrix-content">
                            <div className="matrix-row">
                                <span>u₁₁</span>
                                <span>u₁₂</span>
                            </div>
                            <div className="matrix-row">
                                <span>u₂₁</span>
                                <span>u₂₂</span>
                            </div>
                        </div>
                        <div className="matrix-bracket">]</div>
                    </div>
                    <p className="matrix-note">~40 ZK constraints to verify</p>
                </div>
            </div>

            <div className="step-why">
                <h4>❓ Why This Matters</h4>
                <div className="why-grid">
                    <div className="why-item bad">
                        <h5>❌ Without Verification</h5>
                        <p>Attacker could claim a "rotation" that actually stretches their arrow,
                            boosting influence unfairly.</p>
                    </div>
                    <div className="why-item good">
                        <h5>✅ With Verification</h5>
                        <p>Protocol mathematically guarantees only genuine rotations are accepted.
                            No cheating possible.</p>
                    </div>
                </div>
            </div>

            <div className="step-key-point">
                <h3>🔑 Key Takeaway</h3>
                <p>
                    The ZK circuit checks that your rotation matrix is genuinely unitary —
                    meaning it's a real rotation that preserves arrow length. This catches
                    any attempt to "cheat" the evolution process.
                </p>
            </div>
        </div>
    );
}
