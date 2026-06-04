import type { ILoggedUser } from "@/interfaces";

const LEGACY_REDUX_PERSIST_KEY = "persist:userReducer";
const AUTH_USER_STORAGE_KEY = "growing-app:auth:user";

export function loadPersistedUser(): ILoggedUser | null {
  try {
    const legacyRaw = localStorage.getItem(LEGACY_REDUX_PERSIST_KEY);
    if (legacyRaw) {
      const legacy = JSON.parse(legacyRaw) as { userData?: ILoggedUser | string | null };
      let userData: ILoggedUser | null = null;
      const rawUser = legacy?.userData;
      if (typeof rawUser === "string") {
        try {
          userData = JSON.parse(rawUser) as ILoggedUser;
        } catch {
          userData = null;
        }
      } else if (rawUser && typeof rawUser === "object") {
        userData = rawUser;
      }
      if (userData?.id) {
        return userData;
      }
    }

    const raw = localStorage.getItem(AUTH_USER_STORAGE_KEY);
    if (raw) {
      const user = JSON.parse(raw) as ILoggedUser;
      if (user?.id) {
        return user;
      }
    }
  } catch {
    return null;
  }

  return null;
}

export function persistUser(user: ILoggedUser | null): void {
  try {
    if (user?.id) {
      localStorage.setItem(AUTH_USER_STORAGE_KEY, JSON.stringify(user));
      return;
    }
    localStorage.removeItem(AUTH_USER_STORAGE_KEY);
  } catch {
    // ignore quota / private mode
  }
}
