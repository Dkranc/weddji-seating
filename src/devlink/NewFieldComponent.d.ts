import * as React from "react";
import * as Types from "./types";

declare function NewFieldComponent(props: {
  as?: React.ElementType;
  customFields1Placeholder?: Types.Builtin.Text;
  customFields1Type?: Types.Builtin.Text;
  customFields1Title?: React.ReactNode;
}): React.JSX.Element;
