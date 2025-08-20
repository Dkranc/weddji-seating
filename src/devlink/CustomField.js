"use client";
import React from "react";
import * as _Builtin from "./_Builtin";
import * as _utils from "./utils";
import _styles from "./CustomField.module.css";

export function CustomField({
  as: _Component = _Builtin.DOM,
  placeholder,
  type,
  fieldName = "custom-field-",
  dir,
  required = "false",
}) {
  return (
    <_Component
      className={_utils.cx(_styles, "form_input")}
      tag="input"
      maxlength="256"
      placeholder={placeholder}
      type={type}
      id={fieldName}
      name={fieldName}
      dir={dir}
      data-required={required}
    />
  );
}
