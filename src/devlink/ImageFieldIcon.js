"use client";
import React from "react";
import * as _Builtin from "./_Builtin";
import * as _utils from "./utils";
import _styles from "./ImageFieldIcon.module.css";

export function ImageFieldIcon({ as: _Component = _Builtin.Block }) {
  return (
    <_Component
      className={_utils.cx(_styles, "image-field-icon-wrap")}
      tag="div"
    >
      <_Builtin.HtmlEmbed
        className={_utils.cx(_styles, "image-field-icon")}
        value="%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22%20100%25%22%20height%3D%22%20100%25%22%20fill%3D%22none%22%20viewBox%3D%220%200%2015%2016%22%3E%0A%20%20%3Cpath%20stroke%3D%22currentColor%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%20d%3D%22M10.19%202.219H4.781c-1.883%200-3.063%201.333-3.063%203.22v5.092c0%201.888%201.175%203.221%203.063%203.221h5.404c1.89%200%203.066-1.333%203.066-3.22V5.44c.002-1.888-1.174-3.221-3.063-3.221Z%22%20clip-rule%3D%22evenodd%22%2F%3E%0A%20%20%3Cpath%20stroke%3D%22currentColor%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%20d%3D%22M6.69%205.99a1.153%201.153%200%201%201-2.307.001%201.153%201.153%200%200%201%202.306%200Z%22%20clip-rule%3D%22evenodd%22%2F%3E%0A%20%20%3Cpath%20stroke%3D%22currentColor%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%20d%3D%22M13.254%209.844c-.576-.593-1.686-1.793-2.892-1.793-1.207%200-1.903%202.646-3.063%202.646-1.16%200-2.215-1.196-3.145-.43-.93.767-1.81%202.334-1.81%202.334%22%2F%3E%0A%3C%2Fsvg%3E"
      />
    </_Component>
  );
}
