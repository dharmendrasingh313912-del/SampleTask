import { test, expect } from '@playwright/test';

test('Profile header renders user name, location, avatar, and member since date', async ({ page }) => {
  await page.goto('http://localhost:3000/users/user_0002');
  await page.waitForLoadState('networkidle');

  const avatar = page.getByTestId('user-profile-avatar');
  await expect(avatar).toBeVisible();
  const img = avatar.locator('img');
  const src = await img.getAttribute('src');
  expect(src).toBeTruthy();

  const name = page.getByTestId('user-profile-name');
  await expect(name).toBeVisible();
  await expect(name).toHaveText(/\w+ \w+/);

  const location = page.getByTestId('user-profile-location');
  await expect(location).toBeVisible();
  await expect(location).toHaveText(/\w+, \w+/);

  const memberSince = page.getByTestId('user-profile-member-since');
  await expect(memberSince).toBeVisible();
  await expect(memberSince).toHaveText(/Member since \w+ \d{4}/);

  const reviewCount = page.getByTestId('user-profile-review-count');
  await expect(reviewCount).toBeVisible();
  await expect(reviewCount).toHaveText(/\d+ reviews/);
});