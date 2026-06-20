import { expect, test } from "@playwright/test";
import { generateRandomTestUser } from "../helpers";

async function registerAndOpenJournal(page: import("@playwright/test").Page) {
  const user = generateRandomTestUser();

  await page.goto("/register");
  await page.getByPlaceholder("user@acme.com").fill(user.email);
  await page.getByLabel("Password").fill(user.password);
  await page.getByRole("button", { name: "Sign up" }).click();

  await expect(page).toHaveURL("/");

  return user;
}

test.describe("Journal experience", () => {
  test("signed-in landing uses journal framing and surfaces the timeline", async ({
    page,
  }) => {
    await registerAndOpenJournal(page);

    await expect(
      page.getByRole("heading", { name: "Start a reflection" })
    ).toBeVisible();
    await expect(page.getByText("Journal Timeline")).toBeVisible();
    await expect(
      page.getByRole("button", { name: "Start reflection" })
    ).toBeVisible();
    await expect(
      page.getByRole("link", { name: "Write manually" })
    ).toBeVisible();
    await expect(page.getByTestId("multimodal-input")).toBeVisible();
    await expect(page.getByTestId("visibility-selector")).toHaveCount(0);
    await expect(page.getByTestId("model-selector")).toHaveCount(0);
    await expect(page.getByTestId("attachments-button")).toHaveCount(0);
    await expect(page.getByTestId("artifact")).toHaveCount(0);
    await expect(page.getByText("Share")).toHaveCount(0);
  });

  test("signed-in user can create and edit a private manual journal entry", async ({
    page,
    browser,
  }) => {
    await registerAndOpenJournal(page);

    await page.getByRole("link", { name: "Write manually" }).click();
    await expect(page).toHaveURL("/journal/new");

    const originalEntry =
      "Today I finally slowed down enough to notice that I was tired, and that felt important.";
    const updatedEntry =
      "Today I finally slowed down enough to notice that I was tired, and I gave myself permission to rest.";

    await page.getByLabel("Journal entry").fill(originalEntry);
    await page.getByRole("button", { name: "Save entry" }).click();

    await expect(page).toHaveURL(/\/journal\/[\w-]+$/);
    await expect(page.getByText(originalEntry)).toBeVisible();
    await expect(page.getByText("Private journal entry")).toBeVisible();
    await expect(page.getByText("Share")).toHaveCount(0);

    const journalUrl = page.url();
    const entryId = journalUrl.split("/").at(-1);
    expect(entryId).toBeTruthy();

    await expect(
      page.getByRole("link", {
        name: /Today I finally slowed down enough to notice/i,
      })
    ).toBeVisible();

    await page.getByRole("button", { name: "Edit entry" }).click();
    await page.getByLabel("Journal entry").fill(updatedEntry);
    await page.getByRole("button", { name: "Save changes" }).click();

    await expect(page.getByText(updatedEntry)).toBeVisible();
    await expect(
      page.getByRole("link", {
        name: /Today I finally slowed down enough to notice/i,
      })
    ).toBeVisible();

    const ownerResponse = await page.context().request.get(
      `/api/journal/${entryId}`
    );
    expect(ownerResponse.ok()).toBeTruthy();

    const anonymousContext = await browser.newContext({
      baseURL: "http://localhost:3000",
    });
    const anonymousResponse = await anonymousContext.request.get(
      `/api/journal/${entryId}`
    );
    expect(anonymousResponse.status()).toBe(403);
    await anonymousContext.close();
  });

  test("signed-in user can finish a guided reflection into a metadata-rich editable journal entry", async ({
    page,
    browser,
  }) => {
    await registerAndOpenJournal(page);

    const starterPrompt = "How did your day feel from the inside?";
    const reflectionReply =
      "It felt fuller than I expected. I kept moving, but I only noticed how stretched I was once things got quiet.";
    const revisedTitle = "Quiet stretch at the end of the day";
    const revisedEntry =
      "It felt fuller than I expected. I kept moving, but I only noticed how stretched I was once things got quiet. By the end, I knew I needed more softness.";

    await page.getByRole("button", { name: starterPrompt }).click();

    await expect(page).toHaveURL(/\/chat\/[\w-]+$/);
    await expect(page.locator("[data-role='assistant']").first()).toBeVisible();
    await expect(page.getByTestId("model-selector")).toHaveCount(0);
    await expect(page.getByTestId("attachments-button")).toHaveCount(0);
    await expect(page.getByTestId("artifact")).toHaveCount(0);

    const chatUrl = page.url();
    const chatId = chatUrl.split("/").at(-1);
    expect(chatId).toBeTruthy();

    await page.getByTestId("multimodal-input").fill(reflectionReply);
    await page.getByTestId("send-button").click();

    await expect(page.locator("[data-role='assistant']").nth(1)).toBeVisible();
    await page.getByRole("button", { name: "Finish reflection" }).click();

    await expect(page).toHaveURL(/\/journal\/[\w-]+$/);
    const savedJournalUrl = page.url();
    const savedEntryId = savedJournalUrl.split("/").at(-1);
    expect(savedEntryId).toBeTruthy();
    await expect(page.getByText("Private journal entry")).toBeVisible();
    await expect(page.getByText(reflectionReply)).toBeVisible();
    await expect(page.getByTestId("entry-mood-label")).toBeVisible();
    await expect(page.getByTestId("entry-mood-label")).not.toHaveText(/^$/);
    await expect(page.getByTestId("entry-timestamp")).toBeVisible();
    await expect(
      page.getByRole("link", {
        name: /It felt fuller than I expected/i,
      })
    ).toBeVisible();

    await page.getByRole("button", { name: "Edit entry" }).click();
    await page.getByLabel("Entry title").fill(revisedTitle);
    await page.getByLabel("Journal entry").fill(revisedEntry);
    await page.getByRole("button", { name: "Save changes" }).click();

    await expect(
      page.getByRole("heading", { name: revisedTitle, exact: true })
    ).toBeVisible();
    await expect(page.getByText(revisedEntry)).toBeVisible();
    await expect(
      page.getByRole("link", { name: revisedTitle, exact: true })
    ).toBeVisible();

    const transcriptResponse = await page.context().request.get(
      `/api/messages?chatId=${chatId}`
    );
    expect(transcriptResponse.ok()).toBeTruthy();
    const transcriptBody = await transcriptResponse.json();
    expect(transcriptBody.messages).toEqual([]);

    const secondUser = generateRandomTestUser();
    const secondUserContext = await browser.newContext({
      baseURL: "http://localhost:3000",
    });
    const secondUserPage = await secondUserContext.newPage();

    await secondUserPage.goto("/register");
    await secondUserPage
      .getByPlaceholder("user@acme.com")
      .fill(secondUser.email);
    await secondUserPage.getByLabel("Password").fill(secondUser.password);
    await secondUserPage.getByRole("button", { name: "Sign up" }).click();
    await expect(secondUserPage).toHaveURL("/");

    const secondUserResponse = await secondUserContext.request.get(
      `/api/journal/${savedEntryId}`
    );
    expect(secondUserResponse.status()).toBe(403);
    await secondUserContext.close();
  });

  test("timeline keeps multiple same-day entries in reverse chronological order", async ({
    page,
  }) => {
    await registerAndOpenJournal(page);

    const firstEntry =
      "The morning felt a little brittle, but I stayed with it.";
    const secondEntry =
      "The evening softened everything enough for me to breathe again.";

    await page.getByRole("link", { name: "Write manually" }).click();
    await page.getByLabel("Journal entry").fill(firstEntry);
    await page.getByRole("button", { name: "Save entry" }).click();

    await page.getByRole("button", { name: "New entry" }).click();
    await page.getByLabel("Journal entry").fill(secondEntry);
    await page.getByRole("button", { name: "Save entry" }).click();

    const timelineLinks = page.locator("a[href^='/journal/']");
    await expect(timelineLinks.filter({ hasText: /evening softened/i })).toBeVisible();
    await expect(timelineLinks.filter({ hasText: /morning felt a little brittle/i })).toBeVisible();
    await expect(timelineLinks.nth(0)).toContainText(/evening softened/i);
    await expect(timelineLinks.nth(1)).toContainText(/morning felt a little brittle/i);
  });
});
