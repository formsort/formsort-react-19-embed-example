"use client";

import OnboardingForm from "./OnboardingForm";

export default function OnboardingFormWrapper() {
  return (
    <div className="border-4 border-sky-500 w-full">
      <OnboardingForm clientLabel="formsort" flowLabel="onboarding"
        embedConfig={{
          style: { width: '100%', },
          autoHeight: true,
        }}
        onFlowLoaded={(props) => console.log('Loaded flow', props)}
      />
    </div>
  );
}