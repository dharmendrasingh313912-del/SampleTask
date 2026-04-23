import { BusinessHoursStep } from "@/components/organisms/fill-in-details-steps/business-hours-step/business-hours-step";

function BusinessHoursPage() {
  return (
    <div className="flex items-start justify-center px-8 pt-12">
      <div className="w-full max-w-2xl">
        <BusinessHoursStep />
      </div>
    </div>
  );
}

export default BusinessHoursPage;
