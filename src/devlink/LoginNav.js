"use client";
import React from "react";
import * as _Builtin from "./_Builtin";
import * as _utils from "./utils";
import _styles from "./LoginNav.module.css";

export function LoginNav({ as: _Component = _Builtin.Block }) {
  return (
    <_Component className={_utils.cx(_styles, "login3_navbar")} tag="div">
      <_Builtin.NavbarBrand
        className={_utils.cx(_styles, "login3_logo-link")}
        options={{
          href: "#",
        }}
      >
        <_Builtin.Image
          className={_utils.cx(_styles, "image-full")}
          loading="lazy"
          width="auto"
          height="auto"
          alt=""
          src="https://cdn.prod.website-files.com/668a3dd24cd68b3596880bd3/668ad503160abcbd3345bbf1_Weddji%20Beta%20Logo.svg"
        />
      </_Builtin.NavbarBrand>
    </_Component>
  );
}
