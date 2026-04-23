"use client";

import { useQuery } from "@tanstack/react-query";
import { CheckCircle } from "lucide-react";
import NextLink from "next/link";
import { usePathname } from "next/navigation";
import { getCompletionStatusQueryOptions } from "@/queries/business-accounts/get-completion-status-query-options";

function FillInDetailsNavigation() {
  const pathname = usePathname();
  const { data: completionStatus } = useQuery(getCompletionStatusQueryOptions());

  const isSpecialtiesActive = pathname.includes("/specialties");
  const isBusinessHoursActive = pathname.includes("/business-hours");
  const isPhotosActive = pathname.includes("/photos");

  return (
    <div className="bg-gray-50 p-8">
      <nav>
        <ul className="mt-4 space-y-2">
          <li>
            <NextLink
              href="/biz/dashboard/fill-in-details/business-hours"
              className={isBusinessHoursActive ? "font-semibold text-gray-900" : "text-gray-600 hover:text-gray-900"}
              data-testid="nav-business-hours"
            >
              <span className="flex items-center gap-2">
                Business Hours
                {completionStatus?.businessHours && (
                  <CheckCircle className="size-4 text-green-600" data-testid="business-hours-completed" />
                )}
              </span>
            </NextLink>
          </li>
          <li>
            <NextLink
              href="/biz/dashboard/fill-in-details/specialties"
              className={isSpecialtiesActive ? "font-semibold text-gray-900" : "text-gray-600 hover:text-gray-900"}
              data-testid="nav-specialties"
            >
              <span className="flex items-center gap-2">
                Specialties
                {completionStatus?.specialties && (
                  <CheckCircle className="size-4 text-green-600" data-testid="specialties-completed" />
                )}
              </span>
            </NextLink>
          </li>
          <li>
            <NextLink
              href="/biz/dashboard/fill-in-details/photos"
              className={isPhotosActive ? "font-semibold text-gray-900" : "text-gray-600 hover:text-gray-900"}
              data-testid="nav-photos"
            >
              <span className="flex items-center gap-2">
                Photos
                {completionStatus?.photos && (
                  <CheckCircle className="size-4 text-green-600" data-testid="photos-completed" />
                )}
              </span>
            </NextLink>
          </li>
        </ul>
      </nav>
    </div>
  );
}

export { FillInDetailsNavigation };
