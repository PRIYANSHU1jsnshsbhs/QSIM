import React from 'react';

/**
 * Step 10: Finite Field Encoding
 * 
 * ZK circuits can't handle decimals. We encode complex numbers as integer pairs.
 */

export default function Step10() {
    const exampleReal = 0.707;
    const exampleImag = 0.707;
    const scaleFactor = 65536; // 2^16
    const encodedReal = Math.floor(exampleReal * scaleFactor);
    const encodedImag = Math.floor(exampleImag * scaleFactor);

    return (
        <div className="step-content">
            <div className="step-header">
                <span className="step-badge">Step 10</span>
                <h1>Encoding Numbers for ZK Proofs</h1>
            </div>

            <div className="step-explanation">
                <div className="concept-card">
                    <h3>🔢 The Problem</h3>
                    <p>
                        Zero-knowledge circuits work with <strong>integers only</strong>.
                        But our quantum states use complex numbers like 0.707 + 0.707i.
                    </p>
                    <p>
                        <strong>Solution:</strong> Scale everything by a large number (like 65,536)
                        and round to integers.
                    </p>
                </div>
            </div>

            <div className="encoding-demo">
                <h4>📊 Example Encoding</h4>

                <div className="encoding-flow">
                    <div className="encoding-step">
                        <h5>Original Number</h5>
                        <code className="number-display">{exampleReal} + {exampleImag}i</code>
                        <p>A complex number (has decimals)</p>
                    </div>

                    <div className="encoding-arrow">→</div>

                    <div className="encoding-step">
                        <h5>Scale by 2¹⁶</h5>
                        <code className="number-display">
                            {exampleReal} × 65536 = {(exampleReal * scaleFactor).toFixed(0)}
                        </code>
                        <code className="number-display">
                            {exampleImag} × 65536 = {(exampleImag * scaleFactor).toFixed(0)}
                        </code>
                        <p>Multiply by scaling factor</p>
                    </div>

                    <div className="encoding-arrow">→</div>

                    <div className="encoding-step">
                        <h5>Integer Pair</h5>
                        <code className="number-display final">({encodedReal}, {encodedImag})</code>
                        <p>Now just two integers!</p>
                    </div>
                </div>
            </div>

            <div className="step-operations">
                <h4>🧮 Operations Become Constraints</h4>
                <div className="operation-grid">
                    <div className="operation">
                        <h5>Addition</h5>
                        <p>(a, b) + (c, d) = (a+c, b+d)</p>
                        <span className="constraint-count">1 constraint</span>
                    </div>
                    <div className="operation">
                        <h5>Multiplication</h5>
                        <p>(a+bi)(c+di) = (ac-bd) + (ad+bc)i</p>
                        <span className="constraint-count">4 constraints</span>
                    </div>
                    <div className="operation">
                        <h5>Inner Product</h5>
                        <p>⟨ψ|ψ⟩ = |α|² + |β|²</p>
                        <span className="constraint-count">~10 constraints</span>
                    </div>
                </div>
            </div>

            <div className="step-key-point">
                <h3>🔑 Key Takeaway</h3>
                <p>
                    By encoding complex numbers as integer pairs, we can express all quantum
                    operations as simple arithmetic constraints. The ZK circuit then verifies
                    these constraints without ever seeing the actual numbers.
                </p>
            </div>
        </div>
    );
}
