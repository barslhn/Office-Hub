import {create} from 'zustand';
import {persist} from 'zustand/middleware';
import { Step } from '@/types/onboardingMachine';


export type Zodiac =
    | "Aries" | "Taurus" | "Gemini" | "Cancer" | "Leo" | "Virgo"
    | "Libra" | "Scorpio" | "Sagittarius" | "Capricorn" | "Aquarius" | "Pisces";

export type Department = "Fullstack" | "Mobile" | "Design" | "Others";

export type OnboardingData = {
    name: string;
    surname: string;
    zodiac: Zodiac | "";
    department: Department | "";
    roleTitle: string;
};

type StoreState = {
    step: Step;
    data: OnboardingData;
    setStep: (step: Step) => void;
    setData: (patch: Partial<OnboardingData>) => void;
    reset: () => void;
};

const InitialData: OnboardingData = {
    name: "",
    surname: "",
    zodiac: "",
    department: "",
    roleTitle: "",
};

export const useOnboardingStore = create<StoreState>()(
    persist(
        (set) => ({
            step: 1,
            data: InitialData,

            setStep: (step) => set ({step}),
            setData: (patch) => 
                set ((s) => ({data :{...s.data, ...patch} })), 

            reset: () => set ({step: 1, data: InitialData}),
        }),
        { name: 'onboarding-storage' }
    )
);