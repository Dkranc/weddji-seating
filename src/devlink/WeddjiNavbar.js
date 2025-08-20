"use client";
import React from "react";
import * as _Builtin from "./_Builtin";
import * as _utils from "./utils";
import _styles from "./WeddjiNavbar.module.css";

export function WeddjiNavbar({ as: _Component = _Builtin.Block }) {
  return (
    <_Component
      className={_utils.cx(_styles, "section", "header")}
      tag="header"
    >
      <_Builtin.Block
        className={_utils.cx(_styles, "container", "header")}
        tag="div"
      >
        <_Builtin.Block className={_utils.cx(_styles, "nav-content")} tag="div">
          <_Builtin.Link
            className={_utils.cx(_styles, "logo-link")}
            button={false}
            block="inline"
            options={{
              href: "#",
            }}
          >
            <_Builtin.Image
              className={_utils.cx(_styles, "full-image")}
              width="auto"
              height="auto"
              loading="lazy"
              alt=""
              src="https://cdn.prod.website-files.com/668a3dd24cd68b3596880bd3/669f79b04dda21d358258af6_weddji_beta_logo.svg"
            />
          </_Builtin.Link>
        </_Builtin.Block>
        <_Builtin.Block
          className={_utils.cx(_styles, "nav-links-wrap")}
          tag="div"
        >
          <_Builtin.Link
            className={_utils.cx(_styles, "text-size-regular")}
            button={false}
            block=""
            options={{
              href: "#",
            }}
          >
            {"בית"}
          </_Builtin.Link>
          <_Builtin.Link
            className={_utils.cx(_styles, "text-size-regular")}
            button={false}
            block=""
            options={{
              href: "#",
            }}
          >
            {"בלוג"}
          </_Builtin.Link>
        </_Builtin.Block>
        <_Builtin.Block
          className={_utils.cx(_styles, "header-button-group")}
          tag="div"
        >
          <_Builtin.Link
            className={_utils.cx(_styles, "header-button", "outline")}
            button={true}
            block=""
            options={{
              href: "#",
            }}
          >
            {"כניסה"}
          </_Builtin.Link>
          <_Builtin.Link
            className={_utils.cx(
              _styles,
              "header-button",
              "button-lp",
              "hide-mobile-landscape"
            )}
            button={true}
            block=""
            options={{
              href: "#",
            }}
          >
            {"בואו נתחיל"}
          </_Builtin.Link>
        </_Builtin.Block>
      </_Builtin.Block>
    </_Component>
  );
}
