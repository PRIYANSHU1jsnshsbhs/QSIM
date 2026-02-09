import React, { useState } from 'react';
import StepNav from './components/StepNav';
import { createState } from './simulation/quantum';
import Step1 from './steps/Step1';
import Step2 from './steps/Step2';
import Step3 from './steps/Step3';
import Step4 from './steps/Step4';
import Step5 from './steps/Step5';
import Step6 from './steps/Step6';
import Step7 from './steps/Step7';
import Step8 from './steps/Step8';
import Step9 from './steps/Step9';
import Step10 from './steps/Step10';
import Step11 from './steps/Step11';
import Step12 from './steps/Step12';
import Step13 from './steps/Step13';
import Step14 from './steps/Step14';
import Step15 from './steps/Step15';
import './App.css';

function App() {
  const [currentStep, setCurrentStep] = useState(1);
  const [completedSteps, setCompletedSteps] = useState([]);

  // Global voter state (shared across steps)
  const [voterState, setVoterState] = useState(createState(Math.PI / 4, 0));

  const handleStepChange = (step) => {
    // Mark current step as completed if moving forward
    if (step > currentStep && !completedSteps.includes(currentStep)) {
      setCompletedSteps([...completedSteps, currentStep]);
    }
    setCurrentStep(step);
  };

  const renderStep = () => {
    const props = {
      state: voterState,
      setState: setVoterState
    };

    switch (currentStep) {
      case 1: return <Step1 {...props} />;
      case 2: return <Step2 {...props} />;
      case 3: return <Step3 {...props} />;
      case 4: return <Step4 {...props} />;
      case 5: return <Step5 {...props} />;
      case 6: return <Step6 {...props} />;
      case 7: return <Step7 {...props} />;
      case 8: return <Step8 {...props} />;
      case 9: return <Step9 {...props} />;
      case 10: return <Step10 {...props} />;
      case 11: return <Step11 {...props} />;
      case 12: return <Step12 {...props} />;
      case 13: return <Step13 {...props} />;
      case 14: return <Step14 {...props} />;
      case 15: return <Step15 {...props} />;
      default: return <Step1 {...props} />;
    }
  };

  return (
    <div className="app">
      <StepNav
        currentStep={currentStep}
        onStepChange={handleStepChange}
        completedSteps={completedSteps}
      />
      <main className="main-content">
        {renderStep()}
      </main>
    </div>
  );
}

export default App;
