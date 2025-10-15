import React from "react";

import { useParams } from "react-router-dom";

import { LockOutlined, UserOutlined, MailOutlined } from "@ant-design/icons";
import {
  LoginForm,
  ProConfigProvider,
  ProFormText,
} from "@ant-design/pro-components";
import { Alert, Button, Divider, Tabs } from "antd";

import type { ILoginForm, IRegistrationForm } from "@/interfaces";

import { APP_TITLE, requredFieldRule } from "@/constants";
import { EAuthForm } from "@/enums";
import { useAppRouter } from "@/hooks";

interface ILoginPageProps {
  loginErrorMessage?: string;
  registrationErrorMessage?: string;
  isLoading?: boolean;

  onLogin: (loginForm: ILoginForm) => void;
  onRegistration: (registrationForm: IRegistrationForm) => void;
}

export const LoginPage: React.FC<ILoginPageProps> = ({
  loginErrorMessage,
  registrationErrorMessage,
  isLoading,
  onLogin,
  onRegistration,
}) => {
  const params = useParams();
  const { goToRegistration, setAuthPage } = useAppRouter();
  const formType = params.formType;
  const isAuthForm = formType === EAuthForm.AUTHORIZATION;
  const isRegistrationForm = formType === EAuthForm.REGISTRATION;

  return (
    <ProConfigProvider hashed={false}>
      <div style={{ backgroundColor: "white" }}>
        <LoginForm
          onFinish={async (values: ILoginForm | IRegistrationForm) => {
            if (isRegistrationForm) {
              onRegistration(values as IRegistrationForm);
            }

            if (isAuthForm) {
              onLogin(values as ILoginForm);
            }
          }}
          disabled={isLoading}
          title={APP_TITLE}
          submitter={{
            render: () => {
              return (
                <div>
                  {isAuthForm && (
                    <Button
                      key="next"
                      block
                      type="primary"
                      style={{
                        margin: "0 auto",
                      }}
                      htmlType="submit"
                    >
                      Войти
                    </Button>
                  )}
                  {isRegistrationForm && (
                    <Button
                      key="next"
                      block
                      type="primary"
                      style={{
                        margin: "0 auto",
                      }}
                      htmlType="submit"
                    >
                      Регистрация
                    </Button>
                  )}
                </div>
              );
            },
          }}
        >
          <Tabs
            style={{
              padding: "22px 0",
            }}
            centered
            activeKey={formType}
            onChange={setAuthPage}
          >
            <Tabs.TabPane key={EAuthForm.AUTHORIZATION} tab="Авторизоваться" />
            <Tabs.TabPane key={EAuthForm.REGISTRATION} tab="Регистрация" />
          </Tabs>
          {formType === EAuthForm.AUTHORIZATION && (
            <>
              <ProFormText
                name="identifier"
                fieldProps={{
                  size: "large",
                  prefix: <UserOutlined className={"prefixIcon"} />,
                }}
                placeholder="Введите username"
                rules={[requredFieldRule]}
              />
              <ProFormText.Password
                name="password"
                fieldProps={{
                  size: "large",
                  prefix: <LockOutlined className={"prefixIcon"} />,
                }}
                placeholder="Пароль"
                rules={[requredFieldRule]}
              />
              {loginErrorMessage && (
                <Alert description={loginErrorMessage} type="error" />
              )}
              <Divider
                style={{
                  margin: "12px 0",
                }}
              />
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  marginBottom: "16px",
                }}
              >
                У вас нет аккаунта?
                <Button type="link" onClick={goToRegistration}>
                  Зарегистрироваться
                </Button>
              </div>
            </>
          )}
          {formType === EAuthForm.REGISTRATION && (
            <>
              <ProFormText
                name="username"
                fieldProps={{
                  size: "large",
                  prefix: <UserOutlined className={"prefixIcon"} />,
                }}
                placeholder="Введите username"
                rules={[requredFieldRule]}
              />
              <ProFormText
                name="email"
                fieldProps={{
                  size: "large",
                  prefix: <MailOutlined className={"prefixIcon"} />,
                }}
                placeholder="Введите email"
                rules={[requredFieldRule]}
              />
              <ProFormText.Password
                name="password"
                fieldProps={{
                  size: "large",
                  prefix: <LockOutlined className={"prefixIcon"} />,
                }}
                placeholder="Пароль"
                rules={[requredFieldRule]}
              />
              <ProFormText.Password
                name="repeatedPassword"
                fieldProps={{
                  size: "large",
                  prefix: <LockOutlined className={"prefixIcon"} />,
                }}
                placeholder="Пароль"
                rules={[requredFieldRule]}
              />
              {registrationErrorMessage && (
                <Alert description={registrationErrorMessage} type="error" />
              )}
              <Divider />
            </>
          )}
        </LoginForm>
      </div>
    </ProConfigProvider>
  );
};
