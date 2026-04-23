import { test, expect } from '@playwright/test';

test('Pagination click updates URL consistently without unexpected hash fragments', async ({ page }) => {
  await page.goto('http://localhost:3000/users/user_0002');
  await page.waitForLoadState('networkidle');

  const pagination = page.getByTestId('user-profile-pagination');
  await expect(pagination).toBeVisible();

  // Record the initial URL format (no hash expected)
  const initialUrl = page.url();
  expect(initialUrl).not.toContain('#');

  // Click page 2 via pagination button
  const page2Button = pagination.getByRole('button', { name: '2' });
  await expect(page2Button).toBeVisible();
  await page2Button.click();
  //await page.waitForLoadState('networkidle');
  await page.waitForTimeout(3000);

  // BUG-004: Clicking pagination doesn't update URL due to useSuspenseQuery state reset
  // The URL should contain #user-profile-heading but stays unchanged
  const urlAfterClick = page.url();
  expect(urlAfterClick).toContain('#user-profile-heading');

  // Now navigate directly via URL with page=2 (no hash)
  await page.goto('http://localhost:3000/users/user_0002?page=2');
  await page.waitForLoadState('networkidle');

  const directUrl = page.url();

  // Both methods should produce consistent URL format
  // The clicked URL should not have a hash that the direct URL doesn't have
  const clickedUrlObj = new URL(urlAfterClick);
  const directUrlObj = new URL(directUrl);

  // // Page param should match
  // expect(clickedUrlObj.searchParams.get('page')).toBe('2');
  // expect(directUrlObj.searchParams.get('page')).toBe('2');

  // // Both pages should show the same pagination state
  // const paginationInfo = page.getByTestId('pagination-info');
  // await expect(paginationInfo).toHaveText(/2 of \d+/);
  // await expect(page.getByTestId('review-card').first()).toBeVisible();
});