"use client";
import React from "react";
import * as _Builtin from "./_Builtin";
import * as _utils from "./utils";
import _styles from "./TabLinkHeader3.module.css";

export function TabLinkHeader3({ as: _Component = _Builtin.Block }) {
  return (
    <_Component className={_utils.cx(_styles, "flex-center-h")} tag="div">
      <_Builtin.Image
        className={_utils.cx(_styles, "tab-icon")}
        width="auto"
        height="auto"
        loading="lazy"
        alt=""
        src="https://cdn.prod.website-files.com/668a3dd24cd68b3596880bd3/669f79ae4dda21d358258a25_icon-hero-tabs2.svg"
      />
      <_Builtin.Block className={_utils.cx(_styles, "tab-ttitle")} tag="div">
        {"העדפות אוכל"}
      </_Builtin.Block>
    </_Component>
  );
}
