import React from 'react';

/**
 * Step 11: Inner Product Gadget
 * 
 * How the ZK circuit checks if two vectors overlap (fidelity calculation).
 */

export default function Step11() {
    return (
        <div className="step-content">
            <div className="step-header">
                <span className="step-badge">Step 11</span>
                <h1>The Overlap Checker</h1>
            </div>

            <div className="step-explanation">
                <div className="concept-card">
                    <h3>🎯 The Goal</h3>
                    <p>
                        We need to prove <strong>normalization</strong> (arrow length = 1)
                        and <strong>fidelity</strong> (overlap between states) — all inside
                        a ZK circuit.
                    </p>
                    <p>
                        The <strong>inner product gadget</strong> is a reusable circuit component
                        that computes these overlaps.
                    </p>
                </div>
            </div>

            <div className="gadget-demo">
                <h4>🔧 The Inner Product Gadget</h4>

                <div className="gadget-box">
                    <div className="gadget-input">
                        <h5>Inputs (Private)</h5>
                        <code>Vector 1: (α₁, β₁)</code>
                        <code>Vector 2: (α₂, β₂)</code>
                    </div>

                    <div className="gadget-process">
                        <h5>Computation</h5>
                        <code>⟨ψ₁|ψ₂⟩ = α₁*α₂ + β₁*β₂</code>
                        <p>Multiply corresponding components, then add</p>
                    </div>

                    <div className="gadget-output">
                        <h5>Output</h5>
                        <code>Result: complex number</code>
                        <p>Can check if = 1 (normalized) or compute |result|²</p>
                    </div>
                </div>
            </div>

            <div className="step-uses">
                <h4>📋 What This Gadget Enables</h4>
                <div className="use-cards">
                    <div className="use-card">
                        <span className="use-icon">✓</span>
                        <h5>Normalization Check</h5>
                        <p>⟨ψ|ψ⟩ = 1?</p>
                        <p className="use-desc">Proves arrow length is exactly 1</p>
                    </div>
                    <div className="use-card">
                        <span className="use-icon">✓</span>
                        <h5>Fidelity Computation</h5>
                        <p>F = |⟨ψ₁|ψ₂⟩|²</p>
                        <p className="use-desc">Measures smoothness of transition</p>
                    </div>
                    <div className="use-card">
                        <span className="use-icon">✓</span>
                        <h5>Orthogonality Check</h5>
                        <p>⟨u|v⟩ = 0?</p>
                        <p className="use-desc">Needed for unitary verification</p>
                    </div>
                </div>
            </div>

            <div className="step-key-point">
                <h3>🔑 Key Takeaway</h3>
                <p>
                    The inner product gadget is like a <strong>building block</strong> in the ZK circuit.
                    By combining multiple copies, we can verify all the protocol's mathematical requirements
                    without revealing the actual vectors.
                </p>
            </div>
        </div>
    );
}
