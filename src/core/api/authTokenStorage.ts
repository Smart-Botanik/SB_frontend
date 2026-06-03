import { REFRESH_TOKEN_LOCAL_STORAGE_KEY } from "@/core/constants";
import type { ITokens } from "@/interfaces";

export function readStoredTokens(): ITokens {
  try {
    const raw = localStorage.getItem(REFRESH_TOKEN_LOCAL_STORAGE_KEY);
    if (!raw) {
      return { accessToken: "", refreshToken: "" };
    }
    const parsed = JSON.parse(raw) as Partial<ITokens>;
    return {
      accessToken: typeof parsed.accessToken === "string" ? parsed.accessToken : "",
      refreshToken: typeof parsed.refreshToken === "string" ? parsed.refreshToken : "",
    };
  } catch {
    return { accessToken: "", refreshToken: "" };
  }
}

export function readStoredAccessToken(): string {
  return readStoredTokens().accessToken.trim();
}
