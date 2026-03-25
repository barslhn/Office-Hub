import { OnboardingWizard } from "@/components/onboarding/OnboardingWizard";

export default function OnboardingPage() {
  return (
    <div className="min-h-[calc(100vh-64px)] w-full px-6 py-10">
      <div className="mx-auto w-full max-w-2xl">
        <OnboardingWizard />
      </div>
    </div>
  );
}
