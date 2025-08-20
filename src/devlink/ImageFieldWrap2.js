"use client";
import React from "react";
import * as _Builtin from "./_Builtin";
import { ImageField } from "./ImageField";
import * as _utils from "./utils";
import _styles from "./ImageFieldWrap2.module.css";

export function ImageFieldWrap2({
  as: _Component = _Builtin.Block,
  customFieldName = "custom-image-",
}) {
  return (
    <_Component className={_utils.cx(_styles, "image-field-wrap")} tag="div">
      <ImageField customFieldName="post-registration-image" />
      <_Builtin.Block
        className={_utils.cx(_styles, "image-upload-validation")}
        tag="div"
      >
        <_Builtin.HtmlEmbed
          className={_utils.cx(_styles, "icon-embed-xsmall")}
          value="%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22100%25%22%20height%3D%22100%25%22%20viewBox%3D%220%200%2024%2024%22%20fill%3D%22none%22%20preserveAspectRatio%3D%22xMidYMid%20meet%22%20aria-hidden%3D%22true%22%20role%3D%22img%22%3E%0A%3Cpath%20d%3D%22M12.5%2021C12.18%2020.23%2012%2019.39%2012%2018.5C12%2018.33%2012%2018.17%2012.03%2018H5L8.5%2013.5L11%2016.5L14.5%2012L15.19%2012.92C16.16%2012.34%2017.29%2012%2018.5%2012C19.39%2012%2020.23%2012.18%2021%2012.5V5C21%204.47%2020.79%203.96%2020.41%203.59C20.04%203.21%2019.53%203%2019%203H5C3.9%203%203%203.9%203%205V19C3%2019.53%203.21%2020.04%203.59%2020.41C3.96%2020.79%204.47%2021%205%2021H12.5ZM17.75%2022L15%2019L16.16%2017.84L17.75%2019.43L21.34%2015.84L22.5%2017.25L17.75%2022Z%22%20fill%3D%22currentColor%22%2F%3E%0A%3C%2Fsvg%3E"
        />
      </_Builtin.Block>
    </_Component>
  );
}
