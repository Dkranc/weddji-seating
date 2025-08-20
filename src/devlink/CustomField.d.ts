import * as React from "react";
import * as Types from "./types";

declare function CustomField(props: {
  as?: React.ElementType;
  placeholder?: Types.Builtin.Text;
  type?: Types.Builtin.Text;
  fieldName?: Types.Builtin.Text;
  dir?: Types.Builtin.Text;
  required?: Types.Builtin.Text;
}): React.JSX.Element;
