# YouTube Cookie Authentication

## Objective

Allow the containerized backend to authenticate yt-dlp requests with an optional, read-only Netscape cookie file so YouTube bot checks can be handled during both analysis and download.

## Problem

YouTube can reject unauthenticated yt-dlp requests with `Sign in to confirm you’re not a bot`. The backend currently has no way to pass cookies to either yt-dlp invocation path.

## Why

The failure prevents valid YouTube and YouTube Music URLs from being analyzed or downloaded when YouTube requires browser-authenticated session context.

## Scope

- Add one shared builder for optional yt-dlp authentication arguments.
- Apply the shared arguments to analysis and download commands.
- Add deterministic tests for configured and unconfigured cookie paths.
- Provide an opt-in Docker cookie-file mount and secure operating instructions.
- Exclude local cookie secrets from Git and Docker build context.

## Constraints

- Never bake cookies into an image, commit them, or log their contents.
- Preserve current behavior when no cookie file is configured.
- Use `--cookies`, not `--cookies-from-browser`, inside the container.
- Keep playlist URL semantics unchanged.

## Authorized scope

- `apps/backend/src/services/ytdlpArgs.ts`
- `apps/backend/src/services/ytdlpArgs.test.ts`
- `apps/backend/src/services/ytdlpService.ts`
- `apps/backend/src/services/downloadService.ts`
- `apps/backend/package.json`
- `pnpm-lock.yaml`
- `docker-compose.cookies.yml`
- `.gitignore`
- `.dockerignore`
- `README.md`
- `odd/tasks/youtube-cookie-auth.md`

## Tasks

- [x] **YTCA-1 — Add secure optional yt-dlp cookie authentication**
  - Route: delegated direct.
  - Trigger evidence: shared behavior changes span both analysis and download services plus tests and container documentation.
  - Acceptance criteria:
    - Both yt-dlp invocation paths receive `--cookies <path>` only when `YTDLP_COOKIES_FILE` is non-empty.
    - The cookie path remains an argument value and is never logged by new code.
    - Docker users can opt into a read-only cookie mount without changing the default startup path.
    - Local secret files are excluded from version control and Docker build context.
  - Checks:
    - Backend cookie-argument unit tests.
    - Backend typecheck.
    - Backend build.
    - `docker compose config` for default and cookie override configurations.
  - Evidence:
    - RED: `pnpm --filter backend test` failed with `ERR_MODULE_NOT_FOUND` before `ytdlpArgs.ts` existed.
    - GREEN: the same command passed all 5 cookie-argument tests before and after refactoring.
    - The first backend typecheck and build reached the workspace prerequisite failure `TS2307: Cannot find module '@zownload/shared'`; after `pnpm --filter @zownload/shared build`, both commands passed.
    - Both default and cookie-override Docker Compose configurations rendered successfully.
    - Work-unit commit: `f9e381462aa1e77544c56770196e037e641120ce` (`fix(backend): support yt-dlp cookie authentication`).
    - Native review assessment: high risk; review unavailable because committed-only STATUS required an intended-untracked selection but exposed no executable capture path for that selection.

## Delivery

- Strategy: `ask-on-risk`.
- Forecast: approximately 120 authored changed lines, excluding generated lockfile changes.
- Running authored changed lines: 201, excluding generated files.
- Reviewed boundary: branch point `1632068`.
- Slice boundaries: one work-unit commit for YTCA-1.

## Progress

- YTCA-1 implemented with shared runtime cookie arguments, deterministic tests, an opt-in read-only Docker mount, secret exclusions, and secure setup documentation.
- No YouTube URLs are normalized or altered.

## Next step

Configure a real local Netscape cookie export when authentication is needed, then retry the failing YouTube URL with the cookie Compose override. Native review remains pending until its intended-untracked selection block is resolved.
