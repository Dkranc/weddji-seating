"use client";
import React from "react";
import * as _Builtin from "./_Builtin";
import * as _utils from "./utils";
import _styles from "./ImageField.module.css";

export function ImageField({
  as: _Component = _Builtin.Block,
  customFieldName = "custom-field-3",
}) {
  return (
    <_Component className={_utils.cx(_styles, "image-field")} tag="div">
      <_Builtin.DOM
        tag="uc-config"
        ctx-name={customFieldName}
        pubkey="bca21ce0d760bedba717"
        max-local-file-size-bytes="10000000"
        multiple="false"
        img-only="true"
        source-list="local, url, facebook, gphotos, instagram"
      />
      <_Builtin.DOM tag="uc-upload-ctx-provider" ctx-name={customFieldName} />
      <_Builtin.DOM
        className={_utils.cx(_styles, "uploadcare-config", "uc-light")}
        tag="uc-file-uploader-regular"
        ctx-name={customFieldName}
      >
        <_Builtin.DOM tag="uc-form-input" ctx-name={customFieldName} />
      </_Builtin.DOM>
    </_Component>
  );
}
