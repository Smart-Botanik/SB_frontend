import React from "react";

import { useParams } from "react-router-dom";

import { LockOutlined, UserOutlined, MailOutlined } from "@ant-design/icons";
import {
  Alert,
  Button,
  Col,
  Divider,
  Flex,
  Form,
  Input,
  Layout,
  Row,
  Space,
  Tabs,
  Typography,
} from "antd";

import type { ILoginForm, IRegistrationForm } from "@/interfaces";

import { APP_TITLE, requredFieldRule } from "@/core/constants";
import { EAuthForm } from "@/core/enums";
import { useAppRouter } from "@/core/hooks";

const { Title } = Typography;
const { Content } = Layout;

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
  const [form] = Form.useForm();

  const handleFinish = async (values: ILoginForm | IRegistrationForm) => {
    if (isRegistrationForm) {
      onRegistration(values as IRegistrationForm);
    }

    if (isAuthForm) {
      onLogin(values as ILoginForm);
    }
  };

  return (
    <Layout style={{ backgroundColor: "white", minHeight: "100vh" }}>
      <Content>
        <Row justify="center" align="middle" style={{ minHeight: "100vh" }}>
          <Col
            xs={22}
            sm={20}
            md={16}
            lg={12}
            xl={10}
            style={{ maxWidth: "400px", minWidth: "320px", width: "100%" }}
          >
            <Space direction="vertical" size="large" style={{ width: "100%" }}>
              <Title level={2} style={{ textAlign: "center", marginBottom: 0 }}>
                {APP_TITLE}
              </Title>
              <Tabs
                centered
                activeKey={formType}
                onChange={setAuthPage}
                items={[
                  {
                    key: EAuthForm.AUTHORIZATION,
                    label: "Авторизоваться",
                  },
                  {
                    key: EAuthForm.REGISTRATION,
                    label: "Регистрация",
                  },
                ]}
              />
              <Form
                form={form}
                onFinish={handleFinish}
                disabled={isLoading}
                layout="vertical"
                size="large"
              >
                {formType === EAuthForm.AUTHORIZATION && (
                  <>
                    <Form.Item name="identifier" rules={[requredFieldRule]}>
                      <Input
                        prefix={<UserOutlined className={"prefixIcon"} />}
                        placeholder="Введите username"
                      />
                    </Form.Item>
                    <Form.Item name="password" rules={[requredFieldRule]}>
                      <Input.Password
                        prefix={<LockOutlined className={"prefixIcon"} />}
                        placeholder="Пароль"
                      />
                    </Form.Item>
                    {loginErrorMessage && <Alert description={loginErrorMessage} type="error" />}
                    <Divider style={{ margin: "12px 0" }} />
                    <Flex justify="space-between" align="center" style={{ marginBottom: "16px" }}>
                      <span>У вас нет аккаунта?</span>
                      <Button type="link" onClick={goToRegistration}>
                        Зарегистрироваться
                      </Button>
                    </Flex>
                    <Button block type="primary" htmlType="submit">
                      Войти
                    </Button>
                  </>
                )}
                {formType === EAuthForm.REGISTRATION && (
                  <>
                    <Form.Item name="username" rules={[requredFieldRule]}>
                      <Input
                        prefix={<UserOutlined className={"prefixIcon"} />}
                        placeholder="Введите username"
                      />
                    </Form.Item>
                    <Form.Item name="email" rules={[requredFieldRule]}>
                      <Input
                        prefix={<MailOutlined className={"prefixIcon"} />}
                        placeholder="Введите email"
                      />
                    </Form.Item>
                    <Form.Item name="password" rules={[requredFieldRule]}>
                      <Input.Password
                        prefix={<LockOutlined className={"prefixIcon"} />}
                        placeholder="Пароль"
                      />
                    </Form.Item>
                    <Form.Item name="repeatedPassword" rules={[requredFieldRule]}>
                      <Input.Password
                        prefix={<LockOutlined className={"prefixIcon"} />}
                        placeholder="Пароль"
                      />
                    </Form.Item>
                    {registrationErrorMessage && (
                      <Alert description={registrationErrorMessage} type="error" />
                    )}
                    <Divider />
                    <Button block type="primary" htmlType="submit">
                      Регистрация
                    </Button>
                  </>
                )}
              </Form>
            </Space>
          </Col>
        </Row>
      </Content>
    </Layout>
  );
};




















