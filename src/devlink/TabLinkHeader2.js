"use client";
import React from "react";
import * as _Builtin from "./_Builtin";
import * as _utils from "./utils";
import _styles from "./TabLinkHeader2.module.css";

export function TabLinkHeader2({ as: _Component = _Builtin.Block }) {
  return (
    <_Component className={_utils.cx(_styles, "flex-center-h")} tag="div">
      <_Builtin.Image
        className={_utils.cx(_styles, "tab-icon")}
        width="auto"
        height="auto"
        loading="lazy"
        alt=""
        src="https://cdn.prod.website-files.com/668a3dd24cd68b3596880bd3/669f79ae4dda21d358258a01_icon-hero-tabs3.svg"
      />
      <_Builtin.Block className={_utils.cx(_styles, "tab-ttitle")} tag="div">
        {"מה תרצו לשתות?"}
      </_Builtin.Block>
    </_Component>
  );
}
