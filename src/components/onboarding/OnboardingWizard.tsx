"use client";

import * as React from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { toast } from "sonner";

import { useOnboardingStore } from "@/stores/useOnboardingStore";
import { transition } from "@/machines/onboardingMachine";
import { step1Schema, step2Schema } from "@/validation/onboarding";
import { jsonToCsvRow, downloadCsv } from "@/lib/csv";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ProgressBar } from "@/components/onboarding/ProgressBar";

import { StepIdentity } from "@/components/onboarding/steps/StepIdentity";
import { StepProfessional } from "@/components/onboarding/steps/StepProfessional";
import { StepConfirmation } from "@/components/onboarding/steps/StepConfirmation";

function parseStepParam(stepParam: string | null): 1 | 2 | 3 {
  const n = Number(stepParam);
  if (n === 2) return 2;
  if (n === 3) return 3;
  return 1;
}

export function OnboardingWizard() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const step = useOnboardingStore((s) => s.step);
  const setStep = useOnboardingStore((s) => s.setStep);
  const data = useOnboardingStore((s) => s.data);
  const reset = useOnboardingStore((s) => s.reset);

  const urlStep = React.useMemo(() => {
    return parseStepParam(searchParams.get("step"));
  }, [searchParams]);

  React.useEffect(() => {
    if (urlStep !== step) setStep(urlStep);
  }, [urlStep, step, setStep]);

  React.useEffect(() => {
    const current = parseStepParam(searchParams.get("step"));
    if (current === step) return;

    const sp = new URLSearchParams(searchParams.toString());
    sp.set("step", String(step));
    router.replace(`?${sp.toString()}`);
  }, [router, searchParams, step]);

  const validateCurrentStep = (): boolean => {
    if (step === 1) {
      const res = step1Schema.safeParse({
        name: data.name,
        surname: data.surname,
        zodiac: data.zodiac,
      });
      if (!res.success) {
        toast.error(res.error.issues[0]?.message ?? "Step 1 invalid.");
        return false;
      }
      return true;
    }

    if (step === 2) {
      const res = step2Schema.safeParse({
        department: data.department,
        roleTitle: data.roleTitle,
      });
      if (!res.success) {
        toast.error(res.error.issues[0]?.message ?? "Step 2 invalid.");
        return false;
      }
      return true;
    }

    return true;
  };

  const onNext = () => {
    const canProceed = validateCurrentStep();
    const nextState = transition({ step }, { type: "NEXT", canproceed: canProceed });
    setStep(nextState.step);
  };

  const onPrev = () => {
    const nextState = transition({ step }, { type: "PREV" });
    setStep(nextState.step);
  };

  const onFinalSubmit = () => {
    const csv = jsonToCsvRow({
      name: data.name,
      surname: data.surname,
      zodiac: data.zodiac,
      department: data.department,
      roleTitle: data.roleTitle,
    });

    downloadCsv("onboarding.csv", csv);
    toast.success("Onboarding completed. CSV downloaded.");

    reset();
    router.replace("?step=1");
  };

  return (
    <Card className="w-full shadow-sm">
      <CardHeader className="space-y-3">
        <CardTitle>Onboarding</CardTitle>
        <ProgressBar step={step} />
      </CardHeader>

      <CardContent className="space-y-6">
        {step === 1 ? <StepIdentity /> : null}
        {step === 2 ? <StepProfessional /> : null}
        {step === 3 ? <StepConfirmation /> : null}

        <div className="flex items-center justify-between">
          <Button type="button" variant="outline" onClick={onPrev} disabled={step === 1}>
            Back
          </Button>

          {step < 3 ? (
            <Button type="button" onClick={onNext}>
              Continue
            </Button>
          ) : (
            <Button type="button" onClick={onFinalSubmit}>
              Submit & Export CSV
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
