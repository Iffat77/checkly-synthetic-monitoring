# Playwright and profile monitoring with Checkly

Use this repo to manage your Playwright tests and profile API monitoring together with the Checkly CLI. Run checks on demand, then deploy them for scheduled monitoring.

## What it monitors

### Playwright checks

- **Checkout** follows the Automation Exercise guest checkout flow to the signup page (`tests/checkout.spec.ts`).
- **PokéAPI** verifies that Pikachu’s first form has type `electric` (`tests/pokeapi.spec.ts`).

Add a `*.spec.ts` file anywhere under `tests/`. On the next deployment, the Checkly CLI automatically adds it to the **Playwright checks** group.

### Profile API checks

The project uses the same function in `__checks__/profiles.check.ts` to create one API check for each profile in `profiles.json`. Each check sends a bearer-authenticated GET request and verifies HTTP 200, a matching JSON `name`, and a matching JSON `id`.

To add a check, append an entry to the `users` array in `profiles.json` with a unique numeric `id`, the expected `name`, and the endpoint’s HTTPS URL in `profile_url`. Keep the ID stable so edits update the same check.

### Failure emails

`__checks__/groups.check.ts` defines both groups and their shared email channel. Checkly emails `raccoon@checklyhq.com` after one failed monitoring run in either group.

## Set up

Use Node.js 22.13 or later, npm, and a Checkly account with permission to run and deploy checks. Run these commands from the repository root and confirm that `whoami` shows the account you intend to use.

```sh
npm ci
npx checkly login
npx checkly whoami
```

If you’re already signed in to a different account, switch with `npx checkly switch --account-id YOUR_ACCOUNT_ID`.

In the target Checkly account, open **Environment variables**, select the **Environment secrets** tab, and add `PROFILE_API_TOKEN`. Enter just the token value. The check adds the `Bearer` prefix automatically. Keep the token out of Git. [Checkly secret settings](https://www.checklyhq.com/docs/platform/variables/)

## Test and deploy

`checkly.config.ts` defines the project defaults and discovery patterns.

```sh
npx checkly test --list        # List checks discovered in this project
npx checkly test               # Run them on Checkly
npx checkly deploy --preview   # Review the proposed changes
```

After reviewing the preview, deploy and follow the CLI confirmation instructions.

```sh
npx checkly deploy
```
