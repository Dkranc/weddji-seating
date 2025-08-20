"use client";
import React from "react";
import * as _Builtin from "./_Builtin";
import { ImageField } from "./ImageField";
import * as _utils from "./utils";
import _styles from "./ImageFieldWrap.module.css";

export function ImageFieldWrap({
  as: _Component = _Builtin.Block,
  customFieldName = "custom-image-",
}) {
  return (
    <_Component className={_utils.cx(_styles, "image-field-wrap")} tag="div">
      <ImageField customFieldName={customFieldName} />
      <_Builtin.Block
        className={_utils.cx(_styles, "image-upload-validation")}
        tag="div"
      >
        <_Builtin.Image
          className={_utils.cx(_styles, "image-14")}
          loading="lazy"
          width="auto"
          height="auto"
          alt=""
          src="https://d3e54v103j8qbb.cloudfront.net/plugins/Basic/assets/placeholder.60f9b1840c.svg"
        />
      </_Builtin.Block>
    </_Component>
  );
}
