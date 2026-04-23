import { useState } from "react";
import { ProvideCredentialsStep } from "./provide-credentials-step/provide-credentials-step";
import { ProvideNameStep } from "./provide-name-step/provide-name-step";
import { SelectMethodStep } from "./select-method-step/select-method-step";
import { useSignUpDialogContext } from "./sign-up-dialog-context";
import { SignUpDialogProgressBar, type SignUpStep } from "./sign-up-dialog-progress-bar";
import { useCreateUserMutation } from "./use-create-user-mutation";

type SignUpDialogContentProps = {
  onClose: () => void;
  onSwitchToLogin: () => void;
};

function SignUpDialogContent(props: SignUpDialogContentProps) {
  const { onClose, onSwitchToLogin } = props;
  const [currentStep, setCurrentStep] = useState<SignUpStep>("select-method");
  const { setNameData, setCredentialsData } = useSignUpDialogContext();
  const createUserMutation = useCreateUserMutation();

  const proceedToCredentialsStep = (data: { firstName: string; lastName: string }) => {
    setNameData(data);
    setCurrentStep("provide-credentials");
  };

  const finalizeSignUpProcess = (data: { email: string; password: string }) => {
    const updatedState = setCredentialsData(data);

    if (updatedState.stage !== "complete") {
      throw new Error("Cannot submit: form data is incomplete");
    }

    createUserMutation.mutate(updatedState.data);
    onClose();
  };

  const renderStep = () => {
    switch (currentStep) {
      case "select-method":
        return <SelectMethodStep onNext={() => setCurrentStep("provide-name")} onSwitchToLogin={onSwitchToLogin} />;
      case "provide-name":
        return <ProvideNameStep onNext={proceedToCredentialsStep} onBack={() => setCurrentStep("select-method")} />;
      case "provide-credentials":
        return (
          <ProvideCredentialsStep
            onNext={finalizeSignUpProcess}
            onBack={() => setCurrentStep("provide-name")}
            submitting={createUserMutation.isPending}
          />
        );
      default:
        return null;
    }
  };

  return (
    <>
      <SignUpDialogProgressBar currentStep={currentStep} />
      {renderStep()}
    </>
  );
}

export { SignUpDialogContent, type SignUpDialogContentProps };
