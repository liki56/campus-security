import * as React from "react";

const Label = React.forwardRef((props, ref) => {
  const { className, ...rest } = props;

  return (
    <label
      ref={ref}
      className={`text-sm font-medium ${className || ""}`}
      {...rest}
    />
  );
});

Label.displayName = "Label";

export { Label };
