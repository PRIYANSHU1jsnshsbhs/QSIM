import React from 'react';

/**
 * StepNav Component
 * 
 * Left sidebar showing all 15 protocol steps.
 * Allows navigation between steps with progress tracking.
 */

const STEPS = [
    { id: 1, title: "Your Opinion Arrow", category: "Foundation" },
    { id: 2, title: "Proposal Axis", category: "Foundation" },
    { id: 3, title: "Voting (Snap!)", category: "Foundation" },
    { id: 4, title: "Order Matters", category: "Foundation" },
    { id: 5, title: "Opinion Drift", category: "Security" },
    { id: 6, title: "Fidelity Score", category: "Security" },
    { id: 7, title: "Voting Weight", category: "Security" },
    { id: 8, title: "Attack Demo", category: "Security" },
    { id: 9, title: "The Rules", category: "Zero-Knowledge" },
    { id: 10, title: "Number Encoding", category: "Zero-Knowledge" },
    { id: 11, title: "Overlap Check", category: "Zero-Knowledge" },
    { id: 12, title: "Rotation Check", category: "Zero-Knowledge" },
    { id: 13, title: "Transition Proof", category: "Zero-Knowledge" },
    { id: 14, title: "Vote Proof", category: "Zero-Knowledge" },
    { id: 15, title: "Bot Detection", category: "Zero-Knowledge" }
];

export default function StepNav({ currentStep, onStepChange, completedSteps = [] }) {
    const categories = [...new Set(STEPS.map(s => s.category))];

    return (
        <nav className="step-nav">
            <div className="nav-header">
                <h2>🔮 Quantum Governance</h2>
                <p>Simulation Walkthrough</p>
            </div>

            <div className="nav-progress">
                <div className="progress-bar">
                    <div
                        className="progress-fill"
                        style={{ width: `${(currentStep / 15) * 100}%` }}
                    />
                </div>
                <span>Step {currentStep} of 15</span>
            </div>

            <div className="nav-steps">
                {categories.map(category => (
                    <div key={category} className="step-category">
                        <h3>{category}</h3>
                        {STEPS.filter(s => s.category === category).map(step => (
                            <button
                                key={step.id}
                                className={`step-button ${currentStep === step.id ? 'active' : ''} ${completedSteps.includes(step.id) ? 'completed' : ''}`}
                                onClick={() => onStepChange(step.id)}
                            >
                                <span className="step-number">{step.id}</span>
                                <span className="step-title">{step.title}</span>
                                {completedSteps.includes(step.id) && <span className="check">✓</span>}
                            </button>
                        ))}
                    </div>
                ))}
            </div>

            <div className="nav-footer">
                <button
                    className="nav-btn prev"
                    onClick={() => onStepChange(Math.max(1, currentStep - 1))}
                    disabled={currentStep === 1}
                >
                    ← Previous
                </button>
                <button
                    className="nav-btn next"
                    onClick={() => onStepChange(Math.min(15, currentStep + 1))}
                    disabled={currentStep === 15}
                >
                    Next →
                </button>
            </div>
        </nav>
    );
}
