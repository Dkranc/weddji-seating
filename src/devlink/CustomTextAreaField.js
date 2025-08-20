"use client";
import React from "react";
import * as _Builtin from "./_Builtin";
import * as _utils from "./utils";
import _styles from "./CustomTextAreaField.module.css";

export function CustomTextAreaField({
  as: _Component = _Builtin.DOM,
  placeholder,
  type,
  fieldName = "custom-field-",
}) {
  return (
    <_Component
      className={_utils.cx(_styles, "form_input", "is-text-area", "hide")}
      tag="textarea"
      maxlength="10000"
      placeholder={placeholder}
      type="text"
      id={fieldName}
      name={fieldName}
    />
  );
}
