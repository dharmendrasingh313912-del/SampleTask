import type { Locator, Page } from "@playwright/test";
import { expect } from "@playwright/test";

export class UserProfilePage {
  public readonly page: Page;

  // Profile Header Card
  public readonly profileAvatar: Locator;
  public readonly profileName: Locator;
  public readonly profileLocation: Locator;
  public readonly profileMemberSince: Locator;
  public readonly profileReviewCount: Locator;

  // Stats Row
  public readonly avgRating: Locator;
  public readonly topCuisine: Locator;
  public readonly totalPhotos: Locator;

  // Reviews
  public readonly reviewCards: Locator;
  public readonly reviewAuthorLinks: Locator;

  // Pagination
  public readonly pagination: Locator;
  public readonly paginationPrevious: Locator;
  public readonly paginationNext: Locator;
  public readonly paginationInfo: Locator;

  // Edge Cases & Layout
  public readonly noReviewsMessage: Locator;
  public readonly reviewTexts: Locator;
  public readonly layoutContainer: Locator;

  public constructor(page: Page) {
    this.page = page;

    // Profile Header Card
    this.profileAvatar = page.getByTestId("user-profile-avatar");
    this.profileName = page.getByTestId("user-profile-name");
    this.profileLocation = page.getByTestId("user-profile-location");
    this.profileMemberSince = page.getByTestId("user-profile-member-since");
    this.profileReviewCount = page.getByTestId("user-profile-review-count");

    // Stats Row
    this.avgRating = page.getByTestId("user-profile-avg-rating");
    this.topCuisine = page.getByTestId("user-profile-top-cuisine");
    this.totalPhotos = page.getByTestId("user-profile-total-photos");

    // Reviews
    this.reviewCards = page.getByTestId("review-card");
    this.reviewAuthorLinks = page.getByTestId("review-author-link");

    // Pagination
    this.pagination = page.getByTestId("user-profile-pagination");
    this.paginationPrevious = page.getByTestId("pagination-previous");
    this.paginationNext = page.getByTestId("pagination-next");
    this.paginationInfo = page.getByTestId("pagination-info");

    // Edge Cases & Layout
    this.noReviewsMessage = page.locator(".text-lg.font-medium");
    this.reviewTexts = page.locator("p.text-sm.font-medium.wrap-break-word");
    this.layoutContainer = page.locator(".mx-auto.w-\\[880px\\]").filter({ hasNot: page.getByText("Loading...") });
  }

  // Navigation
  public async goto(userId: string): Promise<void> {
    await this.page.goto(`http://localhost:3000/users/${userId}`);
    await this.page.waitForLoadState("networkidle");
  }

  public async gotoWithPage(userId: string, pageNum: number): Promise<void> {
    await this.page.goto(`http://localhost:3000/users/${userId}?page=${pageNum}`);
    await this.page.waitForLoadState("networkidle");
  }

  // Profile Header Assertions
  public async expectProfileHeaderVisible(): Promise<void> {
    await expect(this.profileAvatar).toBeVisible();
    await expect(this.profileName).toBeVisible();
    await expect(this.profileLocation).toBeVisible();
    await expect(this.profileMemberSince).toBeVisible();
    await expect(this.profileReviewCount).toBeVisible();
  }

  public async expectProfileName(name: string): Promise<void> {
    await expect(this.profileName).toHaveText(name);
  }

  public async expectProfileLocation(location: string): Promise<void> {
    await expect(this.profileLocation).toHaveText(location);
  }

  public async expectMemberSinceFormat(): Promise<void> {
    await expect(this.profileMemberSince).toHaveText(/Member since \w+ \d{4}/);
  }

  public async expectReviewCountText(pattern: RegExp): Promise<void> {
    await expect(this.profileReviewCount).toHaveText(pattern);
  }

  // Stats Row Assertions
  public async expectStatsRowVisible(): Promise<void> {
    await expect(this.avgRating).toBeVisible();
    await expect(this.topCuisine).toBeVisible();
    await expect(this.totalPhotos).toBeVisible();
  }

  // Review Assertions
  public async expectReviewCardsVisible(): Promise<void> {
    await expect(this.reviewCards.first()).toBeVisible();
  }

  public async getReviewCardCount(): Promise<number> {
    return await this.reviewCards.count();
  }

  // Pagination Helpers
  public getPaginationPageButton(pageNumber: number): Locator {
    return this.page.getByTestId(`pagination-page-${pageNumber}`);
  }

  public async clickPaginationPage(pageNumber: number): Promise<void> {
    await this.getPaginationPageButton(pageNumber).click();
    await this.page.waitForLoadState("networkidle");
  }

  public async clickNextPage(): Promise<void> {
    await this.paginationNext.click();
    await this.page.waitForLoadState("networkidle");
  }

  public async clickPreviousPage(): Promise<void> {
    await this.paginationPrevious.click();
    await this.page.waitForLoadState("networkidle");
  }

  public async expectPaginationVisible(): Promise<void> {
    await expect(this.pagination).toBeVisible();
  }

  public async expectPaginationInfo(pattern: RegExp, timeout = 10000): Promise<void> {
    await expect(this.paginationInfo).toHaveText(pattern, { timeout });
  }

  public async expectPageButtonExists(pageNumber: number): Promise<void> {
    await expect(this.getPaginationPageButton(pageNumber)).toBeVisible();
  }

  public async expectPageButtonNotExists(pageNumber: number): Promise<void> {
    await expect(this.getPaginationPageButton(pageNumber)).not.toBeVisible();
  }

  public async expectCurrentPageActive(pageNumber: number): Promise<void> {
    const button = this.getPaginationPageButton(pageNumber);
    await expect(button).toBeVisible();
    const buttonClass = await button.getAttribute("class");
    expect(buttonClass).toContain("font-extrabold");
  }

  // Edge Case Assertions
  public async expectNoReviewsMessage(): Promise<void> {
    const text = await this.noReviewsMessage.textContent();
    expect(text).toBe("No reviews yet");
  }

  // Review Text Assertions
  public async expectFirstReviewTextVisible(): Promise<void> {
    await expect(this.reviewTexts.first()).toBeVisible();
    const text = await this.reviewTexts.first().textContent();
    expect(text?.trim().length).toBeGreaterThan(0);
  }

  // Layout Assertions
  public async expectLayoutContainer(): Promise<void> {
    await expect(this.layoutContainer).toBeVisible();
    const className = await this.layoutContainer.getAttribute("class");
    expect(className).toContain("w-[880px]");
    expect(className).toContain("mx-auto");

    const box = await this.layoutContainer.boundingBox();
    expect(box).not.toBeNull();
    expect(box!.width).toBe(880);

    const viewportSize = this.page.viewportSize();
    expect(viewportSize).not.toBeNull();
    const leftMargin = box!.x;
    const rightMargin = viewportSize!.width - (box!.x + box!.width);
    expect(Math.abs(leftMargin - rightMargin)).toBeLessThan(5);

    expect(className).toContain("flex");
    expect(className).toContain("flex-col");
  }

  // Star Rating Reader
  // Each star SVG has 3 paths: paths[0]=left half, paths[1]=right half, paths[2]=white overlay
  // fill="currentColor" means that half is filled
  public async getReviewStarRating(reviewIndex: number): Promise<number> {
    const reviewCard = this.reviewCards.nth(reviewIndex);
    const cardWrapper = reviewCard.locator('..');
    const starsContainer = cardWrapper.locator('div[style*="--empty-star-color"]');
    await expect(starsContainer).toBeVisible();

    const starSvgs = starsContainer.locator('svg[viewBox="0 0 20 20"]');
    const starCount = await starSvgs.count();
    expect(starCount).toBe(5);

    let rating = 0;
    for (let i = 0; i < starCount; i++) {
      const svg = starSvgs.nth(i);
      const paths = svg.locator("path");
      const leftFill = await paths.nth(0).getAttribute("fill");
      const rightFill = await paths.nth(1).getAttribute("fill");
      if (leftFill === "currentColor") rating += 0.5;
      if (rightFill === "currentColor") rating += 0.5;
    }
    return rating;
  }

  public async expectReviewHasStars(reviewIndex: number): Promise<void> {
    const reviewCard = this.reviewCards.nth(reviewIndex);
    const cardWrapper = reviewCard.locator('..');
    const starsContainer = cardWrapper.locator('div[style*="--empty-star-color"]');
    await expect(starsContainer).toBeVisible();
    const starSvgs = starsContainer.locator('svg[viewBox="0 0 20 20"]');
    const count = await starSvgs.count();
    expect(count).toBe(5);
  }

  // Review Dates (for sort order verification)
  public async getReviewDates(): Promise<string[]> {
    return await this.page.locator('[data-testid="review-card"]').evaluateAll((cards) => {
      return cards.map((card) => {
        const parent = card.closest(".flex.flex-col");
        const dateSpan = parent?.querySelector(".text-secondary-foreground.text-sm.font-medium");
        return dateSpan?.textContent?.trim() || "";
      });
    });
  }
}
