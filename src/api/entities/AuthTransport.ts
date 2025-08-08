import type { InternalAxiosRequestConfig } from "axios";

import { HttpStatus } from "@/enums";
import {
  SIGN_IN_WITH_LOGIN,
  REFRESH_TOKEN_URL,
  REFRESH_TOKEN_LOCAL_STORAGE_KEY,
  GET_USER_BY_TOKEN_URL,
} from "@/urls";

import type {
  IAuthTransport,
  IHttpTransport,
  IHttpTransportOptions,
  ITokensResponse,
} from "../interfaces";
import type { ITokens, ILoginForm, ILoggedUser } from "@/interfaces";

interface IAuthTransportOptions {
  httpTransport: IHttpTransport;
  window: Window;
  token?: string | null;
  refreshToken?: string | null;
}

export class AuthTransport implements IAuthTransport {
  private token: string | null;
  private refreshToken: string | null;
  private window: Window;
  private onRefreshTokenSubscribers: { (...args: any): void }[] = [];
  public client: IHttpTransport;

  constructor({
    httpTransport,
    refreshToken,
    token,
    window,
  }: IAuthTransportOptions) {
    this.client = httpTransport;
    this.window = window;

    this.token = token || null;
    this.refreshToken = refreshToken || null;

    this.onInit();
  }

  getToken(): ITokens {
    return {
      accessToken: this.token || "",
      refreshToken: this.refreshToken || "",
    };
  }

  onRefreshToken(listener: () => void): () => void {
    this.onRefreshTokenSubscribers.push(listener);

    return () =>
      this.onRefreshTokenSubscribers.filter(
        (logoutListener) => logoutListener !== listener
      );
  }

  userByToken() {
    return this.get<ILoggedUser>(GET_USER_BY_TOKEN_URL);
  }

  updateToken(refreshToken: string): Promise<ITokensResponse> {
    return this.client.post<ITokensResponse, { refreshToken: string }>(
      REFRESH_TOKEN_URL,
      {
        refreshToken,
      }
    );
  }

  async login({ username, password }: ILoginForm): Promise<ITokensResponse> {
    const response = await this.client.post<ITokensResponse>(
      SIGN_IN_WITH_LOGIN,
      {
        username,
        password,
      }
    );

    return response;
  }

  logout() {
    this.clearToken();
  }

  setTokens(tokens: ITokens | null) {
    this.setToken(
      tokens || {
        accessToken: "",
        refreshToken: "",
      }
    );
  }

  post<R = any, D = Record<string, any>>(
    url: string,
    data?: D,
    config?: IHttpTransportOptions
  ): Promise<R> {
    return this.client.post<R, D>(url, data, config);
  }

  put<R = any, D = Record<string, any>>(
    url: string,
    data?: D,
    config?: IHttpTransportOptions
  ): Promise<R> {
    return this.client.put<R, D>(url, data, config);
  }

  patch<R = any, D = Record<string, any>>(
    url: string,
    data?: D,
    config?: IHttpTransportOptions
  ): Promise<R> {
    return this.client.patch<R, D>(url, data, config);
  }

  get<R = any>(url: string, config?: IHttpTransportOptions): Promise<R> {
    return this.client.get<R>(url, config);
  }

  delete<R = any>(url: string, config?: IHttpTransportOptions): Promise<R> {
    return this.client.delete(url, config);
  }

  private getAuthorizationHeader(): string {
    return `Bearer ${this.token}`;
  }

  private async onInit() {
    this.addAuthRequestMiddleware();
    this.addAuthResponseMiddleware();

    const keyString = this.window.localStorage.getItem(
      REFRESH_TOKEN_LOCAL_STORAGE_KEY
    );
    const tokens = keyString && JSON.parse(keyString);

    if (keyString && tokens.accessToken && tokens.refreshToken) {
      this.setToken(tokens);
    }
  }

  private notifyRefreshTokenSubscribers() {
    this.onRefreshTokenSubscribers.forEach((subscriber) => subscriber());
  }

  private addAuthRequestMiddleware(): void {
    this.client.requestMiddleware(
      (config: InternalAxiosRequestConfig) => {
        if (!this.token) {
          return config;
        }
        return this.subscribeConfig(config) as InternalAxiosRequestConfig;
      },
      (e) => Promise.reject(e)
    );
  }

  private addAuthResponseMiddleware(): void {
    this.client.responseMiddleware(
      (r) => r,
      async (error) => {
        if (
          !this.refreshToken ||
          error.response.status !== HttpStatus.UNAUTHORIZED ||
          error.config.retry
        ) {
          throw error;
        }

        try {
          const { refreshToken, accessToken } = await this.updateToken(
            this.refreshToken
          );

          this.setToken({ refreshToken, accessToken });
        } catch (e) {
          this.setToken();
        } finally {
          this.notifyRefreshTokenSubscribers();
        }

        const newRequest = {
          ...error.config,
          retry: true,
        };

        return this.client.makeRequest(newRequest);
      }
    );
  }

  private subscribeConfig(
    config?: IHttpTransportOptions
  ): IHttpTransportOptions {
    const newConfig = config || { headers: {} };

    return {
      ...newConfig,
      headers: {
        ...newConfig.headers,
        Authorization: this.getAuthorizationHeader(),
      },
    };
  }

  private clearToken(): void {
    this.token = null;
    this.refreshToken = null;
    this.notifyRefreshTokenSubscribers();
    localStorage.removeItem(REFRESH_TOKEN_LOCAL_STORAGE_KEY);
  }

  private setToken(
    { accessToken, refreshToken }: ITokens = {
      accessToken: "",
      refreshToken: "",
    }
  ): void {
    this.token = accessToken;
    this.refreshToken = refreshToken;

    this.notifyRefreshTokenSubscribers();
    localStorage.setItem(
      REFRESH_TOKEN_LOCAL_STORAGE_KEY,
      JSON.stringify({
        accessToken,
        refreshToken,
      })
    );
  }
}
