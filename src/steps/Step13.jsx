import React from 'react';

/**
 * Step 13: State Transition Proof
 * 
 * Proving you moved from state A to state B correctly, without revealing either.
 */

export default function Step13() {
    return (
        <div className="step-content">
            <div className="step-header">
                <span className="step-badge">Step 13</span>
                <h1>Proving You Moved Correctly</h1>
            </div>

            <div className="step-explanation">
                <div className="concept-card">
                    <h3>🔐 The Magic Trick</h3>
                    <p>
                        You need to prove: "My new state came from a valid rotation of my old state."
                    </p>
                    <p>
                        But you can't reveal:
                    </p>
                    <ul>
                        <li>Your old state (private opinion)</li>
                        <li>Your new state (current opinion)</li>
                        <li>The rotation you applied (how you changed)</li>
                    </ul>
                    <p>
                        <strong>Zero-knowledge proofs</strong> make this possible!
                    </p>
                </div>
            </div>

            <div className="proof-flow">
                <h4>📋 The Proof Flow</h4>

                <div className="flow-diagram">
                    <div className="flow-step you">
                        <h5>You (Prover)</h5>
                        <div className="flow-content">
                            <p>Know privately:</p>
                            <code>|ψ_old⟩, U, |ψ_new⟩</code>
                        </div>
                    </div>

                    <div className="flow-arrow">→</div>

                    <div className="flow-step publish">
                        <h5>Publish</h5>
                        <div className="flow-content">
                            <code>Hash(ψ_old)</code>
                            <code>Hash(ψ_new)</code>
                            <code>ZK Proof (~200 bytes)</code>
                        </div>
                    </div>

                    <div className="flow-arrow">→</div>

                    <div className="flow-step verifier">
                        <h5>Blockchain (Verifier)</h5>
                        <div className="flow-content">
                            <p>Checks:</p>
                            <p>✓ Proof is valid</p>
                            <p>✓ Hashes match</p>
                            <p className="learns">Learns nothing else!</p>
                        </div>
                    </div>
                </div>
            </div>

            <div className="step-analogy">
                <h4>🏠 Real-World Analogy</h4>
                <div className="analogy-box">
                    <p>
                        Imagine proving you traveled legally from City A to City B:
                    </p>
                    <ul>
                        <li>❌ Don't reveal: Your exact route, car license plate, identity</li>
                        <li>✅ Do prove: You didn't exceed speed limit, didn't teleport</li>
                    </ul>
                    <p>
                        The ZK proof convinces everyone you followed the rules — without
                        revealing your journey details.
                    </p>
                </div>
            </div>

            <div className="step-key-point">
                <h3>🔑 Key Takeaway</h3>
                <p>
                    This is where <strong>privacy meets verifiability</strong>. The system
                    trusts your behavior (smooth transitions) without ever seeing your
                    actual beliefs. Mathematical proof replaces surveillance.
                </p>
            </div>
        </div>
    );
}
