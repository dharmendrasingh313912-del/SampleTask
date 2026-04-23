import { MailIcon } from "lucide-react";
import NextImage from "next/image";
import ProfileIcon from "@/assets/profile.svg";
import { Avatar } from "@/components/atoms/avatar/avatar";
import { AvatarFallback } from "@/components/atoms/avatar/avatar-fallback";
import { Button } from "@/components/atoms/button/button";
import { DialogDescription } from "@/components/atoms/dialog/dialog-description";
import { DialogTitle } from "@/components/atoms/dialog/dialog-title";

type SelectMethodStepProps = {
  onNext: () => void;
  onSwitchToLogin: () => void;
};

/*
 * This step doesn't visually count as step 1, which means `ProvideNameStep` is actually a step 1 in the UI.
 */
function SelectMethodStep(props: SelectMethodStepProps) {
  const { onNext, onSwitchToLogin } = props;

  return (
    <div className="flex flex-col items-center p-10 pt-14">
      <div className="flex flex-col items-center">
        <Avatar className="mb-4 size-12">
          <AvatarFallback>
            <NextImage src={ProfileIcon} alt="Profile" width={48} height={48} />
          </AvatarFallback>
        </Avatar>

        <DialogTitle className="font-secondary mb-2 text-[24px] font-medium">Sign up for Deld</DialogTitle>

        <DialogDescription className="text-foreground mb-8 text-base font-normal">
          Connect with great local businesses
        </DialogDescription>

        <DialogDescription className="text-center text-xs font-medium">
          By continuing, you agree to Deld&apos;s{" "}
          <a href="#" className="text-sky-800">
            Terms of Service
          </a>{" "}
          and acknowledge Deld&apos;s{" "}
          <a href="#" className="text-sky-800">
            Privacy Policy
          </a>
          .
        </DialogDescription>
      </div>

      <Button
        variant="outline"
        size="xl"
        className="mt-8 w-full px-4 font-semibold [&>[role=content]]:pr-8"
        autoFocus
        onClick={onNext}
      >
        <MailIcon className="size-6 stroke-1" />
        <span className="flex-1 text-center">Continue with email</span>
      </Button>

      <p className="mt-8 text-center text-sm font-bold">
        Already on Deld?{" "}
        <button type="button" onClick={onSwitchToLogin} className="cursor-pointer text-sky-700">
          Log in
        </button>
      </p>
    </div>
  );
}

export { SelectMethodStep };
