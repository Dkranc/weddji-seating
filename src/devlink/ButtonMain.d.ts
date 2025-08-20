import * as React from "react";
import * as Types from "./types";

declare function ButtonMain(props: {
  as?: React.ElementType;
  buttonLink?: Types.Basic.Link;
  text?: React.ReactNode;
  id?: Types.Basic.IdTextInput;
}): React.JSX.Element;
