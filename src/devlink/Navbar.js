"use client";
import React from "react";
import * as _Builtin from "./_Builtin";
import * as _interactions from "./interactions";
import { LogoutBtn } from "./LogoutBtn";
import * as _utils from "./utils";
import _styles from "./Navbar.module.css";

const _interactionsData = JSON.parse(
  '{"events":{"e-123":{"id":"e-123","name":"","animationType":"custom","eventTypeId":"MOUSE_CLICK","action":{"id":"","actionTypeId":"GENERAL_START_ACTION","config":{"delay":0,"easing":"","duration":0,"actionListId":"a-38","affectedElements":{},"playInReverse":false,"autoStopEventId":"e-124"}},"mediaQueries":["medium","small","tiny"],"target":{"id":"3aa125ce-edf6-333a-b2b2-9e2cceb6c035","appliesTo":"ELEMENT","styleBlockIds":[]},"targets":[{"id":"3aa125ce-edf6-333a-b2b2-9e2cceb6c035","appliesTo":"ELEMENT","styleBlockIds":[]}],"config":{"loop":false,"playInReverse":false,"scrollOffsetValue":null,"scrollOffsetUnit":null,"delay":null,"direction":null,"effectIn":null},"createdOn":1722116091229},"e-124":{"id":"e-124","name":"","animationType":"custom","eventTypeId":"MOUSE_SECOND_CLICK","action":{"id":"","actionTypeId":"GENERAL_START_ACTION","config":{"delay":0,"easing":"","duration":0,"actionListId":"a-39","affectedElements":{},"playInReverse":false,"autoStopEventId":"e-123"}},"mediaQueries":["medium","small","tiny"],"target":{"id":"3aa125ce-edf6-333a-b2b2-9e2cceb6c035","appliesTo":"ELEMENT","styleBlockIds":[]},"targets":[{"id":"3aa125ce-edf6-333a-b2b2-9e2cceb6c035","appliesTo":"ELEMENT","styleBlockIds":[]}],"config":{"loop":false,"playInReverse":false,"scrollOffsetValue":null,"scrollOffsetUnit":null,"delay":null,"direction":null,"effectIn":null},"createdOn":1722116091230}},"actionLists":{"a-38":{"id":"a-38","title":"Open Menu Mobile","actionItemGroups":[{"actionItems":[{"id":"a-38-n","actionTypeId":"TRANSFORM_MOVE","config":{"delay":0,"easing":"","duration":500,"target":{"useEventTarget":"SIBLINGS","selector":".nav-md-menu","selectorGuids":["b2c07ab6-67fd-c37c-41ec-93946fe563bb"]},"yValue":-100,"xUnit":"PX","yUnit":"%","zUnit":"PX"}},{"id":"a-38-n-3","actionTypeId":"PLUGIN_LOTTIE","config":{"delay":0,"easing":"","duration":500,"target":{"useEventTarget":"CHILDREN","selector":".lottie-animation-10","selectorGuids":["5dce3817-db5b-2630-51e0-578816dd9c70"]},"value":11}}]},{"actionItems":[{"id":"a-38-n-2","actionTypeId":"TRANSFORM_MOVE","config":{"delay":0,"easing":"outExpo","duration":500,"target":{"useEventTarget":"SIBLINGS","selector":".nav-md-menu","selectorGuids":["b2c07ab6-67fd-c37c-41ec-93946fe563bb"]},"yValue":0,"xUnit":"PX","yUnit":"%","zUnit":"PX"}},{"id":"a-38-n-4","actionTypeId":"PLUGIN_LOTTIE","config":{"delay":0,"easing":"easeOut","duration":750,"target":{"useEventTarget":"CHILDREN","selector":".lottie-animation-10","selectorGuids":["5dce3817-db5b-2630-51e0-578816dd9c70"]},"value":40}}]}],"useFirstGroupAsInitialState":true,"createdOn":1722116093708},"a-39":{"id":"a-39","title":"Close Menu Mobile","actionItemGroups":[{"actionItems":[{"id":"a-39-n-2","actionTypeId":"TRANSFORM_MOVE","config":{"delay":0,"easing":"outExpo","duration":500,"target":{"useEventTarget":"SIBLINGS","selector":".nav-md-menu","selectorGuids":["b2c07ab6-67fd-c37c-41ec-93946fe563bb"]},"yValue":-100,"xUnit":"PX","yUnit":"%","zUnit":"PX"}},{"id":"a-39-n-3","actionTypeId":"PLUGIN_LOTTIE","config":{"delay":0,"easing":"easeOut","duration":500,"target":{"useEventTarget":"CHILDREN","selector":".lottie-animation-10","selectorGuids":["5dce3817-db5b-2630-51e0-578816dd9c70"]},"value":11}}]}],"useFirstGroupAsInitialState":false,"createdOn":1722116093708}},"site":{"mediaQueries":[{"key":"main","min":992,"max":10000},{"key":"medium","min":768,"max":991},{"key":"small","min":480,"max":767},{"key":"tiny","min":0,"max":479}]}}'
);

export function Navbar({
  as: _Component = _Builtin.Section,

  editLink = {
    href: "#",
  },
}) {
  _interactions.useInteractions(_interactionsData, _styles);

  return (
    <_Component
      className={_utils.cx(_styles, "section-nav")}
      grid={{
        type: "section",
      }}
      tag="nav"
    >
      <_Builtin.Block
        className={_utils.cx(_styles, "nav-md-menu-wrap")}
        tag="div"
      >
        <_Builtin.Block className={_utils.cx(_styles, "nav_top-bar")} tag="div">
          <_Builtin.Link
            className={_utils.cx(_styles, "nav_logo-wrap")}
            button={false}
            block="inline"
            options={{
              href: "#",
            }}
          >
            <_Builtin.Image
              className={_utils.cx(_styles, "logo")}
              width="auto"
              height="auto"
              loading="lazy"
              alt=""
              src="https://cdn.prod.website-files.com/668a3dd24cd68b3596880bd3/6694b8fd0594e4cb047a006d_Weddji%20Icon.svg"
            />
          </_Builtin.Link>
          <_Builtin.Block
            className={_utils.cx(_styles, "nav-md-menu")}
            tag="div"
          >
            <_Builtin.Link
              className={_utils.cx(_styles, "nav_menu")}
              button={false}
              block="inline"
              options={{
                href: "#",
              }}
            >
              <_Builtin.Block
                className={_utils.cx(_styles, "nav_menu-icon-wrap")}
                tag="div"
              >
                <_Builtin.HtmlEmbed
                  className={_utils.cx(_styles, "nav_menu-icon-embed")}
                  value="%3Csvg%20width%3D%2218%22%20height%3D%2217%22%20viewBox%3D%220%200%2018%2017%22%20fill%3D%22none%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%3E%0A%3Cpath%20d%3D%22M17.2154%207.60013L9.58767%200.64973C9.25286%200.34461%208.74798%200.344643%208.41331%200.649697L0.785498%207.60016C0.517301%207.84455%200.42871%208.22109%200.559737%208.55942C0.690797%208.89775%201.0099%209.11633%201.37273%209.11633H2.59102V16.0801C2.59102%2016.3562%202.81489%2016.5801%203.09099%2016.5801H7.27196C7.54806%2016.5801%207.77192%2016.3562%207.77192%2016.0801V11.8519H10.2292V16.0801C10.2292%2016.3562%2010.453%2016.5801%2010.7291%2016.5801H14.9099C15.186%2016.5801%2015.4099%2016.3563%2015.4099%2016.0801V9.11633H16.6284C16.9912%209.11633%2017.3103%208.89771%2017.4414%208.55942C17.5722%208.22106%2017.4836%207.84455%2017.2154%207.60013Z%22%20fill%3D%22white%22%2F%3E%0A%3C%2Fsvg%3E"
                />
                <_Builtin.Block
                  className={_utils.cx(_styles, "nav_menu-icon-bg", "yellow")}
                  tag="div"
                />
              </_Builtin.Block>
              <_Builtin.Block
                className={_utils.cx(_styles, "nav_menu-text")}
                tag="div"
              >
                {"בית"}
              </_Builtin.Block>
            </_Builtin.Link>
            <_Builtin.Block tag="div">
              <_Builtin.Link
                className={_utils.cx(_styles, "nav_menu")}
                button={false}
                id="edit-link"
                block="inline"
                options={{
                  href: "#",
                }}
              >
                <_Builtin.Block
                  className={_utils.cx(
                    _styles,
                    "nav_menu-icon-wrap",
                    "bg-blue-light"
                  )}
                  tag="div"
                >
                  <_Builtin.HtmlEmbed
                    className={_utils.cx(_styles, "nav_menu-icon-embed")}
                    value="%3Csvg%20width%3D%2216%22%20height%3D%2221%22%20viewBox%3D%220%200%2016%2021%22%20fill%3D%22none%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%3E%0A%3Cpath%20d%3D%22M8.53907%209.12667L12.0282%205.63833L15.3616%208.97167L11.8732%2012.4608L8.53907%209.12667ZM7.36073%2010.305L0.694066%2016.9717C0.364499%2017.3014%200.140078%2017.7214%200.0491691%2018.1786C-0.0417397%2018.6358%200.0049455%2019.1097%200.183323%2019.5404C0.361701%2019.9711%200.663764%2020.3393%201.05133%2020.5983C1.43889%2020.8574%201.89456%2020.9957%202.36073%2020.9958C2.67045%2020.9968%202.97727%2020.9362%203.26338%2020.8176C3.54949%2020.699%203.80919%2020.5248%204.0274%2020.305L10.6941%2013.6383L7.36073%2010.305ZM3.55573%204.44833L4.66657%206.66667L5.7774%204.44417L7.9999%203.33333L5.7774%202.2225L4.66657%200L3.55573%202.2225L1.33323%203.33333L3.55573%204.44833Z%22%20fill%3D%22white%22%2F%3E%0A%3C%2Fsvg%3E"
                  />
                  <_Builtin.Block
                    className={_utils.cx(_styles, "nav_menu-icon-bg", "blue")}
                    tag="div"
                  />
                </_Builtin.Block>
                <_Builtin.Block
                  className={_utils.cx(_styles, "nav_menu-text")}
                  tag="div"
                >
                  {"עריכה"}
                </_Builtin.Block>
              </_Builtin.Link>
              <_Builtin.HtmlEmbed
                className={_utils.cx(_styles, "edit-link-js")}
                value="%3Cscript%3E%0Aasync%20function%20setTemplateLink()%20%7B%0A%20%20await%20supaClient.auth.getUser().then((%7B%20data%20%7D)%20%3D%3E%20%7B%0A%20%20%20%20%20if%20(data.user%20%26%26%20data.user.user_metadata.invitationId%20%26%26%20data.user.user_metadata.templateName)%20%7B%0A%20%20%20%20%20%20document.getElementById('edit-link').href%20%3D%20%60%2Fedit%2F%24%7Bdata.user.user_metadata.templateName%7D%60%3B%0A%20%20%20%20%20%7D%20else%20%7B%0A%20%20%20%20%20%09document.getElementById('edit-link').href%20%3D%20'%2Fchoose-template'%3B%0A%20%20%20%20%20%7D%0A%20%20%7D)%3B%0A%20%20%0A%20%20if%20(window.location.pathname.split('%2F')%5B1%5D%20%3D%3D%20'edit')%20%7B%0A%20%20%09document.getElementById('edit-link').classList.add('w--current')%3B%0A%20%20%7D%0A%7D%0AsetTemplateLink()%3B%0A%3C%2Fscript%3E"
              />
            </_Builtin.Block>
            <_Builtin.Link
              className={_utils.cx(_styles, "nav_menu")}
              button={false}
              block="inline"
              options={{
                href: "#",
              }}
            >
              <_Builtin.Block
                className={_utils.cx(
                  _styles,
                  "nav_menu-icon-wrap",
                  "bg-dark-blue"
                )}
                tag="div"
              >
                <_Builtin.HtmlEmbed
                  className={_utils.cx(_styles, "nav_menu-icon-embed")}
                  value="%3Csvg%20width%3D%2218%22%20height%3D%2226%22%20viewBox%3D%220%200%2018%2026%22%20fill%3D%22none%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%3E%0A%3Cpath%20d%3D%22M2.99832%202.20798L3.38878%201.49465L4.10252%201.10419L3.38878%200.713741L2.99832%200L2.60827%200.713741L1.89453%201.10419L2.60827%201.49465L2.99832%202.20798Z%22%20fill%3D%22white%22%2F%3E%0A%3Cpath%20d%3D%22M0.984531%204.25853L1.24996%203.7734L1.73509%203.50797L1.24996%203.24295L0.984531%202.75781L0.719508%203.24295L0.234375%203.50797L0.719508%203.7734L0.984531%204.25853Z%22%20fill%3D%22white%22%2F%3E%0A%3Cpath%20d%3D%22M14.702%2016.911L12.9144%2018.0557L12.5353%2016.3164C12.5279%2016.2834%2012.5241%2016.2498%2012.5241%2016.216L12.5427%2012.2543C12.5425%2012.1411%2012.5841%2012.0318%2012.6596%2011.9474C12.735%2011.863%2012.839%2011.8095%2012.9515%2011.7971L16.2756%2011.4887C16.4662%2011.4642%2016.6488%2011.3971%2016.8098%2011.2923C16.9708%2011.1876%2017.1062%2011.0479%2017.2058%2010.8836C17.3055%2010.7193%2017.3668%2010.5347%2017.3853%2010.3435C17.4037%2010.1523%2017.3789%209.95937%2017.3125%209.77908L15.9114%206.02543C15.7972%205.72951%2015.5713%205.49032%2015.2823%205.3594C14.9934%205.22848%2014.6646%205.2163%2014.3668%205.32549C14.069%205.43468%2013.826%205.65649%2013.6902%205.94314C13.5543%206.22979%2013.5366%206.55833%2013.6407%206.85796L14.488%209.20675L11.8663%209.47061C11.8155%209.47743%2011.7638%209.47491%2011.7139%209.46317L8.62552%208.75706C8.56069%208.74474%208.50036%208.71521%208.45085%208.67157C8.07548%208.3371%207.18356%207.34478%207.0163%205.32301C6.95009%204.97043%206.74809%204.65794%206.45377%204.45281C6.15945%204.24769%205.79636%204.16634%205.44266%204.22627C5.08895%204.2862%204.77292%204.48262%204.5626%204.77324C4.35228%205.06387%204.26449%205.42546%204.31812%205.78017C4.54854%207.11066%205.19893%209.5747%206.98656%2011.1691C7.10168%2011.2706%207.19424%2011.3952%207.25825%2011.5348C7.32226%2011.6743%207.35631%2011.8258%207.3582%2011.9793V15.6437C6.98658%2017.2332%205.52344%2020.8851%208.17213%2024.5522C8.30387%2024.6983%208.46502%2024.8149%208.645%2024.8943C8.82498%2024.9737%209.01973%2025.0141%209.21645%2025.013C9.47128%2025.0111%209.72116%2024.9424%209.94118%2024.8138C10.1612%2024.6852%2010.3437%2024.5012%2010.4704%2024.2801C10.5971%2024.059%2010.6636%2023.8085%2010.6634%2023.5537C10.6631%2023.2988%2010.596%2023.0485%2010.4688%2022.8277C9.85567%2021.8242%208.93399%2019.8285%209.61411%2017.6878L9.69958%2017.5057C9.7286%2017.4462%209.77566%2017.3975%209.83404%2017.3664C9.89242%2017.3353%209.95914%2017.3234%2010.0247%2017.3325C10.0902%2017.3415%2010.1512%2017.3711%2010.1989%2017.4168C10.2467%2017.4626%2010.2787%2017.5223%2010.2905%2017.5874L10.7328%2020.189C10.7774%2020.4328%2010.8779%2020.6631%2011.0264%2020.8616C11.2636%2021.1768%2011.6119%2021.3899%2012.0005%2021.4575C12.3891%2021.5252%2012.789%2021.4423%2013.1187%2021.2259L16.1923%2019.2078C16.4898%2019.0071%2016.6967%2018.6976%2016.7684%2018.3459C16.84%2017.9942%2016.7707%2017.6285%2016.5753%2017.3274C16.3799%2017.0263%2016.0742%2016.814%2015.7238%2016.7361C15.3734%2016.6582%2015.0065%2016.721%2014.702%2016.911Z%22%20fill%3D%22white%22%2F%3E%0A%3Cpath%20d%3D%22M10.277%208.60179C10.6945%208.60179%2011.1026%208.47798%2011.4498%208.24603C11.7969%208.01407%2012.0675%207.68438%2012.2272%207.29865C12.387%206.91292%2012.4288%206.48848%2012.3474%206.07899C12.2659%205.66951%2012.0649%205.29337%2011.7696%204.99815C11.4744%204.70293%2011.0983%204.50189%2010.6888%204.42044C10.2793%204.33899%209.85484%204.3808%209.46912%204.54058C9.08339%204.70036%208.75371%204.97093%208.52176%205.31808C8.28981%205.66523%208.16601%206.07337%208.16602%206.49087C8.16691%207.05046%208.3896%207.58687%208.78529%207.98255C9.18098%208.37823%209.71739%208.60091%2010.277%208.60179Z%22%20fill%3D%22white%22%2F%3E%0A%3C%2Fsvg%3E"
                />
                <_Builtin.Block
                  className={_utils.cx(_styles, "nav_menu-icon-bg", "green")}
                  tag="div"
                />
              </_Builtin.Block>
              <_Builtin.Block
                className={_utils.cx(_styles, "nav_menu-text")}
                tag="div"
              >
                {" אורחים"}
              </_Builtin.Block>
            </_Builtin.Link>
            <_Builtin.Block
              className={_utils.cx(
                _styles,
                "mobile-menu-footer",
                "margin-top",
                "margin-large"
              )}
              tag="div"
            >
              <_Builtin.Block
                className={_utils.cx(_styles, "divider-simple")}
                tag="div"
              />
              <_Builtin.Link
                className={_utils.cx(_styles, "nav_menu", "chat")}
                button={false}
                block="inline"
                options={{
                  href: "#",
                }}
              >
                <_Builtin.Block
                  className={_utils.cx(
                    _styles,
                    "nav_menu-icon-wrap",
                    "bg-dark-blue"
                  )}
                  tag="div"
                >
                  <_Builtin.HtmlEmbed
                    className={_utils.cx(_styles, "nav_menu-icon-embed")}
                    value="%3Csvg%20width%3D%22100%25%22%20height%3D%22100%25%22%20viewBox%3D%220%200%2014%2014%22%20fill%3D%22none%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%3E%0A%3Cpath%20d%3D%22M0.609633%2013.9841C0.459232%2013.9841%200.312542%2013.9245%200.203808%2013.8146C0.0605421%2013.6696%200.00517629%2013.4593%200.0591151%2013.2624L0.900732%2010.1887C0.370762%209.19043%200.0919348%208.06999%200.0922202%206.93356C0.0936472%203.11047%203.20469%200%207.02693%200C8.8814%200.000570781%2010.6237%200.722894%2011.9325%202.03369C13.2416%203.34421%2013.9619%205.08652%2013.9613%206.93927C13.9599%2010.7629%2010.8492%2013.8737%207.02664%2013.8737C5.94501%2013.8734%204.87451%2013.6191%203.91417%2013.1365L0.754326%2013.9653C0.706666%2013.9781%200.657864%2013.9841%200.609633%2013.9841ZM3.98324%2011.9576C4.07799%2011.9576%204.17216%2011.9813%204.25664%2012.0272C5.10168%2012.4881%206.0586%2012.7318%207.02464%2012.7321C10.2202%2012.7321%2012.8186%2010.1334%2012.8201%206.9387C12.8206%205.39074%2012.2188%203.93525%2011.1251%202.84049C10.0315%201.74545%208.57603%201.14213%207.02693%201.14156C3.83398%201.14156%201.23549%203.74004%201.23407%206.93442C1.23378%207.95184%201.50119%208.95356%202.00719%209.83028C2.08339%209.96242%202.10337%2010.1194%202.06341%2010.2664L1.42157%2012.6103L3.83883%2011.9761C3.88592%2011.9639%203.93472%2011.9576%203.98324%2011.9576Z%22%20fill%3D%22black%22%2F%3E%0A%3Cpath%20d%3D%22M4.53853%207.06259C4.4572%206.95414%203.875%206.1813%203.875%205.38135C3.875%204.58141%204.29481%204.18814%204.44378%204.02546C4.59276%203.86279%204.76884%203.82227%204.87729%203.82227C4.98574%203.82227%205.09419%203.82341%205.18894%203.82797C5.28883%203.83311%205.42267%203.79002%205.55452%204.10709C5.69009%204.43243%206.01486%205.23267%206.05567%205.314C6.09648%205.39534%206.12331%205.49009%206.06937%205.59882C6.01514%205.70727%205.98803%205.77491%205.90698%205.86994C5.82564%205.96498%205.73632%206.08199%205.66297%206.15476C5.58164%206.23581%205.49687%206.32372%205.59162%206.48639C5.68637%206.64906%206.01258%207.18131%206.49574%207.61254C7.11647%208.16648%207.64016%208.338%207.80283%208.41934C7.96522%208.50067%208.06025%208.48726%208.155%208.37853C8.24975%208.27008%208.5614%207.90392%208.66985%207.74125C8.7783%207.57858%208.88646%207.60569%209.03543%207.65991C9.18441%207.71414%209.9835%208.10741%2010.1459%208.18874C10.3083%208.27008%2010.4167%208.31089%2010.4575%208.37853C10.4983%208.44645%2010.4983%208.7718%2010.3628%209.15136C10.2272%209.53093%209.57796%209.87768%209.26574%209.9242C8.98578%209.96615%208.63132%209.98356%208.24205%209.8597C8.00603%209.78493%207.70323%209.68476%207.31538%209.51724C5.68466%208.81289%204.62016%207.17104%204.53853%207.06259Z%22%20fill%3D%22black%22%2F%3E%0A%3C%2Fsvg%3E"
                  />
                  <_Builtin.Block
                    className={_utils.cx(_styles, "nav_menu-icon-bg", "chat")}
                    tag="div"
                  />
                </_Builtin.Block>
                <_Builtin.Block
                  className={_utils.cx(_styles, "nav_menu-text")}
                  tag="div"
                >
                  {"צ׳אט לייב"}
                </_Builtin.Block>
              </_Builtin.Link>
              <LogoutBtn />
            </_Builtin.Block>
          </_Builtin.Block>
          <_Builtin.Block
            className={_utils.cx(_styles, "menu-btn")}
            data-w-id="3aa125ce-edf6-333a-b2b2-9e2cceb6c035"
            tag="div"
          >
            <_Builtin.NotSupported _atom="Animation" />
          </_Builtin.Block>
        </_Builtin.Block>
        <_Builtin.Block
          className={_utils.cx(_styles, "nav_exit-wrap")}
          tag="div"
        >
          <_Builtin.Link
            className={_utils.cx(_styles, "nav_menu", "chat")}
            button={false}
            block="inline"
            options={{
              href: "#",
              target: "_blank",
            }}
          >
            <_Builtin.Block
              className={_utils.cx(_styles, "nav_menu-icon-wrap", "is-white")}
              tag="div"
            >
              <_Builtin.HtmlEmbed
                className={_utils.cx(_styles, "nav_menu-icon-embed")}
                value="%3Csvg%20width%3D%22100%25%22%20height%3D%22100%25%22%20viewBox%3D%220%200%2014%2014%22%20fill%3D%22none%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%3E%0A%3Cpath%20d%3D%22M0.609633%2013.9841C0.459232%2013.9841%200.312542%2013.9245%200.203808%2013.8146C0.0605421%2013.6696%200.00517629%2013.4593%200.0591151%2013.2624L0.900732%2010.1887C0.370762%209.19043%200.0919348%208.06999%200.0922202%206.93356C0.0936472%203.11047%203.20469%200%207.02693%200C8.8814%200.000570781%2010.6237%200.722894%2011.9325%202.03369C13.2416%203.34421%2013.9619%205.08652%2013.9613%206.93927C13.9599%2010.7629%2010.8492%2013.8737%207.02664%2013.8737C5.94501%2013.8734%204.87451%2013.6191%203.91417%2013.1365L0.754326%2013.9653C0.706666%2013.9781%200.657864%2013.9841%200.609633%2013.9841ZM3.98324%2011.9576C4.07799%2011.9576%204.17216%2011.9813%204.25664%2012.0272C5.10168%2012.4881%206.0586%2012.7318%207.02464%2012.7321C10.2202%2012.7321%2012.8186%2010.1334%2012.8201%206.9387C12.8206%205.39074%2012.2188%203.93525%2011.1251%202.84049C10.0315%201.74545%208.57603%201.14213%207.02693%201.14156C3.83398%201.14156%201.23549%203.74004%201.23407%206.93442C1.23378%207.95184%201.50119%208.95356%202.00719%209.83028C2.08339%209.96242%202.10337%2010.1194%202.06341%2010.2664L1.42157%2012.6103L3.83883%2011.9761C3.88592%2011.9639%203.93472%2011.9576%203.98324%2011.9576Z%22%20fill%3D%22black%22%2F%3E%0A%3Cpath%20d%3D%22M4.53853%207.06259C4.4572%206.95414%203.875%206.1813%203.875%205.38135C3.875%204.58141%204.29481%204.18814%204.44378%204.02546C4.59276%203.86279%204.76884%203.82227%204.87729%203.82227C4.98574%203.82227%205.09419%203.82341%205.18894%203.82797C5.28883%203.83311%205.42267%203.79002%205.55452%204.10709C5.69009%204.43243%206.01486%205.23267%206.05567%205.314C6.09648%205.39534%206.12331%205.49009%206.06937%205.59882C6.01514%205.70727%205.98803%205.77491%205.90698%205.86994C5.82564%205.96498%205.73632%206.08199%205.66297%206.15476C5.58164%206.23581%205.49687%206.32372%205.59162%206.48639C5.68637%206.64906%206.01258%207.18131%206.49574%207.61254C7.11647%208.16648%207.64016%208.338%207.80283%208.41934C7.96522%208.50067%208.06025%208.48726%208.155%208.37853C8.24975%208.27008%208.5614%207.90392%208.66985%207.74125C8.7783%207.57858%208.88646%207.60569%209.03543%207.65991C9.18441%207.71414%209.9835%208.10741%2010.1459%208.18874C10.3083%208.27008%2010.4167%208.31089%2010.4575%208.37853C10.4983%208.44645%2010.4983%208.7718%2010.3628%209.15136C10.2272%209.53093%209.57796%209.87768%209.26574%209.9242C8.98578%209.96615%208.63132%209.98356%208.24205%209.8597C8.00603%209.78493%207.70323%209.68476%207.31538%209.51724C5.68466%208.81289%204.62016%207.17104%204.53853%207.06259Z%22%20fill%3D%22black%22%2F%3E%0A%3C%2Fsvg%3E"
              />
              <_Builtin.Block
                className={_utils.cx(_styles, "nav_menu-icon-bg", "chat")}
                tag="div"
              />
            </_Builtin.Block>
            <_Builtin.Block
              className={_utils.cx(_styles, "nav_menu-text")}
              tag="div"
            >
              {"צ׳אט"}
            </_Builtin.Block>
          </_Builtin.Link>
          <_Builtin.Block
            className={_utils.cx(_styles, "nav_exit-line")}
            tag="div"
          />
          <LogoutBtn />
        </_Builtin.Block>
      </_Builtin.Block>
    </_Component>
  );
}
