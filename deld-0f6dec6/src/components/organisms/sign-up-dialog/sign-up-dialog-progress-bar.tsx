type SignUpStep = "select-method" | "provide-name" | "provide-credentials";

type SignUpDialogProgressBarProps = {
  currentStep: SignUpStep;
};

function SignUpDialogProgressBar(props: SignUpDialogProgressBarProps) {
  const { currentStep } = props;

  const getProgressWidth = () => {
    switch (currentStep) {
      case "select-method":
        return "0%";
      case "provide-name":
        return "33.333%";
      case "provide-credentials":
        return "66.666%";
      default:
        return "0%";
    }
  };

  return (
    <div className="bg-muted absolute top-0 right-0 left-0 h-1">
      <div className="bg-primary h-full transition-all duration-300" style={{ width: getProgressWidth() }} />
    </div>
  );
}

export { SignUpDialogProgressBar, type SignUpStep };
