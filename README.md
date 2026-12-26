> [!IMPORTANT]
> **Legacy Web Version — New Standalone App Available**
>
> This is an older web-based version of Zownload that requires running a server. A standalone application version (desktop, Android, and CLI) is now available and is **strongly recommended** over this version.
>
> Go to the new repository: [zownload_application](https://github.com/zahidzta/zownload_application)

<p align="center">
  <img src="./docs/zownload_banner.png" alt="Zownload Banner" width="100%"/>
</p>

# zownload

Zownload is a web application that allows you to extract, convert, and download media from hundreds of platforms.

<p align="center">
  <img src="./docs/zownload.gif" alt="Zownload Interface Preview" width="800"/>
</p>

## Features
- Analyze URLs to fetch available media formats and playlists.
- Download media directly in audio (MP3) or video (MP4) formats.

## Supported Platforms
Zownload is powered by `yt-dlp` under the hood, which means it supports hundreds of platforms out of the box. Some of the most popular include:
- **YouTube** (Videos, Shorts, Playlists)
- **Twitter / X**
- **Instagram** (Reels)
- **Facebook**
- **Pornhub**
- ...and many more!

## Requirements

- **To run the app**: [Docker] is the only requirement.
- **To develop locally**: [Node.js] (v20+) and [pnpm] are also required.

## Installation and use (Docker)

The easiest way to run Zownload is using Docker. You do not need Node.js installed on your machine for this.

1. **Clone the repository:**
   ```bash
   git clone https://github.com/zahidzta/zownload.git
   cd zownload
   ```

2. **First-time Run (Builds the images):**
   
   > The first time you run this command it will take a few minutes to build the images.

   ```bash
   docker compose up --build -d
   ```

3. **Subsequent Runs:**
   
   If you have already executed the previous command and just want to start the project again, use this faster command:

   ```bash
   docker compose up -d
   ```

- The **Frontend** will be available at `http://localhost:3000`
- The **Backend** will be available at `http://localhost:4000`

4. **Stopping the application:**
   
   To stop the background containers, use this command:

    ```bash
    docker compose stop
    ```
    *(To stop and completely remove the containers and network, you can use `docker compose down` instead).*

### Optional YouTube cookie authentication

If YouTube asks yt-dlp to sign in to confirm you are not a bot, you can give the backend a cookie file without changing the default Docker setup:

1. Create `.secrets/` and export your signed-in YouTube cookies to `.secrets/youtube-cookies.txt` with a trusted browser export tool. The file **must use Mozilla/Netscape cookies.txt format**.
2. Restrict access to the file where supported:

   ```bash
   chmod 600 .secrets/youtube-cookies.txt
   ```

3. Optionally point the override at another absolute host path:

   ```bash
   export YTDLP_COOKIES_HOST_FILE="$PWD/.secrets/youtube-cookies.txt"
   ```

4. Start Docker Compose with the opt-in override:

   ```bash
   docker compose -f docker-compose.yml -f docker-compose.cookies.yml up --build -d
   ```

The override mounts the file read-only and configures yt-dlp to read it inside the backend container. Cookie files are account credentials: never bake them into an image, commit them, or print their contents in logs. Rotate or delete the exported file when it is no longer needed.

Docker cannot normally use a host browser profile with `--cookies-from-browser`: browser profiles and their credential stores are outside the container and may depend on the host keyring. Export a Netscape-format cookie file instead of mounting the full browser profile.

## Remote Deployment

By default, the frontend expects the backend API at http://localhost:4000. If deploying to a remote host provide your backend URL during the build:
```toml
NEXT_PUBLIC_API_URL=https://your-api-domain.com
```

## Local Development Setup

If you want to modify the code or run the project outside of Docker:

1. **Install dependencies and setup workspace:**
   ```bash
   pnpm setup
   ```
2. **Start the development servers:**
   ```bash
   pnpm dev:frontend
   pnpm dev:backend
   ```

## Project Structure
- `/apps/frontend`: Next.js web interface.
- `/apps/backend`: Express.js API and WebSocket server for handling media downloads.
- `/packages/shared`: Shared TypeScript types across the workspace.

## Disclaimer

> This project was created solely for educational and research purposes regarding multimedia processing, streaming flows, and modern web architectures. It is not designed to infringe on copyright or promote the unauthorized distribution of content. The use of this tool is the sole responsibility of the end user, who must respect the platforms' terms of service and applicable intellectual property laws.
