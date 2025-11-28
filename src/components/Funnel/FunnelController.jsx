import React from 'react';
import { useFunnel } from '../../context/FunnelContext';
import { useFacebookPixel } from '../../hooks/useFacebookPixel';
import { useEffect } from 'react';
import StepWizard from './StepWizard';

// Step Imports
import Step1_Intro from '../steps/Step1_Intro';
import Step2_WeightGoal from '../steps/Step2_WeightGoal';
import Step3_BodyPerception from '../steps/Step3_BodyPerception';
import Step4_ProblemArea from '../steps/Step4_ProblemArea';
import Step5_NameCapture from '../steps/Step5_NameCapture';
import Step6_EmotionalImpact from '../steps/Step6_EmotionalImpact';
import Step7_Happiness from '../steps/Step7_Happiness';
import Step8_Objections from '../steps/Step8_Objections';
import Step9_Education from '../steps/Step9_Education';
import Step10_Benefits from '../steps/Step10_Benefits';
import Step11_SocialProof from '../steps/Step11_SocialProof';
import Step12_CurrentWeight from '../steps/Step12_CurrentWeight';
import Step13_Height from '../steps/Step13_Height';
import Step14_GoalWeight from '../steps/Step14_GoalWeight';
import Step15_Routine from '../steps/Step15_Routine';
import Step16_Sleep from '../steps/Step16_Sleep';
import Step17_Water from '../steps/Step17_Water';
import Step18_Loading from '../steps/Step18_Loading';
import Step19_Result from '../steps/Step19_Result';
import Step20_DreamBody from '../steps/Step20_DreamBody';
import Step21_SalesPage from '../steps/Step21_SalesPage';
import Step22_OfferPage from '../steps/Step22_OfferPage';

const FunnelController = () => {
    const { currentStep } = useFunnel();
    const { trackCustomEvent } = useFacebookPixel();

    useEffect(() => {
        trackCustomEvent('ViewContent', { step: currentStep, stepName: `Step_${currentStep}` });
    }, [currentStep]);

    const renderStep = () => {
        switch (currentStep) {
            case 1: return <Step1_Intro />;
            case 2: return <Step2_WeightGoal />;
            case 3: return <Step3_BodyPerception />;
            case 4: return <Step4_ProblemArea />;
            case 5: return <Step5_NameCapture />;
            case 6: return <Step6_EmotionalImpact />;
            case 7: return <Step7_Happiness />;
            case 8: return <Step8_Objections />;
            case 9: return <Step9_Education />;
            case 10: return <Step10_Benefits />;
            case 11: return <Step11_SocialProof />;
            case 12: return <Step12_CurrentWeight />;
            case 13: return <Step13_Height />;
            case 14: return <Step14_GoalWeight />;
            case 15: return <Step15_Routine />;
            case 16: return <Step16_Sleep />;
            case 17: return <Step17_Water />;
            case 18: return <Step18_Loading />;
            case 19: return <Step19_Result />;
            case 20: return <Step20_DreamBody />;
            case 21: return <Step21_SalesPage />;
            case 22: return <Step22_OfferPage />;
            default: return (
                <div className="flex items-center justify-center h-full text-white">
                    Step {currentStep} coming soon...
                </div>
            );
        }
    };

    return (
        <div className="flex flex-col h-full">
            {/* Global Logo */}
            <div className="flex-none z-10 w-full flex justify-center py-4 bg-dark-bg">
                <h1 className="text-2xl font-bold tracking-tighter text-neon-green uppercase">
                    Agua<span className="text-white">QuemaGrasa</span>
                </h1>
            </div>

            <div className="flex-grow overflow-y-auto">
                <StepWizard>
                    {renderStep()}
                </StepWizard>
            </div>
        </div>
    );
};

export default FunnelController;
