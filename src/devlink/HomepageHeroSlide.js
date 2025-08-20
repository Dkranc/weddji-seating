"use client";
import React from "react";
import * as _Builtin from "./_Builtin";
import * as _interactions from "./interactions";
import * as _utils from "./utils";
import _styles from "./HomepageHeroSlide.module.css";

const _interactionsData = JSON.parse(
  '{"events":{"e-107":{"id":"e-107","name":"","animationType":"preset","eventTypeId":"MOUSE_OVER","action":{"id":"","actionTypeId":"GENERAL_START_ACTION","config":{"delay":0,"easing":"","duration":0,"actionListId":"a-27","affectedElements":{},"playInReverse":false,"autoStopEventId":"e-108"}},"mediaQueries":["main","medium","small","tiny"],"target":{"selector":".hp-mockup-wrap.desktop-mockup","originalId":"66a21162d5019dd47853f4d4|1b228606-587e-56e4-7ad9-80ac90d0259f","appliesTo":"CLASS"},"targets":[{"id":"66a21162d5019dd47853f4d4|1b228606-587e-56e4-7ad9-80ac90d0259f","appliesTo":"ELEMENT","styleBlockIds":[]}],"config":{"loop":false,"playInReverse":false,"scrollOffsetValue":null,"scrollOffsetUnit":null,"delay":null,"direction":null,"effectIn":null},"createdOn":1722070433118},"e-108":{"id":"e-108","name":"","animationType":"preset","eventTypeId":"MOUSE_OUT","action":{"id":"","actionTypeId":"GENERAL_START_ACTION","config":{"delay":0,"easing":"","duration":0,"actionListId":"a-31","affectedElements":{},"playInReverse":false,"autoStopEventId":"e-107"}},"mediaQueries":["main","medium","small","tiny"],"target":{"selector":".hp-mockup-wrap.desktop-mockup","originalId":"66a21162d5019dd47853f4d4|1b228606-587e-56e4-7ad9-80ac90d0259f","appliesTo":"CLASS"},"targets":[{"id":"66a21162d5019dd47853f4d4|1b228606-587e-56e4-7ad9-80ac90d0259f","appliesTo":"ELEMENT","styleBlockIds":[]}],"config":{"loop":false,"playInReverse":false,"scrollOffsetValue":null,"scrollOffsetUnit":null,"delay":null,"direction":null,"effectIn":null},"createdOn":1722070433118},"e-109":{"id":"e-109","name":"","animationType":"preset","eventTypeId":"MOUSE_OVER","action":{"id":"","actionTypeId":"GENERAL_START_ACTION","config":{"delay":0,"easing":"","duration":0,"actionListId":"a-27","affectedElements":{},"playInReverse":false,"autoStopEventId":"e-110"}},"mediaQueries":["main","medium","small","tiny"],"target":{"id":"eb172452-1bf8-282e-6770-05aa8c71a948","appliesTo":"ELEMENT","styleBlockIds":[]},"targets":[{"id":"eb172452-1bf8-282e-6770-05aa8c71a948","appliesTo":"ELEMENT","styleBlockIds":[]}],"config":{"loop":false,"playInReverse":false,"scrollOffsetValue":null,"scrollOffsetUnit":null,"delay":null,"direction":null,"effectIn":null},"createdOn":1722071375737},"e-110":{"id":"e-110","name":"","animationType":"preset","eventTypeId":"MOUSE_OUT","action":{"id":"","actionTypeId":"GENERAL_START_ACTION","config":{"delay":0,"easing":"","duration":0,"actionListId":"a-31","affectedElements":{},"playInReverse":false,"autoStopEventId":"e-109"}},"mediaQueries":["main","medium","small","tiny"],"target":{"id":"eb172452-1bf8-282e-6770-05aa8c71a948","appliesTo":"ELEMENT","styleBlockIds":[]},"targets":[{"id":"eb172452-1bf8-282e-6770-05aa8c71a948","appliesTo":"ELEMENT","styleBlockIds":[]}],"config":{"loop":false,"playInReverse":false,"scrollOffsetValue":null,"scrollOffsetUnit":null,"delay":null,"direction":null,"effectIn":null},"createdOn":1722071375737},"e-111":{"id":"e-111","name":"","animationType":"custom","eventTypeId":"MOUSE_OVER","action":{"id":"","actionTypeId":"GENERAL_START_ACTION","config":{"delay":0,"easing":"","duration":0,"actionListId":"a-27","affectedElements":{},"playInReverse":false,"autoStopEventId":"e-112"}},"mediaQueries":["main","medium","small","tiny"],"target":{"id":"eb172452-1bf8-282e-6770-05aa8c71a94c","appliesTo":"ELEMENT","styleBlockIds":[]},"targets":[{"id":"eb172452-1bf8-282e-6770-05aa8c71a94c","appliesTo":"ELEMENT","styleBlockIds":[]}],"config":{"loop":false,"playInReverse":false,"scrollOffsetValue":null,"scrollOffsetUnit":null,"delay":null,"direction":null,"effectIn":null},"createdOn":1722093693053},"e-112":{"id":"e-112","name":"","animationType":"custom","eventTypeId":"MOUSE_OUT","action":{"id":"","actionTypeId":"GENERAL_START_ACTION","config":{"delay":0,"easing":"","duration":0,"actionListId":"a-31","affectedElements":{},"playInReverse":false,"autoStopEventId":"e-111"}},"mediaQueries":["main","medium","small","tiny"],"target":{"id":"eb172452-1bf8-282e-6770-05aa8c71a94c","appliesTo":"ELEMENT","styleBlockIds":[]},"targets":[{"id":"eb172452-1bf8-282e-6770-05aa8c71a94c","appliesTo":"ELEMENT","styleBlockIds":[]}],"config":{"loop":false,"playInReverse":false,"scrollOffsetValue":null,"scrollOffsetUnit":null,"delay":null,"direction":null,"effectIn":null},"createdOn":1722093693054}},"actionLists":{"a-27":{"id":"a-27","title":"Homepage Mockup Hover on","actionItemGroups":[{"actionItems":[{"id":"a-27-n","actionTypeId":"TRANSFORM_MOVE","config":{"delay":0,"easing":"easeInOut","duration":6000,"target":{"useEventTarget":"CHILDREN","selector":".mocup-image","selectorGuids":["23131c15-a89c-0c72-5f86-6d852e43ed60"]},"yValue":-100,"xUnit":"PX","yUnit":"%","zUnit":"PX"}},{"id":"a-27-n-2","actionTypeId":"TRANSFORM_MOVE","config":{"delay":0,"easing":"easeInOut","duration":6000,"target":{"useEventTarget":"CHILDREN","selector":".mockup-offset","selectorGuids":["23131c15-a89c-0c72-5f86-6d852e43ed59"]},"yValue":100,"xUnit":"PX","yUnit":"%","zUnit":"PX"}}]}],"useFirstGroupAsInitialState":false,"createdOn":1718471841017},"a-31":{"id":"a-31","title":"Homepage Mockup Hover out","actionItemGroups":[{"actionItems":[{"id":"a-31-n","actionTypeId":"TRANSFORM_MOVE","config":{"delay":0,"easing":"easeOut","duration":2000,"target":{"useEventTarget":"CHILDREN","selector":".mocup-image","selectorGuids":["23131c15-a89c-0c72-5f86-6d852e43ed60"]},"yValue":0,"xUnit":"PX","yUnit":"%","zUnit":"PX"}},{"id":"a-31-n-2","actionTypeId":"TRANSFORM_MOVE","config":{"delay":0,"easing":"easeOut","duration":2000,"target":{"useEventTarget":"CHILDREN","selector":".mockup-offset","selectorGuids":["23131c15-a89c-0c72-5f86-6d852e43ed59"]},"yValue":0,"xUnit":"PX","yUnit":"%","zUnit":"PX"}}]}],"useFirstGroupAsInitialState":false,"createdOn":1718471841017}},"site":{"mediaQueries":[{"key":"main","min":992,"max":10000},{"key":"medium","min":768,"max":991},{"key":"small","min":480,"max":767},{"key":"tiny","min":0,"max":479}]}}'
);

export function HomepageHeroSlide({
  as: _Component = _Builtin.ListItem,
  mobile = "https://cdn.prod.website-files.com/668a3dd24cd68b3596880bd3/669f79b94dda21d358258e9f_Chava%20%26%20Shimon%20Mobile.avif",
  desktop = "https://cdn.prod.website-files.com/668a3dd24cd68b3596880bd3/669f79b84dda21d358258e55_Chava%20%26%20Shimon%20Desktop.avif",
}) {
  _interactions.useInteractions(_interactionsData, _styles);

  return (
    <_Component className={_utils.cx(_styles, "splide__slide", "hp-hero")}>
      <_Builtin.Block className={_utils.cx(_styles, "mockups-wrap")} tag="div">
        <_Builtin.Block
          className={_utils.cx(_styles, "hp-mockup-wrap", "desktop-mockup")}
          data-w-id="eb172452-1bf8-282e-6770-05aa8c71a948"
          tag="div"
        >
          <_Builtin.Block
            className={_utils.cx(_styles, "hp-mockup", "less-round")}
            tag="div"
          >
            <_Builtin.Block
              className={_utils.cx(_styles, "mockup-offset")}
              tag="div"
            >
              <_Builtin.Image
                className={_utils.cx(_styles, "mocup-image")}
                width="auto"
                height="auto"
                loading="lazy"
                alt=""
                src={desktop}
              />
            </_Builtin.Block>
          </_Builtin.Block>
        </_Builtin.Block>
        <_Builtin.Block
          className={_utils.cx(_styles, "hp-mockup-wrap", "mobile-mockup")}
          id={_utils.cx(
            _styles,
            "w-node-eb172452-1bf8-282e-6770-05aa8c71a94c-8c71a946"
          )}
          data-w-id="eb172452-1bf8-282e-6770-05aa8c71a94c"
          tag="div"
        >
          <_Builtin.Block
            className={_utils.cx(
              _styles,
              "hp-mockup",
              "mobile-mockup",
              "less-round"
            )}
            tag="div"
          >
            <_Builtin.Block
              className={_utils.cx(_styles, "mockup-offset")}
              tag="div"
            >
              <_Builtin.Image
                className={_utils.cx(_styles, "mocup-image")}
                width="auto"
                height="auto"
                loading="lazy"
                alt=""
                src={mobile}
              />
            </_Builtin.Block>
          </_Builtin.Block>
        </_Builtin.Block>
      </_Builtin.Block>
    </_Component>
  );
}
