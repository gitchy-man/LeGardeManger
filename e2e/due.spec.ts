import { expect, test, type Page } from '@playwright/test';

// L'horloge du navigateur est simulée pour faire des courses à des dates connues.
const day = (d: number, hour = 18) => new Date(2026, 10, d, hour, 30); // novembre 2026

async function openCourses(page: Page, when: Date) {
  await page.clock.setSystemTime(when);
  await page.goto('./');
  await page.getByRole('link', { name: /Courses/ }).click();
  await expect(page.getByRole('heading', { name: 'Courses' })).toBeVisible();
}

async function shop(page: Page, names: string[], when: Date) {
  await openCourses(page, when);
  const input = page.getByRole('textbox', { name: 'Article' });
  for (const name of names) {
    await input.fill(name);
    await input.press('Enter');
    await page.getByRole('checkbox', { name, exact: true }).check();
  }
  await page.getByRole('button', { name: /Courses terminées/ }).click();
  await expect(page.getByRole('status')).toContainText('validé');
}

const dueList = (page: Page) => page.getByRole('list', { name: 'Bientôt à racheter' });

test.beforeEach(async ({ page }) => {
  await page.clock.install({ time: day(1) });
});

test('un produit acheté tous les 7 jours est proposé une fois le délai passé', async ({ page }) => {
  await shop(page, ['Lait', 'Sel'], day(1));
  await shop(page, ['Lait'], day(8));

  // 4 jours après : encore dans les temps.
  await openCourses(page, day(12));
  await expect(dueList(page)).toHaveCount(0);

  // 8 jours après : Lait est proposé ; Sel (un seul achat) ne l'est pas.
  await openCourses(page, day(16));
  await expect(dueList(page).getByRole('button')).toHaveText([/Lait\s+tous les ~7 jours/]);

  // Taper dans le champ laisse la place aux suggestions habituelles.
  await page.getByRole('textbox', { name: 'Article' }).fill('l');
  await expect(dueList(page)).toHaveCount(0);
  await page.getByRole('textbox', { name: 'Article' }).fill('');

  // Un toucher l'ajoute, et il n'est plus proposé.
  await dueList(page).getByRole('button', { name: /Lait/ }).click();
  await expect(page.getByRole('status')).toHaveText('Lait ajouté.');
  await expect(page.getByRole('checkbox', { name: 'Lait', exact: true })).not.toBeChecked();
  await expect(dueList(page)).toHaveCount(0);
});
