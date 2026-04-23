import { test, expect } from '@playwright/test';

test('Stats row shows computed average rating, top cuisine, and total photos', async ({ page }) => {
  await page.goto('http://localhost:3000/users/user_0002');
  await page.waitForLoadState('networkidle');

  const avgRating = page.getByTestId('user-profile-avg-rating');
  await expect(avgRating).toBeVisible();
  await expect(avgRating).toHaveText(/\d\.\d/);

  const topCuisine = page.getByTestId('user-profile-top-cuisine');
  await expect(topCuisine).toBeVisible();
  const cuisineText = await topCuisine.textContent();
  expect(cuisineText?.trim().length).toBeGreaterThan(0);

  const totalPhotos = page.getByTestId('user-profile-total-photos');
  await expect(totalPhotos).toBeVisible();
  await expect(totalPhotos).toHaveText(/\d+/);
});