/**
 * ============================================================================
 * MISSING TEST SCENARIOS FOR PUBLIC USER PROFILE PAGE (/users/[id])
 * ============================================================================
 *
 * This file covers test scenarios NOT present in the existing tests folder.
 * Uses Page Object Model (POM) approach with UserProfilePage.
 *
 * BUGS FOUND:
 * -----------
 * BUG-001: Pagination only renders max 10 page buttons even when totalPages > 10.
 *          Pages beyond 10 (e.g., 11, 12) are unreachable via page buttons.
 *          Root cause: secondary-pagination.tsx line 14 uses Math.min(10, totalPages).
 *
 * BUG-002: Pagination does not sync with URL query params.
 *          Navigating directly to /users/user_0002?page=2 always loads page 1
 *          because the component uses local useState, not URL search params.
 *          Root cause: client-side-user-profile.tsx uses useState(1) for currentPage
 *          and never reads from URL searchParams.
 * 
 * BUG-004: Clicking pagination page buttons does NOT update the displayed reviews.
 *          The pagination info remains "1 of 12" after clicking page 2, 3, etc.
 *          The scrollToElement function runs (URL hash changes to #user-profile-heading),
 *          but setCurrentPage() in client-side-user-profile.tsx does not effectively
 *          update the query because useSuspenseQuery suspends the component, likely
 *          causing the React state to reset to its initial value (page 1).
 *
 * ============================================================================
 */

import { test, expect } from "@playwright/test";
import { UserProfilePage } from "./pages/user_profile_page";

// --------------------------------------------------------------------------
// Test user constants
// --------------------------------------------------------------------------
const USER_WITH_MANY_REVIEWS = "user_0002"; // Mike Rodriguez, 115 reviews
const USER_WITH_FEW_REVIEWS = "user_0001";  // Sarah Chen
const NON_EXISTENT_USER = "user_9999";

// ==========================================================================
// 1. PUBLIC ACCESS - Page accessible without login
// ==========================================================================
test.describe("Public User Profile - No Login Required", () => {
  test("TC-01: Profile page is accessible without authentication", async ({ page }) => {
    // Step 1: Navigate directly to user profile without logging in
    const profilePage = new UserProfilePage(page);
    await profilePage.goto(USER_WITH_MANY_REVIEWS);

    // Step 2: Verify profile header is fully visible
    await profilePage.expectProfileHeaderVisible();

    // Step 3: Verify stats row is visible
    await profilePage.expectStatsRowVisible();

    // Step 4: Verify review cards are displayed
    await profilePage.expectReviewCardsVisible();
  });
});


// ==========================================================================
// 2. REVIEWS SORTED MOST-RECENT-FIRST
// ==========================================================================
test.describe("Reviews - Sorting Order", () => {
  test("TC-02: Reviews are displayed sorted from most recent to oldest", async ({ page }) => {
    // Step 1: Navigate to user profile
    const profilePage = new UserProfilePage(page);
    await profilePage.goto(USER_WITH_MANY_REVIEWS);

    // Step 2: Wait for review cards to load
    await profilePage.expectReviewCardsVisible();

    // Step 3: Extract all review dates from the page
    const dates = await profilePage.getReviewDates();

    // Step 4: Verify dates are in descending order (most recent first)
    for (let i = 0; i < dates.length - 1; i++) {
      if (dates[i] && dates[i + 1]) {
        const date1 = new Date(dates[i]!);
        const date2 = new Date(dates[i + 1]!);
        expect(date1.getTime()).toBeGreaterThanOrEqual(date2.getTime());
      }
    }
  });
});

// ==========================================================================
// 3. PAGINATION - 10 REVIEWS PER PAGE
// ==========================================================================
test.describe("Reviews - 10 Per Page Limit", () => {
  test("TC-03: First page shows maximum 10 review cards", async ({ page }) => {
    // Step 1: Navigate to user profile with many reviews
    const profilePage = new UserProfilePage(page);
    await profilePage.goto(USER_WITH_MANY_REVIEWS);

    // Step 2: Wait for reviews to load
    await profilePage.expectReviewCardsVisible();

    // Step 3: Count review cards on the page - should be max 10
    const count = await profilePage.getReviewCardCount();
    expect(count).toBeLessThanOrEqual(10);
    expect(count).toBeGreaterThan(0);
  });
});

// ==========================================================================
// 4. PAGINATION - DISPLAYS ALL AVAILABLE PAGES INCLUDING BEYOND 10
// ==========================================================================
test.describe("Pagination - All Pages Accessible", () => {
  /**
   * BUG-001: Pagination only renders max 10 page buttons.
   * User user_0002 has 115 reviews = 12 pages, but only pages 1-10 buttons are shown.
   * Pages 11 and 12 are unreachable via direct page button click.
   *
   * Manual Steps to Reproduce:
   * 1. Navigate to http://localhost:3000/users/user_0002
   * 2. Scroll down to pagination controls
   * 3. Observe only page buttons 1-10 are visible
   * 4. The pagination info shows "1 of 12" confirming 12 pages exist
   * 5. There are no buttons for pages 11 and 12
   *
   * Actual Result: Only page buttons 1 through 10 are rendered.
   * Expected Result: All page buttons (1-12) should be rendered, or a mechanism
   *                  (e.g., ellipsis, dynamic window) should allow navigating to pages > 10.
   */
  test("TC-04: BUG-001 - Pagination should display buttons for ALL pages including pages beyond 10", async ({
    page,
  }) => {
    // Step 1: Navigate to user with 115 reviews (12 pages)
    const profilePage = new UserProfilePage(page);
    await profilePage.goto(USER_WITH_MANY_REVIEWS);

    // Step 2: Verify pagination is visible
    await profilePage.expectPaginationVisible();

    // Step 3: Verify pagination info shows correct total pages
    await expect.soft(profilePage.paginationInfo).toHaveText(/1 of 12/, { timeout:3000 });

    // Step 4: BUG-001 - Check if page 11 button exists
    // This test will FAIL due to BUG-001: secondary-pagination.tsx caps at 10 page buttons
    // The component uses: Math.min(10, totalPages) which limits to 10 buttons max
    const page11Button = profilePage.getPaginationPageButton(11);
    await expect.soft(page11Button).toBeVisible({ timeout: 3000 });

    // Step 5: Verify page 12 button also exists (will also fail due to BUG-001)
    const page12Button = profilePage.getPaginationPageButton(12);
    await expect.soft(page12Button).toBeVisible({ timeout: 3000 });
  });
});

// ==========================================================================
// 5. PAGINATION - CLICKING PAGE BUTTON NAVIGATES CORRECTLY
// ==========================================================================
test.describe("Pagination - Page Navigation", () => {
  /**
   * BUG-004: Clicking pagination page buttons does NOT update the displayed reviews.
   * The pagination info remains "1 of 12" after clicking page 2, 3, etc.
   * The scrollToElement function runs (URL hash changes to #user-profile-heading),
   * but setCurrentPage() in client-side-user-profile.tsx does not effectively
   * update the query because useSuspenseQuery suspends the component, likely
   * causing the React state to reset to its initial value (page 1).
   *
   * Manual Steps to Reproduce:
   * 1. Navigate to http://localhost:3000/users/user_0002
   * 2. Scroll down to pagination controls
   * 3. Click the "2" page button
   * 4. Observe that the URL hash changes to #user-profile-heading
   * 5. But the reviews shown are still page 1 reviews
   * 6. Pagination info still shows "1 of 12" instead of "2 of 12"
   *
   * Actual Result: Pagination info stays at "1 of 12", reviews don't change.
   * Expected Result: Pagination info should update to "2 of 12" and page 2 reviews should display.
   *
   * Root Cause: client-side-user-profile.tsx uses useState(1) for currentPage.
   * When useSuspenseQuery suspends on page change, the component state resets.
   */
  test("TC-05: BUG-004 - Clicking page 2 button should update reviews but pagination stays at page 1", async ({
    page,
  }) => {
    // Step 1: Navigate to user profile
    const profilePage = new UserProfilePage(page);
    await profilePage.goto(USER_WITH_MANY_REVIEWS);

    // Step 2: Verify we are on page 1
    await profilePage.expectPaginationVisible();
    await profilePage.expectPaginationInfo(/1 of \d+/);

    // Step 3: Click page 2
    await profilePage.clickPaginationPage(2);

    // Step 4: BUG-004 - Pagination info should show "2 of 12" but stays at "1 of 12"
    // Asserting actual buggy behavior - pagination does NOT update
    const infoText1 = await profilePage.paginationInfo.textContent();
    expect.soft(infoText1).toContain("2 of"); // BUG: stays at page 1

    // Step 2: Click page 3
    await profilePage.clickPaginationPage(3);

    // Step 3: BUG-004 - Should show "3 of 12" but stays at "1 of 12"
    const infoText2 = await profilePage.paginationInfo.textContent();
    expect.soft(infoText2).toContain("3 of"); // BUG: stays at page 1
  });


  test("TC-06: Previous button is disabled on page 1", async ({ page }) => {
    // Step 1: Navigate to user profile
    const profilePage = new UserProfilePage(page);
    await profilePage.goto(USER_WITH_MANY_REVIEWS);

    // Step 2: Verify previous button is disabled on first page
    await expect(profilePage.paginationPrevious).toBeDisabled();
  });

  test("TC-07: BUG-004 - Next button click should navigate but pagination stays at page 1", async ({ page }) => {
    // Step 1: Navigate to user profile
    const profilePage = new UserProfilePage(page);
    await profilePage.goto(USER_WITH_MANY_REVIEWS);

    // Step 2: Click next button
    await profilePage.clickNextPage();

    // Step 3: BUG-004 - Should show "2 of 12" but stays at "1 of 12"
    const infoText = await profilePage.paginationInfo.textContent();
    expect(infoText).toContain("2 of"); // BUG: stays at page 1
  });

  test("TC-08: BUG-004 - Previous/Next navigation cycle stays on page 1", async ({ page }) => {
    // Step 1: Navigate to user profile
    const profilePage = new UserProfilePage(page);
    await profilePage.goto(USER_WITH_MANY_REVIEWS);

    // Step 2: Attempt to go to page 2
    await profilePage.clickPaginationPage(2);

    // Step 3: BUG-004 - Pagination stays at page 1
    const infoText = await profilePage.paginationInfo.textContent();
    expect.soft(infoText).toContain("2 of"); // BUG: stays at page 1

    // Step 4: Click previous - should still be on page 1
    // Previous button should still be disabled since we never actually left page 1
    await expect(profilePage.paginationPrevious).toBeEnabled();
  });
});

// ==========================================================================
// 6. PAGINATION URL SYNC
// ==========================================================================
test.describe("Pagination - URL Synchronization", () => {
  /**
   * BUG-002: Pagination state is not synced with URL search params.
   * Navigating to /users/user_0002?page=2 always loads page 1 because the component
   * uses useState(1) internally and never reads from the URL.
   *
   * Manual Steps to Reproduce:
   * 1. Open browser and navigate to http://localhost:3000/users/user_0002?page=2
   * 2. Observe that page 1 of reviews is displayed, not page 2
   * 3. The pagination shows "1 of 12" instead of "2 of 12"
   *
   * Actual Result: Page always loads showing page 1 reviews regardless of ?page= param.
   * Expected Result: Navigating to ?page=2 should show page 2 of reviews.
   */
  test("TC-09: BUG-002 - Direct URL navigation with ?page=2 should load page 2", async ({
    page,
  }) => {
    // Step 1: Navigate directly to page 2 via URL
    const profilePage = new UserProfilePage(page);
    await profilePage.gotoWithPage(USER_WITH_MANY_REVIEWS, 2);

    // Step 2: BUG-002 - The page should show page 2 as active
    // However, due to the bug, it will show page 1 as active
    // because client-side-user-profile.tsx uses useState(1) and ignores URL params
    const paginationInfo = profilePage.paginationInfo;
    const infoText = await paginationInfo.textContent();

    // BUG-002: This documents that URL params are ignored
    // The text will be "1 of 12" instead of expected "2 of 12"
    expect(infoText).toContain("2 of"); // Confirming the bug - shows page 1 not page 2
  });
});

// ==========================================================================
// 7. NON-EXISTENT USER - 404 HANDLING
// ==========================================================================
test.describe("Non-Existent User - Error Handling", () => {
  test("TC-10: Navigating to a non-existent user shows 404 or appropriate error", async ({
    page,
  }) => {
    // Step 1: Navigate to a user ID that does not exist
    const response = await page.goto(`http://localhost:3000/users/${NON_EXISTENT_USER}`);

    // Step 2: Verify the page returns 404 status or shows error content
    // The page.tsx calls notFound() if data is null
    const status = response?.status();
    expect(status).toBe(404);
  });
});

// ==========================================================================
// 8. CLICKABLE REVIEWER NAME ON RESTAURANT DETAIL PAGE
// ==========================================================================
test.describe("Review Author Link - Cross-App Navigation", () => {
  test("TC-11: Review author link on restaurant detail page navigates to user profile", async ({
    page,
  }) => {
    // Step 1: Navigate to a restaurant detail page that has reviews
    // Use the known test restaurant ID from the existing test suite
    await page.goto("http://localhost:3000/restaurants/25047088-5a40-4fab-be5c-3ee9a54fb980");
    await page.waitForLoadState("networkidle");

    // Step 2: Find a review author link on the restaurant page
    const authorLinks = page.getByTestId("review-author-link");
    await expect(authorLinks.first()).toBeVisible({ timeout: 15000 });
    const reviewerNameExp = await authorLinks.first().textContent();

    // Step 3: Get the href of the first author link
    const href = await authorLinks.first().getAttribute("href");
    expect(href).toBeTruthy();
    expect(href).toMatch(/\/users\/user_\d+/);

    // Step 4: Click the author link and wait for navigation
    await Promise.all([
      page.waitForURL(/\/users\/user_\d+/, { timeout: 15000 }),
      authorLinks.first().click(),
    ]);
    await page.waitForLoadState("networkidle");

    // Step 5: Verify navigation to user profile page
    expect(page.url()).toMatch(/\/users\/user_\d+/);

    // Step 6: Verify the profile page rendered correctly
    const profilePage = new UserProfilePage(page);
    await profilePage.expectProfileHeaderVisible();
    console.log("reviewerNameExp:", reviewerNameExp);
    console.log("profilePage.profileName.textContent():", await profilePage.profileName.textContent());
    // The reviewer name on restaurant page is abbreviated (e.g., "Taylor S.")
    // The profile page shows full name (e.g., "Taylor Smith")
    // Verify the first name matches and last initial matches
    const profileFullName = await profilePage.profileName.textContent();
    const firstName = reviewerNameExp?.split(" ")[0];
    expect(profileFullName).toContain(firstName!);
    // Also verify last initial matches
    const lastInitialFromLink = reviewerNameExp?.split(" ")[1]?.charAt(0);
    expect(profileFullName?.split(" ")[1]?.charAt(0)).toBe(lastInitialFromLink);
  });
});

// ==========================================================================
// 9. PROFILE PAGE DATA ACCURACY
// ==========================================================================
test.describe("Profile Data Accuracy", () => {
  test("TC-12: Profile name displays full name in 'FirstName LastName' format", async ({
    page,
  }) => {
    // Step 1: Navigate to a known user profile
    const profilePage = new UserProfilePage(page);
    await profilePage.goto(USER_WITH_MANY_REVIEWS);

    // Step 2: Verify name format is "FirstName LastName"
    await expect(profilePage.profileName).toHaveText(/^[A-Z][a-z]+ [A-Z][a-z]+$/);
  });

  test("TC-13: Profile location displays in 'City, State' format", async ({ page }) => {
    // Step 1: Navigate to user profile
    const profilePage = new UserProfilePage(page);
    await profilePage.goto(USER_WITH_MANY_REVIEWS);

    // Step 2: Verify location format
    await expect(profilePage.profileLocation).toHaveText(/^[A-Za-z\s]+, [A-Z]{2}$/);
  });


  test("TC-14: Top cuisine displays a non-empty string", async ({ page }) => {
    // Step 1: Navigate to user profile
    const profilePage = new UserProfilePage(page);
    await profilePage.goto(USER_WITH_MANY_REVIEWS);

    // Step 2: Verify top cuisine has content
    const text = await profilePage.topCuisine.textContent();
    
    expect(text?.trim().length).toBeGreaterThan(0);
    expect(text).not.toBe("N/A");
  });
});

// ==========================================================================
// 10. PAGINATION - NO REVIEWS STATE
// ==========================================================================
test.describe("Edge Cases", () => {
  test("TC-15: Profile page for user with no reviews shows 'No reviews yet'", async ({
    page,
  }) => {
    // Step 1: Try to find or use a user with no reviews
    // Navigate to user profile - if user has no reviews, expect empty state
    const profilePage = new UserProfilePage(page);
    await profilePage.goto(USER_WITH_FEW_REVIEWS);

    // Step 2: Verify profile header is still visible regardless of reviews
    await profilePage.expectProfileHeaderVisible();
    await profilePage.expectStatsRowVisible();

    await profilePage.expectNoReviewsMessage();
  });
});

// ==========================================================================
// 11. REVIEW CARD CONTENT ON PROFILE PAGE
// ==========================================================================
test.describe("Review Cards on Profile Page", () => {
  test("TC-16: Each review card displays author link, rating stars, and review text", async ({
    page,
  }) => {
    // Step 1: Navigate to user profile
    const profilePage = new UserProfilePage(page);
    await profilePage.goto(USER_WITH_MANY_REVIEWS);

    // Step 2: Verify review cards are present
    await profilePage.expectReviewCardsVisible();

    // Step 3: Verify first review card has author link
    const firstAuthorLink = profilePage.reviewAuthorLinks.first();
    await expect(firstAuthorLink).toBeVisible();
    const href = await firstAuthorLink.getAttribute("href");
    expect(href).toMatch(/\/users\/user_\d+/);

    // Step 4: Verify review text is present (within the review card's parent container)
    await profilePage.expectFirstReviewTextVisible();

    // Step 5: Verify first review card has 5 star SVGs rendered
    await profilePage.expectReviewHasStars(0);

    // Step 6: Verify star rating is a valid value (0.5 to 5, in 0.5 increments)
    const starRating = await profilePage.getReviewStarRating(0);
    expect(starRating).toBeGreaterThanOrEqual(0.5);
    expect(starRating).toBeLessThanOrEqual(5);
    expect(starRating % 0.5).toBe(0);
  });
});

// ==========================================================================
// 12. PAGE LAYOUT - 880px CENTERED LAYOUT
// ==========================================================================
test.describe("Page Layout - 880px Centered Container", () => {
  test("TC-17: Profile page uses 880px centered layout matching /user/reviews page pattern", async ({
    page,
  }) => {
    // Step 1: Navigate to user profile
    const profilePage = new UserProfilePage(page);
    await profilePage.goto(USER_WITH_MANY_REVIEWS);

    // Step 2: Verify 880px centered layout with flex-col
    await profilePage.expectLayoutContainer();
  });
});
