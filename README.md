# Quantum Governance Simulation ⚛️⚖️

### *A New Era of Democratic Decision Making*

This interactive simulation demonstrates a **Quantum-Probabilistic Governance Protocol** — a novel system designed to solve the critical flaws of modern decentralized voting (DAOs).

Instead of "1 Token = 1 Vote" (which favors the rich), this protocol uses **"1 Unit of Behavioral Integrity = 1 Vote"**.
It uses quantum mechanics principles (Bloch spheres, fidelity, projection) to model opinions as evolving vectors, ensuring that power flows to those with consistent, thoughtful participation.

---

## 🚀 Key Features

### 1. **Interactive Bloch Spheres** 🌐
Visualize opinions as arrows on a 3D sphere. Watch them rotate, drift, and collapse upon measurement (voting).
- **See it in:** Step 1, Step 5, Step 7, Step 8

### 2. **Flash-Loan Attack Simulation** ⚔️
Compare an **Honest Voter** vs an **Attacker** side-by-side.
- see how the attacker's "instant flip" strategy results in **near-zero voting weight** due to low fidelity scores.
- **See it in:** Step 8

### 3. **Order Sensitivity Demo** 🔄
Prove that the **order of proposals matters**.
- Voting on A→B yields different results than B→A.
- This creates deeper deliberation flows (e.g., "Agree on Science" → "Decide on Policy").
- **See it in:** Step 4

### 4. **Privacy & Zero-Knowledge Proofs** 🔐
Learn how voters can prove their vote is valid **without revealing** whether they voted YES or NO until the final tally.
- **See it in:** Step 14

---

## 🛠️ How It Works (The Core Math)

The simulation is built on three main pillars:

1.  **State Evolution (Unitary Transformation):**
    Opinions change smoothly over time.
    ```math
    |ψ(t+1)⟩ = U|ψ(t)⟩
    ```
2.  **Voting (Projective Measurement):**
    Casting a vote collapses your state to the proposal's axis.
    ```math
    P = |φ⟩⟨φ|
    ```
3.  **Voting Weight (Fidelity Accumulation):**
    Your influence is the sum of your "smoothness" scores over time.
    ```math
    Weight = Σ |⟨ψ(t)|ψ(t+1)⟩|²
    ```

---

## 💻 Tech Stack

- **React.js** (Vite)
- **Canvas API** (for 3D Bloch Sphere rendering)
- **CSS Modules** (custom dark theme)
- **Math.js** (for complex number calculations)

---

## 🏃‍♂️ How to Run

1.  **Clone the repository:**
    ```bash
    git clone https://github.com/yourusername/quantum-governance-sim.git
    cd quantum-governance-sim
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```

3.  **Start the simulation:**
    ```bash
    npm run dev
    ```

4.  **Open in Browser:**
    Go to `http://localhost:5173`

---

## 📚 Educational Roadmap

The simulation guides you through **15 Interactive Steps**:

| Phase | Steps | What You Learn |
| :--- | :--- | :--- |
| **Foundation** | 1-3 | Opinion vectors, YES/NO axes, Measurement collapse |
| **Dynamics** | 4-6 | Order effects, Unitary evolution, Fidelity scores |
| **Security** | 7-8 | Weight accumulation, **Defeating Flash Loan Attacks** |
| **Protocol** | 9-11 | The 3 Rules, Finite Fields, Overlap Gadgets |
| **Privacy** | 12-15 | Zero-Knowledge Proofs, Private Voting, Bot Detection |

---

### *Why Quantum?*
We don't need a quantum computer to run this! We just borrow the **mathematics** of quantum mechanics (vectors, projections, probability) because they are perfect for modeling **ambiguity, context, and evolving beliefs** — things that binary (0/1) logic fails to capture.

Try it out and see the future of governance! 🚀
