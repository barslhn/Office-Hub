export type Step = 1 | 2 | 3;

export type OnboardingEvent =
  | { type: 'NEXT'; canproceed: boolean }
  | { type: 'PREV' }
  | { type: 'GOTO'; step: Step };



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

export type StoreState = {
    step: Step;
    data: OnboardingData;
    setStep: (step: Step) => void;
    setData: (patch: Partial<OnboardingData>) => void;
    reset: () => void;
};