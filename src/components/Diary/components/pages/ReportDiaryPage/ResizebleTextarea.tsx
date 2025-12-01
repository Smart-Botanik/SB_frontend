import React, { Ref, createRef, useEffect, useRef } from 'react';

import { Input } from 'antd';
import { TextAreaRef } from 'antd/es/input/TextArea';
import { TextAreaProps } from 'antd/lib/input';

interface IResizebleTextareaProps extends TextAreaProps {}

export const ResizebleTextarea: React.FC<IResizebleTextareaProps> = (props) => {
  const ref = useRef();

  useEffect(() => {
    console.log(ref.current);
  }, [ref]);

  return (
    <Input.TextArea
      ref={ref.current}
      style={
        {
          // height: ref.current.,
        }
      }
      {...props}
    />
  );
};
