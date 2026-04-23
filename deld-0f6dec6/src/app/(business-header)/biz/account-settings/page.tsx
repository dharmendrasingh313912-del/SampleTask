import { ArrowLeft } from "lucide-react";
import NextImage from "next/image";
import NextLink from "next/link";
import { redirect } from "next/navigation";
import ProfileSvg from "@/assets/profile.svg";
import { Avatar } from "@/components/atoms/avatar/avatar";
import { AvatarFallback } from "@/components/atoms/avatar/avatar-fallback";
import { Button } from "@/components/atoms/button/button";
import { ChangePasswordDialog } from "@/components/organisms/change-password-dialog/change-password-dialog";
import { checkBusinessSession } from "@/services/business-accounts/check-business-session";

async function AccountSettingsPage() {
  const businessAccount = await checkBusinessSession();

  if (!businessAccount) {
    redirect("/biz/login");
  }

  return (
    <div className="container mx-auto px-4 py-8" data-testid="account-settings-page">
      <NextLink href="/biz/dashboard" data-testid="back-to-deld-home-link">
        <Button variant="ghost" size="sm" className="mb-6">
          <ArrowLeft className="size-4" />
          Back To Deld Home
        </Button>
      </NextLink>

      <h1 className="text-3xl font-bold">Account Settings</h1>

      <div className="mt-8" data-testid="business-account-info-section">
        <h2 className="text-xl font-semibold">Business Account Information</h2>

        <div className="mt-6 flex items-center gap-4">
          <Avatar className="size-16" data-testid="account-avatar">
            <AvatarFallback data-testid="account-avatar-fallback">
              <NextImage src={ProfileSvg} alt="Profile" width={64} height={64} />
            </AvatarFallback>
          </Avatar>

          <div className="space-y-3">
            <div>
              <p className="text-sm font-medium text-gray-600" data-testid="account-name-label">
                Name
              </p>
              <p className="text-base font-medium" data-testid="account-name">
                {businessAccount.firstName} {businessAccount.lastName}
              </p>
            </div>

            <div>
              <p className="text-sm font-medium text-gray-600" data-testid="account-email-label">
                Email Address
              </p>
              <p className="text-base font-medium" data-testid="account-email">
                {businessAccount.accountEmail}
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-8" data-testid="change-password-section">
        <h2 className="text-xl font-semibold">Change your password</h2>
        <p className="mt-1 text-sm text-gray-600">Change the password to your business account</p>
        <ChangePasswordDialog
          trigger={
            <Button variant="outline" className="mt-3" size="sm" data-testid="change-password-button">
              Edit
            </Button>
          }
        />
      </div>
    </div>
  );
}

export default AccountSettingsPage;
