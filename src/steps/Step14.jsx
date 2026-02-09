import React from 'react';

/**
 * Step 14: Projection Proof (Private Voting)
 * 
 * Proving you voted validly without revealing HOW you voted.
 */

export default function Step14() {
    return (
        <div className="step-content">
            <div className="step-header">
                <span className="step-badge">Step 14</span>
                <h1>Private Voting Proof</h1>
            </div>

            <div className="step-explanation">
                <div className="concept-card">
                    <h3>🗳️ The Challenge</h3>
                    <p>
                        You voted YES or NO. The system needs to verify your vote was <strong>valid</strong>
                        (your state actually collapsed to the proposal's axis).
                    </p>
                    <p>
                        But it should NOT learn <strong>which</strong> way you voted —
                        until the final tally!
                    </p>
                </div>

                <div className="concept-card highlight">
                    <h3>The Solution</h3>
                    <p>
                        Prove: "My post-vote state is on the proposal's YES/NO line."
                        <br />
                        Without revealing: "Which end of the line it's on."
                    </p>
                    <code>P|ψ⟩ = λ|ψ'⟩ where λ ∈ &#123;+1, -1&#125;</code>
                    <p>
                        The proof verifies λ is either +1 (YES) or -1 (NO),
                        but doesn't reveal which one.
                    </p>
                </div>
            </div>

            <div className="privacy-visual">
                <h4>🔒 What Stays Private vs Public</h4>

                <div className="privacy-grid">
                    <div className="privacy-column private">
                        <h5>🔐 Private (Hidden)</h5>
                        <ul>
                            <li>Your actual vote (YES/NO)</li>
                            <li>Your pre-vote state</li>
                            <li>Your post-vote state</li>
                            <li>All amplitude values</li>
                        </ul>
                    </div>

                    <div className="privacy-column public">
                        <h5>👁️ Public (Verifiable)</h5>
                        <ul>
                            <li>Vote was valid (on the axis)</li>
                            <li>State is normalized</li>
                            <li>Proposal was correctly applied</li>
                            <li>Cryptographic commitment</li>
                        </ul>
                    </div>
                </div>
            </div>

            <div className="step-timeline">
                <h4>⏱️ When Votes Are Revealed</h4>
                <div className="timeline">
                    <div className="timeline-point">
                        <span className="time">During Voting</span>
                        <p>Only commitments visible. No one knows outcomes.</p>
                    </div>
                    <div className="timeline-arrow">→</div>
                    <div className="timeline-point">
                        <span className="time">After Deadline</span>
                        <p>All commitments opened. Votes tallied publicly.</p>
                    </div>
                </div>
            </div>

            <div className="step-key-point">
                <h3>🔑 Key Takeaway</h3>
                <p>
                    This completes the privacy loop. From opinion formation (Step 1) through
                    evolution (Steps 5-7) to voting (Step 14) — your beliefs stay hidden
                    while your <strong>behavioral integrity stays provable</strong>.
                </p>
            </div>
        </div>
    );
}
