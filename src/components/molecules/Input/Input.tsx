import { red } from "@ant-design/colors";

import { Input as AntdInput, type InputProps, Typography } from "antd";

interface IInputProps extends InputProps {
  error?: string | boolean;
}

export const Input: React.FC<IInputProps> = ({ error, ...props }) => {
  if (error) {
    return (
      <div>
        <AntdInput
          status={error ? "error" : ""}
          style={{
            color: red[5],
          }}
          {...props}
        />

        <Typography
          style={{
            color: red[5],
          }}
        >
          {error}
        </Typography>
      </div>
    );
  }

  return <AntdInput {...props} />;
};
