import { Step } from "@/types/onboardingMachine"
import { OnboardingEvent } from "@/types/onboardingMachine"

export interface OnboardingState {
  step: Step;
};

  export const InitialOnboardingState: OnboardingState = { step: 1};

  export function transition(
    state: OnboardingState,
    event: OnboardingEvent
  ): OnboardingState {
    switch (event.type) {
        case 'NEXT':
            if (!event.canproceed) return state;
            return {step: (Math.min(3, state.step + 1) as Step)};

            case 'PREV':
            return {step: (Math.max(1, state.step - 1) as Step)};

            case 'GOTO':
            return {step: event.step}; 

            default:
            return state;
    } 
    }