/**
 * Quantum Governance Simulation - Core Math
 * 
 * This file contains all the quantum-inspired calculations for the governance protocol.
 * Think of it as the "physics engine" that makes the simulation accurate.
 */

// ==================== COMPLEX NUMBER OPERATIONS ====================
// Complex numbers have a real part and imaginary part: a + bi

export function complexAdd(a, b) {
  return { re: a.re + b.re, im: a.im + b.im };
}

export function complexMul(a, b) {
  // (a + bi)(c + di) = (ac - bd) + (ad + bc)i
  return {
    re: a.re * b.re - a.im * b.im,
    im: a.re * b.im + a.im * b.re
  };
}

export function complexConj(a) {
  // Conjugate: flip the sign of imaginary part
  return { re: a.re, im: -a.im };
}

export function complexMag(a) {
  // Magnitude: |a + bi| = sqrt(a² + b²)
  return Math.sqrt(a.re * a.re + a.im * a.im);
}

export function complexMagSq(a) {
  // Magnitude squared: |a + bi|² = a² + b²
  return a.re * a.re + a.im * a.im;
}

// ==================== STATE VECTOR OPERATIONS ====================
// A quantum state is a 2D vector of complex numbers [α, β]
// Normalization requires: |α|² + |β|² = 1

export function createState(theta, phi) {
  // Create a state from Bloch sphere angles
  // θ (theta): 0 to π, determines how much "up" vs "down"
  // φ (phi): 0 to 2π, determines the phase
  return [
    { re: Math.cos(theta / 2), im: 0 },
    { re: Math.sin(theta / 2) * Math.cos(phi), im: Math.sin(theta / 2) * Math.sin(phi) }
  ];
}

export function stateToBloch(state) {
  // Convert state vector to Bloch sphere (x, y, z) coordinates
  const [alpha, beta] = state;
  
  // z = |α|² - |β|² (how much "up" vs "down")
  const z = complexMagSq(alpha) - complexMagSq(beta);
  
  // x and y come from the interference term 2 * Re(α* β) and 2 * Im(α* β)
  const alphaStar = complexConj(alpha);
  const product = complexMul(alphaStar, beta);
  const x = 2 * product.re;
  const y = 2 * product.im;
  
  return { x, y, z };
}

export function blochToAngles(coords) {
  // Convert Bloch coordinates to spherical angles
  const { x, y, z } = coords;
  const theta = Math.acos(z);
  const phi = Math.atan2(y, x);
  return { theta, phi };
}

export function normalizeState(state) {
  // Ensure |α|² + |β|² = 1
  const norm = Math.sqrt(complexMagSq(state[0]) + complexMagSq(state[1]));
  return [
    { re: state[0].re / norm, im: state[0].im / norm },
    { re: state[1].re / norm, im: state[1].im / norm }
  ];
}

// ==================== INNER PRODUCT ====================
// Measures "overlap" between two states

export function innerProduct(state1, state2) {
  // ⟨ψ₁|ψ₂⟩ = α₁*α₂ + β₁*β₂
  const term1 = complexMul(complexConj(state1[0]), state2[0]);
  const term2 = complexMul(complexConj(state1[1]), state2[1]);
  return complexAdd(term1, term2);
}

export function fidelity(state1, state2) {
  // F = |⟨ψ₁|ψ₂⟩|² 
  // This measures how "similar" two states are
  // F = 1: identical states
  // F = 0: completely different (orthogonal) states
  const ip = innerProduct(state1, state2);
  return complexMagSq(ip);
}

// ==================== PROJECTORS (PROPOSALS) ====================
// A projector snaps your state to a specific direction

export function createProjector(axis) {
  // Create YES/NO projectors for different proposal axes
  // axis: 'Z' (vertical), 'X' (horizontal), or angle in degrees
  
  if (axis === 'Z' || axis === 0) {
    // Vertical axis: |0⟩ = YES (up), |1⟩ = NO (down)
    return {
      name: 'Proposal A (Vertical)',
      axisAngle: 0,
      yes: [[{ re: 1, im: 0 }, { re: 0, im: 0 }], [{ re: 0, im: 0 }, { re: 0, im: 0 }]],
      no: [[{ re: 0, im: 0 }, { re: 0, im: 0 }], [{ re: 0, im: 0 }, { re: 1, im: 0 }]],
      yesState: [{ re: 1, im: 0 }, { re: 0, im: 0 }],
      noState: [{ re: 0, im: 0 }, { re: 1, im: 0 }]
    };
  } else if (axis === 'X' || axis === 90) {
    // Horizontal axis: |+⟩ = YES (right), |-⟩ = NO (left)
    const sqrt2 = 1 / Math.sqrt(2);
    return {
      name: 'Proposal B (Horizontal)',
      axisAngle: 90,
      yes: [[{ re: 0.5, im: 0 }, { re: 0.5, im: 0 }], [{ re: 0.5, im: 0 }, { re: 0.5, im: 0 }]],
      no: [[{ re: 0.5, im: 0 }, { re: -0.5, im: 0 }], [{ re: -0.5, im: 0 }, { re: 0.5, im: 0 }]],
      yesState: [{ re: sqrt2, im: 0 }, { re: sqrt2, im: 0 }],
      noState: [{ re: sqrt2, im: 0 }, { re: -sqrt2, im: 0 }]
    };
  } else {
    // Custom angle (in degrees)
    const angleRad = (axis * Math.PI) / 180;
    const cos = Math.cos(angleRad / 2);
    const sin = Math.sin(angleRad / 2);
    return {
      name: `Proposal (${axis}°)`,
      axisAngle: axis,
      yesState: [{ re: cos, im: 0 }, { re: sin, im: 0 }],
      noState: [{ re: sin, im: 0 }, { re: -cos, im: 0 }]
    };
  }
}

// ==================== VOTING (PROJECTIVE MEASUREMENT) ====================

export function vote(state, projector) {
  // Step 1: Calculate probabilities using Born rule
  const pYes = fidelity(state, projector.yesState);
  const pNo = 1 - pYes;
  
  // Step 2: Sample outcome (in real protocol, this uses VRF)
  const outcome = Math.random() < pYes ? 'yes' : 'no';
  
  // Step 3: Collapse state to the outcome
  const newState = outcome === 'yes' ? [...projector.yesState] : [...projector.noState];
  
  return {
    outcome,
    probability: outcome === 'yes' ? pYes : pNo,
    pYes,
    pNo,
    newState
  };
}

// ==================== UNITARY EVOLUTION ====================
// Smooth rotation of the state between votes

export function applyRotation(state, thetaDelta, phiDelta) {
  // Get current Bloch coordinates
  const bloch = stateToBloch(state);
  const angles = blochToAngles(bloch);
  
  // Apply rotation (with wrapping)
  let newTheta = angles.theta + thetaDelta;
  let newPhi = angles.phi + phiDelta;
  
  // Clamp theta to [0, π]
  newTheta = Math.max(0, Math.min(Math.PI, newTheta));
  // Wrap phi to [0, 2π]
  newPhi = ((newPhi % (2 * Math.PI)) + 2 * Math.PI) % (2 * Math.PI);
  
  return createState(newTheta, newPhi);
}

// ==================== VOTING WEIGHT ====================

export function calculateWeight(fidelities) {
  // W = Σ Fₜ (sum of all fidelity scores)
  return fidelities.reduce((sum, f) => sum + f, 0);
}

// ==================== ATTACK SIMULATION ====================

export function simulateHonestVoter(numEpochs) {
  // Honest voter: small random rotations each epoch
  const history = [];
  let state = createState(Math.PI / 4, 0); // Start at 45°
  
  for (let t = 0; t < numEpochs; t++) {
    const prevState = [...state];
    // Small random rotation (0 to 10 degrees)
    const smallAngle = (Math.random() * 10 * Math.PI) / 180;
    state = applyRotation(state, smallAngle * (Math.random() - 0.5), smallAngle * (Math.random() - 0.5));
    
    const f = fidelity(prevState, state);
    history.push({
      epoch: t,
      fidelity: f,
      state: [...state]
    });
  }
  
  return {
    history,
    totalWeight: calculateWeight(history.map(h => h.fidelity)),
    finalState: state
  };
}

export function simulateAttacker(numEpochs, attackEpoch) {
  // Attacker: smooth until attack, then instant flip
  const history = [];
  let state = createState(Math.PI * 0.9, 0); // Start pointing "down" (NO)
  
  for (let t = 0; t < numEpochs; t++) {
    const prevState = [...state];
    
    if (t === attackEpoch) {
      // ATTACK: Instant flip from NO to YES
      state = createState(Math.PI * 0.1, 0); // Jump to pointing "up" (YES)
    } else {
      // Small rotation like honest voter
      const smallAngle = (Math.random() * 10 * Math.PI) / 180;
      state = applyRotation(state, smallAngle * (Math.random() - 0.5), smallAngle * (Math.random() - 0.5));
    }
    
    const f = fidelity(prevState, state);
    history.push({
      epoch: t,
      fidelity: f,
      state: [...state],
      isAttack: t === attackEpoch
    });
  }
  
  return {
    history,
    totalWeight: calculateWeight(history.map(h => h.fidelity)),
    finalState: state,
    attackFidelity: history[attackEpoch]?.fidelity || 0
  };
}

// ==================== ORDER SENSITIVITY DEMO ====================

export function demonstrateOrderSensitivity(initialState) {
  const projA = createProjector('Z'); // Vertical
  const projB = createProjector('X'); // Horizontal
  
  // Path 1: A then B
  const voteA1 = vote(initialState, projA);
  const voteB1 = vote(voteA1.newState, projB);
  
  // Path 2: B then A (fresh start)
  const voteB2 = vote(initialState, projB);
  const voteA2 = vote(voteB2.newState, projA);
  
  return {
    pathAB: {
      afterA: voteA1,
      afterB: voteB1,
      finalState: voteB1.newState
    },
    pathBA: {
      afterB: voteB2,
      afterA: voteA2,
      finalState: voteA2.newState
    },
    statesAreDifferent: fidelity(voteB1.newState, voteA2.newState) < 0.99
  };
}
