import assert from "node:assert/strict"
import { after, beforeEach, describe, test } from "node:test"
import { getYtDlpCookieArgs } from "./ytdlpArgs.js"

const originalCookiesFile = process.env.YTDLP_COOKIES_FILE

function setCookiesFile(value: string | undefined): void {
    if (value === undefined) {
        delete process.env.YTDLP_COOKIES_FILE
    } else {
        process.env.YTDLP_COOKIES_FILE = value
    }
}

describe("getYtDlpCookieArgs", () => {
    beforeEach(() => {
        setCookiesFile(undefined)
    })

    after(() => {
        setCookiesFile(originalCookiesFile)
    })

    test("returns no arguments when the variable is unset", () => {
        assert.deepEqual(getYtDlpCookieArgs(), [])
    })

    test("returns no arguments when the variable is empty", () => {
        setCookiesFile("")

        assert.deepEqual(getYtDlpCookieArgs(), [])
    })

    test("returns no arguments when the variable contains only whitespace", () => {
        setCookiesFile("  \t  ")

        assert.deepEqual(getYtDlpCookieArgs(), [])
    })

    test("returns the trimmed configured path", () => {
        setCookiesFile("  /run/secrets/ytdlp/cookies.txt  ")

        assert.deepEqual(getYtDlpCookieArgs(), ["--cookies", "/run/secrets/ytdlp/cookies.txt"])
    })

    test("reads the current environment value on every call", () => {
        setCookiesFile("/first/cookies.txt")
        assert.deepEqual(getYtDlpCookieArgs(), ["--cookies", "/first/cookies.txt"])

        setCookiesFile("/second/cookies.txt")
        assert.deepEqual(getYtDlpCookieArgs(), ["--cookies", "/second/cookies.txt"])

        setCookiesFile(undefined)
        assert.deepEqual(getYtDlpCookieArgs(), [])
    })
})
