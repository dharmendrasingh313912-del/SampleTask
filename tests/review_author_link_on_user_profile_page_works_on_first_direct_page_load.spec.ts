import { test, expect } from '@playwright/test';

test('Review author link on user profile page works on first direct page load', async ({ page }) => {
  await page.goto('http://localhost:3000/users/user_0002');
  await page.waitForLoadState('networkidle');

  const reviewCards = page.getByTestId('review-card');
  await expect(reviewCards.first()).toBeVisible();

  // Find a review-author-link within the review cards on the profile page
  const authorLinks = page.getByTestId('review-author-link');
  const authorLinkCount = await authorLinks.count();
  expect(authorLinkCount).toBeGreaterThan(0);

  const firstAuthorLink = authorLinks.first();
  await expect(firstAuthorLink).toBeVisible();

  const authorName = await firstAuthorLink.textContent();
  expect(authorName?.trim().length).toBeGreaterThan(0);

  // Click the author link - this should work on first direct page load
  const href = await firstAuthorLink.getAttribute('href');
  expect(href).toBeTruthy();
  expect(href).toMatch(/\/users\/user_\d+/);

  await firstAuthorLink.click();
  await page.waitForURL(/\/users\/user_\d+/, { timeout: 15000 });

  // Verify navigation succeeded to a user profile page
  expect(page.url()).toMatch(/\/users\/user_\d+/);

  // Verify the profile page rendered correctly
  const profileName = page.getByTestId('user-profile-name');
  await expect(profileName).toBeVisible();
  await expect(page.getByTestId('user-profile-avatar')).toBeVisible();
});