"use client";
import React from "react";
import * as _Builtin from "./_Builtin";
import * as _utils from "./utils";
import _styles from "./ButtonMain.module.css";

export function ButtonMain({
  as: _Component = _Builtin.Link,

  buttonLink = {
    href: "#",
  },

  text = "צור קשר",
  id,
}) {
  return (
    <_Component
      className={_utils.cx(_styles, "button", "goast")}
      button={true}
      id={id}
      block=""
      options={buttonLink}
    >
      {text}
    </_Component>
  );
}
