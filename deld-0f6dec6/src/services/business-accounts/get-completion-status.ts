import type { CompletionStatus } from "@/models/business-accounts/completion-status";
import { getBusinessHoursByBusinessAccountId } from "./business-hours/get-business-hours-by-business-account-id";
import { getBusinessPhotosByBusinessAccountId } from "./photos/get-business-photos-by-business-account-id";
import { getSpecialtyByBusinessAccountId } from "./specialties/get-specialty-by-business-account-id";

async function getCompletionStatus(businessAccountId: string): Promise<CompletionStatus> {
  const [businessHours, specialty, businessPhotos] = await Promise.all([
    getBusinessHoursByBusinessAccountId(businessAccountId),
    getSpecialtyByBusinessAccountId(businessAccountId),
    getBusinessPhotosByBusinessAccountId(businessAccountId)
  ]);

  return {
    businessHours: businessHours !== null,
    specialties: specialty !== null && specialty.description.length > 0,
    photos: businessPhotos !== null && businessPhotos.photos.length > 0
  };
}

export { getCompletionStatus };
