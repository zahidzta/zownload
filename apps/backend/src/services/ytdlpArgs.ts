export function getYtDlpCookieArgs(): string[] {
    const cookiesFile = process.env.YTDLP_COOKIES_FILE?.trim()

    return cookiesFile ? ["--cookies", cookiesFile] : []
}
