import { Button } from "@/components/atoms/button/button";
import { BusinessPhotosSection } from "@/components/organisms/business-photos-section/business-photos-section";
import { EditBusinessHoursDialog } from "@/components/organisms/edit-business-hours-dialog/edit-business-hours-dialog";
import { EditCategoriesDialog } from "@/components/organisms/edit-categories-dialog/edit-categories-dialog";
import { EditSpecialtiesDialog } from "@/components/organisms/edit-specialties-dialog/edit-specialties-dialog";
import { getBusinessHoursByBusinessAccountId } from "@/services/business-accounts/business-hours/get-business-hours-by-business-account-id";
import { checkBusinessSession } from "@/services/business-accounts/check-business-session";
import { getBusinessPhotosByBusinessAccountId } from "@/services/business-accounts/photos/get-business-photos-by-business-account-id";
import { getSpecialtyByBusinessAccountId } from "@/services/business-accounts/specialties/get-specialty-by-business-account-id";

function formatTo12Hour(time: string): string {
  if (!time) {
    return time || "";
  }

  const parts = time.split(":");
  if (parts.length !== 2) {
    return time;
  }

  const hours = parseInt(parts[0] ?? "0", 10);
  const minutes = parseInt(parts[1] ?? "0", 10);

  if (isNaN(hours) || isNaN(minutes)) {
    return time;
  }

  const period = hours >= 12 ? "PM" : "AM";
  const hour12 = hours % 12 || 12;
  return `${hour12}:${minutes.toString().padStart(2, "0")} ${period}`;
}

async function BusinessInformationPage() {
  const businessAccount = await checkBusinessSession();

  if (!businessAccount) {
    return null;
  }

  const [specialty, businessPhotos, businessHours] = await Promise.all([
    getSpecialtyByBusinessAccountId(businessAccount.id),
    getBusinessPhotosByBusinessAccountId(businessAccount.id),
    getBusinessHoursByBusinessAccountId(businessAccount.id)
  ]);

  const photos = businessPhotos?.photos ?? [];

  return (
    <>
      <BusinessPhotosSection
        photos={photos}
        businessName={businessAccount.businessName}
        businessPhone={businessAccount.phone || ""}
        businessWebsite={businessAccount.website || undefined}
        businessMenuLink={businessAccount.menuLink || undefined}
      />

      <div className="mt-8">
        <div className="mt-6" data-testid="business-categories">
          <h3 className="text-lg font-semibold">Categories</h3>
          <p className="mt-1 text-sm text-gray-600">
            Customers use this information to find your business on Deld and request your services.
          </p>
          <div className="mt-3 flex flex-wrap items-center gap-2">
            {businessAccount.categories.map((category) => (
              <span
                key={category}
                data-testid="category-badge"
                className="rounded-full bg-gray-100 px-3 py-1 text-sm text-gray-700"
              >
                {category}
              </span>
            ))}
          </div>
          <EditCategoriesDialog
            currentCategories={businessAccount.categories}
            trigger={
              <Button variant="outline" className="mt-3" size="sm" data-testid="edit-categories-button">
                Edit
              </Button>
            }
          />
        </div>

        <div className="mt-6" data-testid="business-hours">
          <h3 className="text-lg font-semibold">Hours of Operation</h3>
          <div className="mt-3 space-y-2">
            {businessHours &&
              Object.entries(businessHours.hours).map(([day, dayHours]) => (
                <div key={day} className="flex gap-4 text-sm" data-testid="hours-day-row">
                  <span className="w-24 font-medium text-gray-700">{day}</span>
                  <span className="text-gray-600">
                    {!dayHours.isOpen ?
                      "Closed"
                    : dayHours.is24Hours ?
                      "Open 24 hours"
                    : dayHours.timeRanges
                        .map((range) => `${formatTo12Hour(range.openTime)} - ${formatTo12Hour(range.closeTime)}`)
                        .join(", ")
                    }
                  </span>
                </div>
              ))}
          </div>
          <EditBusinessHoursDialog
            currentHours={businessHours?.hours}
            trigger={
              <Button
                variant="outline"
                className="mt-3"
                size="sm"
                data-testid={businessHours ? "edit-hours-button" : "add-hours-button"}
              >
                {businessHours ? "Edit" : "Add"}
              </Button>
            }
          />
        </div>

        <h3 className="mt-8 text-xl font-semibold">Meet the Business Owner</h3>

        <div className="mt-6" data-testid="business-specialties">
          <h3 className="text-lg font-semibold">Specialties</h3>
          {specialty?.description && (
            <p className="mt-1 text-gray-700" data-testid="specialties-description">
              {specialty.description}
            </p>
          )}
          <EditSpecialtiesDialog
            currentDescription={specialty?.description}
            trigger={
              <Button
                variant="outline"
                className="mt-3"
                size="sm"
                data-testid={specialty?.description ? "edit-specialties-button" : "add-specialties-button"}
              >
                {specialty?.description ? "Edit" : "Add"}
              </Button>
            }
          />
        </div>
      </div>
    </>
  );
}

export default BusinessInformationPage;
