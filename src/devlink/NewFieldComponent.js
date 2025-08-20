"use client";
import React from "react";
import * as _Builtin from "./_Builtin";
import * as _utils from "./utils";
import _styles from "./NewFieldComponent.module.css";

export function NewFieldComponent({
  as: _Component = _Builtin.Block,
  customFields1Placeholder,
  customFields1Type,
  customFields1Title = "This is some text inside of a div block.",
}) {
  return (
    <_Component
      className={_utils.cx(_styles, "form_field-wrapper", "custom-flex")}
      tag="div"
    >
      <_Builtin.DOM
        className={_utils.cx(_styles, "form_input")}
        tag="input"
        maxlength="256"
        placeholder={customFields1Placeholder}
        type={customFields1Type}
        id="custom-field-1"
        name="custom-field-1"
        dir=""
      />
      <_Builtin.DOM
        className={_utils.cx(_styles, "form_input", "is-text-area", "hide")}
        tag="textarea"
        maxlength="10000"
        placeholder={customFields1Placeholder}
        type="text"
        id="custom-textarea-1"
        name="custom-textarea-1"
      />
      <_Builtin.Block
        className={_utils.cx(_styles, "custom-field-title-wrap")}
        tag="div"
      >
        <_Builtin.Block
          className={_utils.cx(_styles, "image-field-icon-wrap")}
          tag="div"
        >
          <_Builtin.HtmlEmbed
            className={_utils.cx(_styles, "image-field-icon")}
            value="%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22%20100%25%22%20height%3D%22%20100%25%22%20fill%3D%22none%22%20viewBox%3D%220%200%2015%2016%22%3E%0A%20%20%3Cpath%20stroke%3D%22currentColor%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%20d%3D%22M10.19%202.219H4.781c-1.883%200-3.063%201.333-3.063%203.22v5.092c0%201.888%201.175%203.221%203.063%203.221h5.404c1.89%200%203.066-1.333%203.066-3.22V5.44c.002-1.888-1.174-3.221-3.063-3.221Z%22%20clip-rule%3D%22evenodd%22%2F%3E%0A%20%20%3Cpath%20stroke%3D%22currentColor%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%20d%3D%22M6.69%205.99a1.153%201.153%200%201%201-2.307.001%201.153%201.153%200%200%201%202.306%200Z%22%20clip-rule%3D%22evenodd%22%2F%3E%0A%20%20%3Cpath%20stroke%3D%22currentColor%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%20d%3D%22M13.254%209.844c-.576-.593-1.686-1.793-2.892-1.793-1.207%200-1.903%202.646-3.063%202.646-1.16%200-2.215-1.196-3.145-.43-.93.767-1.81%202.334-1.81%202.334%22%2F%3E%0A%3C%2Fsvg%3E"
          />
        </_Builtin.Block>
        <_Builtin.Block
          className={_utils.cx(_styles, "form_field-label")}
          tag="div"
        >
          {customFields1Title}
        </_Builtin.Block>
      </_Builtin.Block>
      <_Builtin.Block
        className={_utils.cx(_styles, "image-field-wrap")}
        tag="div"
      >
        <_Builtin.Block className={_utils.cx(_styles, "image-field")} tag="div">
          <_Builtin.DOM
            tag="uc-config"
            ctx-name="custom-image-1"
            pubkey="bca21ce0d760bedba717"
            max-local-file-size-bytes="10000000"
            multiple="false"
            img-only="true"
            source-list="local, url, facebook, gphotos, instagram"
          />
          <_Builtin.DOM
            tag="uc-upload-ctx-provider"
            ctx-name="custom-image-1"
          />
          <_Builtin.DOM
            className={_utils.cx(_styles, "uploadcare-config", "uc-light")}
            tag="uc-file-uploader-regular"
            ctx-name="custom-image-1"
          >
            <_Builtin.DOM tag="uc-form-input" ctx-name="custom-image-1" />
          </_Builtin.DOM>
        </_Builtin.Block>
        <_Builtin.Block
          className={_utils.cx(_styles, "image-upload-validation")}
          tag="div"
        >
          <_Builtin.HtmlEmbed
            className={_utils.cx(_styles, "icon-embed-xsmall")}
            value="%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22100%25%22%20height%3D%22100%25%22%20viewBox%3D%220%200%2024%2024%22%20fill%3D%22none%22%20preserveAspectRatio%3D%22xMidYMid%20meet%22%20aria-hidden%3D%22true%22%20role%3D%22img%22%3E%0A%3Cpath%20d%3D%22M12.5%2021C12.18%2020.23%2012%2019.39%2012%2018.5C12%2018.33%2012%2018.17%2012.03%2018H5L8.5%2013.5L11%2016.5L14.5%2012L15.19%2012.92C16.16%2012.34%2017.29%2012%2018.5%2012C19.39%2012%2020.23%2012.18%2021%2012.5V5C21%204.47%2020.79%203.96%2020.41%203.59C20.04%203.21%2019.53%203%2019%203H5C3.9%203%203%203.9%203%205V19C3%2019.53%203.21%2020.04%203.59%2020.41C3.96%2020.79%204.47%2021%205%2021H12.5ZM17.75%2022L15%2019L16.16%2017.84L17.75%2019.43L21.34%2015.84L22.5%2017.25L17.75%2022Z%22%20fill%3D%22currentColor%22%2F%3E%0A%3C%2Fsvg%3E"
          />
        </_Builtin.Block>
      </_Builtin.Block>
    </_Component>
  );
}
