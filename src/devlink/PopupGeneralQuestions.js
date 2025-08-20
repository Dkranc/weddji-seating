"use client";
import React from "react";
import * as _Builtin from "./_Builtin";
import * as _interactions from "./interactions";
import * as _utils from "./utils";
import _styles from "./PopupGeneralQuestions.module.css";

const _interactionsData = JSON.parse(
  '{"events":{"e-129":{"id":"e-129","name":"","animationType":"preset","eventTypeId":"MOUSE_CLICK","action":{"id":"","actionTypeId":"GENERAL_START_ACTION","config":{"delay":0,"easing":"","duration":0,"actionListId":"a-42","affectedElements":{},"playInReverse":false,"autoStopEventId":"e-130"}},"mediaQueries":["main","medium","small","tiny"],"target":{"id":"66aa15dd0c921086b5a20e7c|053b9985-0f55-d11b-8319-456671c0d3fb","appliesTo":"ELEMENT","styleBlockIds":[]},"targets":[{"id":"66aa15dd0c921086b5a20e7c|053b9985-0f55-d11b-8319-456671c0d3fb","appliesTo":"ELEMENT","styleBlockIds":[]}],"config":{"loop":false,"playInReverse":false,"scrollOffsetValue":null,"scrollOffsetUnit":null,"delay":null,"direction":null,"effectIn":null},"createdOn":1649036364177},"e-135":{"id":"e-135","name":"","animationType":"preset","eventTypeId":"MOUSE_CLICK","action":{"id":"","actionTypeId":"GENERAL_START_ACTION","config":{"delay":0,"easing":"","duration":0,"actionListId":"a-43","affectedElements":{},"playInReverse":false,"autoStopEventId":"e-136"}},"mediaQueries":["main","medium","small","tiny"],"target":{"id":"c0f1d518-6742-9254-bc1f-949b937a7386","appliesTo":"ELEMENT","styleBlockIds":[]},"targets":[{"id":"c0f1d518-6742-9254-bc1f-949b937a7386","appliesTo":"ELEMENT","styleBlockIds":[]}],"config":{"loop":false,"playInReverse":false,"scrollOffsetValue":null,"scrollOffsetUnit":null,"delay":null,"direction":null,"effectIn":null},"createdOn":1722425560681},"e-137":{"id":"e-137","name":"","animationType":"preset","eventTypeId":"MOUSE_CLICK","action":{"id":"","actionTypeId":"GENERAL_START_ACTION","config":{"delay":0,"easing":"","duration":0,"actionListId":"a-43","affectedElements":{},"playInReverse":false,"autoStopEventId":"e-138"}},"mediaQueries":["main","medium","small","tiny"],"target":{"id":"c0f1d518-6742-9254-bc1f-949b937a7389","appliesTo":"ELEMENT","styleBlockIds":[]},"targets":[{"id":"c0f1d518-6742-9254-bc1f-949b937a7389","appliesTo":"ELEMENT","styleBlockIds":[]}],"config":{"loop":false,"playInReverse":false,"scrollOffsetValue":null,"scrollOffsetUnit":null,"delay":null,"direction":null,"effectIn":null},"createdOn":1722425560681},"e-139":{"id":"e-139","name":"","animationType":"preset","eventTypeId":"MOUSE_CLICK","action":{"id":"","actionTypeId":"GENERAL_START_ACTION","config":{"delay":0,"easing":"","duration":0,"actionListId":"a-43","affectedElements":{},"playInReverse":false,"autoStopEventId":"e-140"}},"mediaQueries":["main","medium","small","tiny"],"target":{"id":"4573392a-b7c7-7c65-96cb-c0e690ab95e8","appliesTo":"ELEMENT","styleBlockIds":[]},"targets":[{"id":"4573392a-b7c7-7c65-96cb-c0e690ab95e8","appliesTo":"ELEMENT","styleBlockIds":[]}],"config":{"loop":false,"playInReverse":false,"scrollOffsetValue":null,"scrollOffsetUnit":null,"delay":null,"direction":null,"effectIn":null},"createdOn":1722425856975},"e-141":{"id":"e-141","name":"","animationType":"preset","eventTypeId":"MOUSE_CLICK","action":{"id":"","actionTypeId":"GENERAL_START_ACTION","config":{"delay":0,"easing":"","duration":0,"actionListId":"a-43","affectedElements":{},"playInReverse":false,"autoStopEventId":"e-142"}},"mediaQueries":["main","medium","small","tiny"],"target":{"id":"4573392a-b7c7-7c65-96cb-c0e690ab95eb","appliesTo":"ELEMENT","styleBlockIds":[]},"targets":[{"id":"4573392a-b7c7-7c65-96cb-c0e690ab95eb","appliesTo":"ELEMENT","styleBlockIds":[]}],"config":{"loop":false,"playInReverse":false,"scrollOffsetValue":null,"scrollOffsetUnit":null,"delay":null,"direction":null,"effectIn":null},"createdOn":1722425856975},"e-151":{"id":"e-151","name":"","animationType":"preset","eventTypeId":"MOUSE_CLICK","action":{"id":"","actionTypeId":"GENERAL_START_ACTION","config":{"delay":0,"easing":"","duration":0,"actionListId":"a-43","affectedElements":{},"playInReverse":false,"autoStopEventId":"e-152"}},"mediaQueries":["main","medium","small","tiny"],"target":{"id":"23a686b0-5ee3-4617-efc6-e15fba4daedb","appliesTo":"ELEMENT","styleBlockIds":[]},"targets":[{"id":"23a686b0-5ee3-4617-efc6-e15fba4daedb","appliesTo":"ELEMENT","styleBlockIds":[]}],"config":{"loop":false,"playInReverse":false,"scrollOffsetValue":null,"scrollOffsetUnit":null,"delay":null,"direction":null,"effectIn":null},"createdOn":1722446609036},"e-153":{"id":"e-153","name":"","animationType":"preset","eventTypeId":"MOUSE_CLICK","action":{"id":"","actionTypeId":"GENERAL_START_ACTION","config":{"delay":0,"easing":"","duration":0,"actionListId":"a-43","affectedElements":{},"playInReverse":false,"autoStopEventId":"e-154"}},"mediaQueries":["main","medium","small","tiny"],"target":{"id":"af78eca0-9bbb-3bb9-a4cb-8a5aa5f892f5","appliesTo":"ELEMENT","styleBlockIds":[]},"targets":[{"id":"af78eca0-9bbb-3bb9-a4cb-8a5aa5f892f5","appliesTo":"ELEMENT","styleBlockIds":[]}],"config":{"loop":false,"playInReverse":false,"scrollOffsetValue":null,"scrollOffsetUnit":null,"delay":null,"direction":null,"effectIn":null},"createdOn":1722448464065},"e-155":{"id":"e-155","name":"","animationType":"preset","eventTypeId":"MOUSE_CLICK","action":{"id":"","actionTypeId":"GENERAL_START_ACTION","config":{"delay":0,"easing":"","duration":0,"actionListId":"a-43","affectedElements":{},"playInReverse":false,"autoStopEventId":"e-156"}},"mediaQueries":["main","medium","small","tiny"],"target":{"id":"af78eca0-9bbb-3bb9-a4cb-8a5aa5f892f8","appliesTo":"ELEMENT","styleBlockIds":[]},"targets":[{"id":"af78eca0-9bbb-3bb9-a4cb-8a5aa5f892f8","appliesTo":"ELEMENT","styleBlockIds":[]}],"config":{"loop":false,"playInReverse":false,"scrollOffsetValue":null,"scrollOffsetUnit":null,"delay":null,"direction":null,"effectIn":null},"createdOn":1722448464065},"e-157":{"id":"e-157","name":"","animationType":"preset","eventTypeId":"MOUSE_CLICK","action":{"id":"","actionTypeId":"GENERAL_START_ACTION","config":{"delay":0,"easing":"","duration":0,"actionListId":"a-43","affectedElements":{},"playInReverse":false,"autoStopEventId":"e-158"}},"mediaQueries":["main","medium","small","tiny"],"target":{"id":"66aa15dd0c921086b5a20e7c|6dc98ca5-72c0-e5d0-e4ff-63823cd2e2b7","appliesTo":"ELEMENT","styleBlockIds":[]},"targets":[{"id":"66aa15dd0c921086b5a20e7c|6dc98ca5-72c0-e5d0-e4ff-63823cd2e2b7","appliesTo":"ELEMENT","styleBlockIds":[]}],"config":{"loop":false,"playInReverse":false,"scrollOffsetValue":null,"scrollOffsetUnit":null,"delay":null,"direction":null,"effectIn":null},"createdOn":1722448899978},"e-159":{"id":"e-159","name":"","animationType":"preset","eventTypeId":"MOUSE_CLICK","action":{"id":"","actionTypeId":"GENERAL_START_ACTION","config":{"delay":0,"easing":"","duration":0,"actionListId":"a-43","affectedElements":{},"playInReverse":false,"autoStopEventId":"e-160"}},"mediaQueries":["main","medium","small","tiny"],"target":{"id":"66aa15dd0c921086b5a20e7c|6dc98ca5-72c0-e5d0-e4ff-63823cd2e2ba","appliesTo":"ELEMENT","styleBlockIds":[]},"targets":[{"id":"66aa15dd0c921086b5a20e7c|6dc98ca5-72c0-e5d0-e4ff-63823cd2e2ba","appliesTo":"ELEMENT","styleBlockIds":[]}],"config":{"loop":false,"playInReverse":false,"scrollOffsetValue":null,"scrollOffsetUnit":null,"delay":null,"direction":null,"effectIn":null},"createdOn":1722448899978},"e-161":{"id":"e-161","name":"","animationType":"custom","eventTypeId":"MOUSE_CLICK","action":{"id":"","actionTypeId":"GENERAL_START_ACTION","config":{"delay":0,"easing":"","duration":0,"actionListId":"a-59","affectedElements":{},"playInReverse":false,"autoStopEventId":"e-162"}},"mediaQueries":["main","medium","small","tiny"],"target":{"id":"668aebb8987a3192f4d070a1|397079c6-3fa9-f61c-42a2-4f72b7ef2a50","appliesTo":"ELEMENT","styleBlockIds":[]},"targets":[{"id":"668aebb8987a3192f4d070a1|397079c6-3fa9-f61c-42a2-4f72b7ef2a50","appliesTo":"ELEMENT","styleBlockIds":[]}],"config":{"loop":false,"playInReverse":false,"scrollOffsetValue":null,"scrollOffsetUnit":null,"delay":null,"direction":null,"effectIn":null},"createdOn":1722515909786},"e-163":{"id":"e-163","name":"","animationType":"custom","eventTypeId":"MOUSE_CLICK","action":{"id":"","actionTypeId":"GENERAL_START_ACTION","config":{"delay":0,"easing":"","duration":0,"actionListId":"a-43","affectedElements":{},"playInReverse":false,"autoStopEventId":"e-164"}},"mediaQueries":["main","medium","small","tiny"],"target":{"id":"af78eca0-9bbb-3bb9-a4cb-8a5aa5f892e8","appliesTo":"ELEMENT","styleBlockIds":[]},"targets":[{"id":"af78eca0-9bbb-3bb9-a4cb-8a5aa5f892e8","appliesTo":"ELEMENT","styleBlockIds":[]}],"config":{"loop":false,"playInReverse":false,"scrollOffsetValue":null,"scrollOffsetUnit":null,"delay":null,"direction":null,"effectIn":null},"createdOn":1722515977458},"e-165":{"id":"e-165","name":"","animationType":"preset","eventTypeId":"MOUSE_CLICK","action":{"id":"","actionTypeId":"GENERAL_START_ACTION","config":{"delay":0,"easing":"","duration":0,"actionListId":"a-48","affectedElements":{},"playInReverse":false,"autoStopEventId":"e-166"}},"mediaQueries":["main","medium","small","tiny"],"target":{"id":"66ab841b7531cb5615b0fbd2|b5735bb8-836f-002b-b46f-3136fe021d5e","appliesTo":"ELEMENT","styleBlockIds":[]},"targets":[{"id":"66ab841b7531cb5615b0fbd2|b5735bb8-836f-002b-b46f-3136fe021d5e","appliesTo":"ELEMENT","styleBlockIds":[]}],"config":{"loop":false,"playInReverse":false,"scrollOffsetValue":null,"scrollOffsetUnit":null,"delay":null,"direction":null,"effectIn":null},"createdOn":1722516593140},"e-167":{"id":"e-167","name":"","animationType":"custom","eventTypeId":"MOUSE_CLICK","action":{"id":"","actionTypeId":"GENERAL_START_ACTION","config":{"delay":0,"easing":"","duration":0,"actionListId":"a-47","affectedElements":{},"playInReverse":false,"autoStopEventId":"e-168"}},"mediaQueries":["main","medium","small","tiny"],"target":{"id":"4573392a-b7c7-7c65-96cb-c0e690ab95db","appliesTo":"ELEMENT","styleBlockIds":[]},"targets":[{"id":"4573392a-b7c7-7c65-96cb-c0e690ab95db","appliesTo":"ELEMENT","styleBlockIds":[]}],"config":{"loop":false,"playInReverse":false,"scrollOffsetValue":null,"scrollOffsetUnit":null,"delay":null,"direction":null,"effectIn":null},"createdOn":1722516808047},"e-169":{"id":"e-169","name":"","animationType":"custom","eventTypeId":"MOUSE_CLICK","action":{"id":"","actionTypeId":"GENERAL_START_ACTION","config":{"delay":0,"easing":"","duration":0,"actionListId":"a-49","affectedElements":{},"playInReverse":false,"autoStopEventId":"e-170"}},"mediaQueries":["main","medium","small","tiny"],"target":{"id":"1868d832-8d2b-8bc0-5981-69c3b78047a0","appliesTo":"ELEMENT","styleBlockIds":[]},"targets":[{"id":"1868d832-8d2b-8bc0-5981-69c3b78047a0","appliesTo":"ELEMENT","styleBlockIds":[]}],"config":{"loop":false,"playInReverse":false,"scrollOffsetValue":null,"scrollOffsetUnit":null,"delay":null,"direction":null,"effectIn":null},"createdOn":1722517664057},"e-197":{"id":"e-197","name":"","animationType":"preset","eventTypeId":"MOUSE_CLICK","action":{"id":"","actionTypeId":"GENERAL_START_ACTION","config":{"delay":0,"easing":"","duration":0,"actionListId":"a-43","affectedElements":{},"playInReverse":false,"autoStopEventId":"e-342"}},"mediaQueries":["main","medium","small","tiny"],"target":{"id":"668aebb8987a3192f4d070a1|5be98407-90a5-0a97-59f6-e81b6dc9f139","appliesTo":"ELEMENT","styleBlockIds":[]},"targets":[{"id":"668aebb8987a3192f4d070a1|5be98407-90a5-0a97-59f6-e81b6dc9f139","appliesTo":"ELEMENT","styleBlockIds":[]}],"config":{"loop":false,"playInReverse":false,"scrollOffsetValue":null,"scrollOffsetUnit":null,"delay":null,"direction":null,"effectIn":null},"createdOn":1727021202175},"e-199":{"id":"e-199","name":"","animationType":"preset","eventTypeId":"MOUSE_CLICK","action":{"id":"","actionTypeId":"GENERAL_START_ACTION","config":{"delay":0,"easing":"","duration":0,"actionListId":"a-71","affectedElements":{},"playInReverse":false,"autoStopEventId":"e-344"}},"mediaQueries":["main","medium","small","tiny"],"target":{"id":"668aebb8987a3192f4d070a1|5be98407-90a5-0a97-59f6-e81b6dc9f13c","appliesTo":"ELEMENT","styleBlockIds":[]},"targets":[{"id":"668aebb8987a3192f4d070a1|5be98407-90a5-0a97-59f6-e81b6dc9f13c","appliesTo":"ELEMENT","styleBlockIds":[]}],"config":{"loop":false,"playInReverse":false,"scrollOffsetValue":null,"scrollOffsetUnit":null,"delay":null,"direction":null,"effectIn":null},"createdOn":1727021202175},"e-291":{"id":"e-291","name":"","animationType":"preset","eventTypeId":"MOUSE_CLICK","action":{"id":"","actionTypeId":"GENERAL_START_ACTION","config":{"delay":0,"easing":"","duration":0,"actionListId":"a-49","affectedElements":{},"playInReverse":false,"autoStopEventId":"e-292"}},"mediaQueries":["main","medium","small","tiny"],"target":{"id":"66aa15dd0c921086b5a20e7c|bfe1ada5-9a04-dead-4849-409fbb80135e","appliesTo":"ELEMENT","styleBlockIds":[]},"targets":[{"id":"66aa15dd0c921086b5a20e7c|bfe1ada5-9a04-dead-4849-409fbb80135e","appliesTo":"ELEMENT","styleBlockIds":[]}],"config":{"loop":false,"playInReverse":false,"scrollOffsetValue":null,"scrollOffsetUnit":null,"delay":null,"direction":null,"effectIn":null},"createdOn":1739277953902},"e-311":{"id":"e-311","name":"","animationType":"preset","eventTypeId":"MOUSE_CLICK","action":{"id":"","actionTypeId":"GENERAL_START_ACTION","config":{"delay":0,"easing":"","duration":0,"actionListId":"a-71","affectedElements":{},"playInReverse":false,"autoStopEventId":"e-312"}},"mediaQueries":["main","medium","small","tiny"],"target":{"id":"6c7e9d8c-5434-a766-56eb-0eb4aed20833","appliesTo":"ELEMENT","styleBlockIds":[]},"targets":[{"id":"6c7e9d8c-5434-a766-56eb-0eb4aed20833","appliesTo":"ELEMENT","styleBlockIds":[]}],"config":{"loop":false,"playInReverse":false,"scrollOffsetValue":null,"scrollOffsetUnit":null,"delay":null,"direction":null,"effectIn":null},"createdOn":1739815666242},"e-337":{"id":"e-337","name":"","animationType":"preset","eventTypeId":"MOUSE_CLICK","action":{"id":"","actionTypeId":"GENERAL_START_ACTION","config":{"delay":0,"easing":"","duration":0,"actionListId":"a-77","affectedElements":{},"playInReverse":false,"autoStopEventId":"e-338"}},"mediaQueries":["main","medium","small","tiny"],"target":{"id":"668aebb8987a3192f4d070a1|f382cf75-4f45-d495-f7ed-63e82cf4997d","appliesTo":"ELEMENT","styleBlockIds":[]},"targets":[{"id":"668aebb8987a3192f4d070a1|f382cf75-4f45-d495-f7ed-63e82cf4997d","appliesTo":"ELEMENT","styleBlockIds":[]}],"config":{"loop":false,"playInReverse":false,"scrollOffsetValue":null,"scrollOffsetUnit":null,"delay":null,"direction":null,"effectIn":null},"createdOn":1744359566013},"e-339":{"id":"e-339","name":"","animationType":"preset","eventTypeId":"MOUSE_CLICK","action":{"id":"","actionTypeId":"GENERAL_START_ACTION","config":{"delay":0,"easing":"","duration":0,"actionListId":"a-71","affectedElements":{},"playInReverse":false,"autoStopEventId":"e-340"}},"mediaQueries":["main","medium","small","tiny"],"target":{"id":"668aebb8987a3192f4d070a1|445ec134-cd3c-4dfc-ffb4-97a53a77fed8","appliesTo":"ELEMENT","styleBlockIds":[]},"targets":[{"id":"668aebb8987a3192f4d070a1|445ec134-cd3c-4dfc-ffb4-97a53a77fed8","appliesTo":"ELEMENT","styleBlockIds":[]}],"config":{"loop":false,"playInReverse":false,"scrollOffsetValue":null,"scrollOffsetUnit":null,"delay":null,"direction":null,"effectIn":null},"createdOn":1744904170577},"e-341":{"id":"e-341","name":"","animationType":"preset","eventTypeId":"MOUSE_CLICK","action":{"id":"","actionTypeId":"GENERAL_START_ACTION","config":{"delay":0,"easing":"","duration":0,"actionListId":"a-80","affectedElements":{},"playInReverse":false,"autoStopEventId":"e-342"}},"mediaQueries":["main","medium","small","tiny"],"target":{"id":"66b7864f38401814facb1858|56617956-9985-d7a9-c253-2e6dd3682afe","appliesTo":"ELEMENT","styleBlockIds":[]},"targets":[{"id":"66b7864f38401814facb1858|56617956-9985-d7a9-c253-2e6dd3682afe","appliesTo":"ELEMENT","styleBlockIds":[]}],"config":{"loop":false,"playInReverse":false,"scrollOffsetValue":null,"scrollOffsetUnit":null,"delay":null,"direction":null,"effectIn":null},"createdOn":1727021202175},"e-343":{"id":"e-343","name":"","animationType":"preset","eventTypeId":"MOUSE_CLICK","action":{"id":"","actionTypeId":"GENERAL_START_ACTION","config":{"delay":0,"easing":"","duration":0,"actionListId":"a-71","affectedElements":{},"playInReverse":false,"autoStopEventId":"e-344"}},"mediaQueries":["main","medium","small","tiny"],"target":{"id":"66b7864f38401814facb1858|56617956-9985-d7a9-c253-2e6dd3682b01","appliesTo":"ELEMENT","styleBlockIds":[]},"targets":[{"id":"66b7864f38401814facb1858|56617956-9985-d7a9-c253-2e6dd3682b01","appliesTo":"ELEMENT","styleBlockIds":[]}],"config":{"loop":false,"playInReverse":false,"scrollOffsetValue":null,"scrollOffsetUnit":null,"delay":null,"direction":null,"effectIn":null},"createdOn":1727021202175},"e-349":{"id":"e-349","name":"","animationType":"preset","eventTypeId":"MOUSE_CLICK","action":{"id":"","actionTypeId":"GENERAL_START_ACTION","config":{"delay":0,"easing":"","duration":0,"actionListId":"a-71","affectedElements":{},"playInReverse":false,"autoStopEventId":"e-350"}},"mediaQueries":["main","medium","small","tiny"],"target":{"id":"8552f538-d0f7-a611-5d13-60483a823521","appliesTo":"ELEMENT","styleBlockIds":[]},"targets":[{"id":"8552f538-d0f7-a611-5d13-60483a823521","appliesTo":"ELEMENT","styleBlockIds":[]}],"config":{"loop":false,"playInReverse":false,"scrollOffsetValue":null,"scrollOffsetUnit":null,"delay":null,"direction":null,"effectIn":null},"createdOn":1748518221166},"e-363":{"id":"e-363","name":"","animationType":"preset","eventTypeId":"MOUSE_CLICK","action":{"id":"","actionTypeId":"GENERAL_START_ACTION","config":{"delay":0,"easing":"","duration":0,"actionListId":"a-71","affectedElements":{},"playInReverse":false,"autoStopEventId":"e-364"}},"mediaQueries":["main","medium","small","tiny"],"target":{"id":"00dfeade-ca15-b126-a0a5-4837b8171aea","appliesTo":"ELEMENT","styleBlockIds":[]},"targets":[{"id":"00dfeade-ca15-b126-a0a5-4837b8171aea","appliesTo":"ELEMENT","styleBlockIds":[]}],"config":{"loop":false,"playInReverse":false,"scrollOffsetValue":null,"scrollOffsetUnit":null,"delay":null,"direction":null,"effectIn":null},"createdOn":1749647145616},"e-369":{"id":"e-369","name":"","animationType":"preset","eventTypeId":"MOUSE_CLICK","action":{"id":"","actionTypeId":"GENERAL_START_ACTION","config":{"delay":0,"easing":"","duration":0,"actionListId":"a-80","affectedElements":{},"playInReverse":false,"autoStopEventId":"e-370"}},"mediaQueries":["main","medium","small","tiny"],"target":{"id":"66b71ed826c580d8b856bd8f|3806520c-172c-ef69-1000-136e0b1c237f","appliesTo":"ELEMENT","styleBlockIds":[]},"targets":[{"id":"66b71ed826c580d8b856bd8f|3806520c-172c-ef69-1000-136e0b1c237f","appliesTo":"ELEMENT","styleBlockIds":[]}],"config":{"loop":false,"playInReverse":false,"scrollOffsetValue":null,"scrollOffsetUnit":null,"delay":null,"direction":null,"effectIn":null},"createdOn":1750105864777},"e-371":{"id":"e-371","name":"","animationType":"preset","eventTypeId":"MOUSE_CLICK","action":{"id":"","actionTypeId":"GENERAL_START_ACTION","config":{"delay":0,"easing":"","duration":0,"actionListId":"a-71","affectedElements":{},"playInReverse":false,"autoStopEventId":"e-372"}},"mediaQueries":["main","medium","small","tiny"],"target":{"id":"66b71ed826c580d8b856bd8f|3806520c-172c-ef69-1000-136e0b1c2382","appliesTo":"ELEMENT","styleBlockIds":[]},"targets":[{"id":"66b71ed826c580d8b856bd8f|3806520c-172c-ef69-1000-136e0b1c2382","appliesTo":"ELEMENT","styleBlockIds":[]}],"config":{"loop":false,"playInReverse":false,"scrollOffsetValue":null,"scrollOffsetUnit":null,"delay":null,"direction":null,"effectIn":null},"createdOn":1750105864777},"e-375":{"id":"e-375","name":"","animationType":"preset","eventTypeId":"MOUSE_CLICK","action":{"id":"","actionTypeId":"GENERAL_START_ACTION","config":{"delay":0,"easing":"","duration":0,"actionListId":"a-71","affectedElements":{},"playInReverse":false,"autoStopEventId":"e-376"}},"mediaQueries":["main","medium","small","tiny"],"target":{"id":"66b71ed826c580d8b856bd8f|967ecc9d-8693-3f80-d3c7-fa67cd77f072","appliesTo":"ELEMENT","styleBlockIds":[]},"targets":[{"id":"66b71ed826c580d8b856bd8f|967ecc9d-8693-3f80-d3c7-fa67cd77f072","appliesTo":"ELEMENT","styleBlockIds":[]}],"config":{"loop":false,"playInReverse":false,"scrollOffsetValue":null,"scrollOffsetUnit":null,"delay":null,"direction":null,"effectIn":null},"createdOn":1750354523567},"e-377":{"id":"e-377","name":"","animationType":"preset","eventTypeId":"MOUSE_CLICK","action":{"id":"","actionTypeId":"GENERAL_START_ACTION","config":{"delay":0,"easing":"","duration":0,"actionListId":"a-84","affectedElements":{},"playInReverse":false,"autoStopEventId":"e-378"}},"mediaQueries":["main","medium","small","tiny"],"target":{"id":"66b71ed826c580d8b856bd8f|eac339c6-4430-2d7f-d3f0-8fa02e1565f4","appliesTo":"ELEMENT","styleBlockIds":[]},"targets":[{"id":"66b71ed826c580d8b856bd8f|eac339c6-4430-2d7f-d3f0-8fa02e1565f4","appliesTo":"ELEMENT","styleBlockIds":[]}],"config":{"loop":false,"playInReverse":false,"scrollOffsetValue":null,"scrollOffsetUnit":null,"delay":null,"direction":null,"effectIn":null},"createdOn":1750355667775},"e-383":{"id":"e-383","name":"","animationType":"preset","eventTypeId":"MOUSE_CLICK","action":{"id":"","actionTypeId":"GENERAL_START_ACTION","config":{"delay":0,"easing":"","duration":0,"actionListId":"a-43","affectedElements":{},"playInReverse":false,"autoStopEventId":"e-384"}},"mediaQueries":["main","medium","small","tiny"],"target":{"id":"668aebb8987a3192f4d070a1|57e65c5d-f8a3-adc8-3047-4ec4fb69ea4b","appliesTo":"ELEMENT","styleBlockIds":[]},"targets":[{"id":"668aebb8987a3192f4d070a1|57e65c5d-f8a3-adc8-3047-4ec4fb69ea4b","appliesTo":"ELEMENT","styleBlockIds":[]}],"config":{"loop":false,"playInReverse":false,"scrollOffsetValue":null,"scrollOffsetUnit":null,"delay":null,"direction":null,"effectIn":null},"createdOn":1750359189665},"e-397":{"id":"e-397","name":"","animationType":"preset","eventTypeId":"MOUSE_CLICK","action":{"id":"","actionTypeId":"GENERAL_START_ACTION","config":{"delay":0,"easing":"","duration":0,"actionListId":"a-71","affectedElements":{},"playInReverse":false,"autoStopEventId":"e-398"}},"mediaQueries":["main","medium","small","tiny"],"target":{"id":"66b71ed826c580d8b856bd8f|97d1339c-c267-8cc1-bdd3-1801c9e5dfa1","appliesTo":"ELEMENT","styleBlockIds":[]},"targets":[{"id":"66b71ed826c580d8b856bd8f|97d1339c-c267-8cc1-bdd3-1801c9e5dfa1","appliesTo":"ELEMENT","styleBlockIds":[]}],"config":{"loop":false,"playInReverse":false,"scrollOffsetValue":null,"scrollOffsetUnit":null,"delay":null,"direction":null,"effectIn":null},"createdOn":1752201666528}},"actionLists":{"a-42":{"id":"a-42","title":"Modal 1 [Open]","actionItemGroups":[{"actionItems":[{"id":"a-42-n","actionTypeId":"GENERAL_DISPLAY","config":{"delay":0,"easing":"","duration":0,"target":{"selector":".popup_component","selectorGuids":["05d9e307-0e59-ee97-3721-467d5d8c8c06"]},"value":"none"}},{"id":"a-42-n-2","actionTypeId":"STYLE_OPACITY","config":{"delay":0,"easing":"","duration":200,"target":{"selector":".popup_component","selectorGuids":["05d9e307-0e59-ee97-3721-467d5d8c8c06"]},"value":0,"unit":""}},{"id":"a-42-n-3","actionTypeId":"TRANSFORM_MOVE","config":{"delay":0,"easing":"","duration":500,"target":{"selector":".modal-content-wrapper","selectorGuids":["05d9e307-0e59-ee97-3721-467d5d8c8c05"]},"yValue":100,"xUnit":"PX","yUnit":"%","zUnit":"PX"}}]},{"actionItems":[{"id":"a-42-n-4","actionTypeId":"GENERAL_DISPLAY","config":{"delay":0,"easing":"","duration":0,"target":{"selector":".popup_component","selectorGuids":["05d9e307-0e59-ee97-3721-467d5d8c8c06"]},"value":"flex"}},{"id":"a-42-n-5","actionTypeId":"STYLE_OPACITY","config":{"delay":0,"easing":"ease","duration":200,"target":{"selector":".popup_component","selectorGuids":["05d9e307-0e59-ee97-3721-467d5d8c8c06"]},"value":1,"unit":""}},{"id":"a-42-n-6","actionTypeId":"TRANSFORM_MOVE","config":{"delay":0,"easing":"ease","duration":500,"target":{"selector":".modal-content-wrapper","selectorGuids":["05d9e307-0e59-ee97-3721-467d5d8c8c05"]},"yValue":0,"xUnit":"PX","yUnit":"%","zUnit":"PX"}}]}],"useFirstGroupAsInitialState":true,"createdOn":1644220869174},"a-43":{"id":"a-43","title":"Modal 1 [Close]","actionItemGroups":[{"actionItems":[{"id":"a-43-n","actionTypeId":"STYLE_OPACITY","config":{"delay":0,"easing":"ease","duration":300,"target":{"selector":".popup_component","selectorGuids":["05d9e307-0e59-ee97-3721-467d5d8c8c06"]},"value":0,"unit":""}}]},{"actionItems":[{"id":"a-43-n-3","actionTypeId":"GENERAL_DISPLAY","config":{"delay":0,"easing":"","duration":0,"target":{"selector":".popup_component","selectorGuids":["05d9e307-0e59-ee97-3721-467d5d8c8c06"]},"value":"none"}}]}],"useFirstGroupAsInitialState":false,"createdOn":1644220869174},"a-59":{"id":"a-59","title":"[popup] Delete Changes","actionItemGroups":[{"actionItems":[{"id":"a-59-n","actionTypeId":"GENERAL_DISPLAY","config":{"delay":0,"easing":"","duration":0,"target":{"selector":".popup_component.delete-changes","selectorGuids":["05d9e307-0e59-ee97-3721-467d5d8c8c06","210f459e-0c77-cf00-b765-edcbb5842d4e"]},"value":"none"}},{"id":"a-59-n-2","actionTypeId":"STYLE_OPACITY","config":{"delay":0,"easing":"","duration":200,"target":{"selector":".popup_component.delete-changes","selectorGuids":["05d9e307-0e59-ee97-3721-467d5d8c8c06","210f459e-0c77-cf00-b765-edcbb5842d4e"]},"value":0,"unit":""}},{"id":"a-59-n-3","actionTypeId":"TRANSFORM_MOVE","config":{"delay":0,"easing":"","duration":500,"target":{"selector":".modal-content-wrapper.side-content-modal.delete-changes","selectorGuids":["05d9e307-0e59-ee97-3721-467d5d8c8c05","1350e871-d4d8-4831-4781-2261434ca980","8e72afe8-dafe-c858-345b-2c9ffae0ad41"]},"yValue":100,"xUnit":"PX","yUnit":"%","zUnit":"PX"}}]},{"actionItems":[{"id":"a-59-n-4","actionTypeId":"GENERAL_DISPLAY","config":{"delay":0,"easing":"","duration":0,"target":{"selector":".popup_component.delete-changes","selectorGuids":["05d9e307-0e59-ee97-3721-467d5d8c8c06","210f459e-0c77-cf00-b765-edcbb5842d4e"]},"value":"flex"}},{"id":"a-59-n-5","actionTypeId":"STYLE_OPACITY","config":{"delay":0,"easing":"ease","duration":200,"target":{"selector":".popup_component.delete-changes","selectorGuids":["05d9e307-0e59-ee97-3721-467d5d8c8c06","210f459e-0c77-cf00-b765-edcbb5842d4e"]},"value":1,"unit":""}},{"id":"a-59-n-6","actionTypeId":"TRANSFORM_MOVE","config":{"delay":0,"easing":"ease","duration":500,"target":{"selector":".modal-content-wrapper.side-content-modal.delete-changes","selectorGuids":["05d9e307-0e59-ee97-3721-467d5d8c8c05","1350e871-d4d8-4831-4781-2261434ca980","8e72afe8-dafe-c858-345b-2c9ffae0ad41"]},"yValue":0,"xUnit":"PX","yUnit":"%","zUnit":"PX"}}]}],"useFirstGroupAsInitialState":true,"createdOn":1644220869174},"a-48":{"id":"a-48","title":"Open Payment Flow","actionItemGroups":[{"actionItems":[{"id":"a-48-n","actionTypeId":"GENERAL_DISPLAY","config":{"delay":0,"easing":"","duration":0,"target":{"selector":".popup_component.step-1","selectorGuids":["05d9e307-0e59-ee97-3721-467d5d8c8c06","d909c2c1-dd01-01d5-1787-1d0eca1d05f4"]},"value":"none"}},{"id":"a-48-n-2","actionTypeId":"STYLE_OPACITY","config":{"delay":0,"easing":"","duration":200,"target":{"selector":".popup_component.step-1","selectorGuids":["05d9e307-0e59-ee97-3721-467d5d8c8c06","d909c2c1-dd01-01d5-1787-1d0eca1d05f4"]},"value":0,"unit":""}},{"id":"a-48-n-3","actionTypeId":"TRANSFORM_MOVE","config":{"delay":0,"easing":"","duration":500,"target":{"selector":".modal-content-wrapper.side-content-modal.step-1","selectorGuids":["05d9e307-0e59-ee97-3721-467d5d8c8c05","1350e871-d4d8-4831-4781-2261434ca980","94bba4c1-82cd-1ad7-b7d9-04d84b83ac00"]},"yValue":100,"xUnit":"PX","yUnit":"%","zUnit":"PX"}}]},{"actionItems":[{"id":"a-48-n-4","actionTypeId":"GENERAL_DISPLAY","config":{"delay":0,"easing":"","duration":0,"target":{"selector":".popup_component.step-1","selectorGuids":["05d9e307-0e59-ee97-3721-467d5d8c8c06","d909c2c1-dd01-01d5-1787-1d0eca1d05f4"]},"value":"flex"}},{"id":"a-48-n-5","actionTypeId":"STYLE_OPACITY","config":{"delay":0,"easing":"ease","duration":200,"target":{"selector":".popup_component.step-1","selectorGuids":["05d9e307-0e59-ee97-3721-467d5d8c8c06","d909c2c1-dd01-01d5-1787-1d0eca1d05f4"]},"value":1,"unit":""}},{"id":"a-48-n-6","actionTypeId":"TRANSFORM_MOVE","config":{"delay":0,"easing":"ease","duration":500,"target":{"selector":".modal-content-wrapper.side-content-modal.step-1","selectorGuids":["05d9e307-0e59-ee97-3721-467d5d8c8c05","1350e871-d4d8-4831-4781-2261434ca980","94bba4c1-82cd-1ad7-b7d9-04d84b83ac00"]},"yValue":0,"xUnit":"PX","yUnit":"%","zUnit":"PX"}}]}],"useFirstGroupAsInitialState":true,"createdOn":1644220869174},"a-47":{"id":"a-47","title":"Payment Flow 2","actionItemGroups":[{"actionItems":[{"id":"a-47-n","actionTypeId":"GENERAL_DISPLAY","config":{"delay":0,"easing":"","duration":0,"target":{"selector":".popup_component.step-2","selectorGuids":["05d9e307-0e59-ee97-3721-467d5d8c8c06","c438bce6-6290-fb8a-6708-ab912fea8ed6"]},"value":"none"}},{"id":"a-47-n-2","actionTypeId":"STYLE_OPACITY","config":{"delay":0,"easing":"","duration":200,"target":{"selector":".popup_component.step-2","selectorGuids":["05d9e307-0e59-ee97-3721-467d5d8c8c06","c438bce6-6290-fb8a-6708-ab912fea8ed6"]},"value":0,"unit":""}},{"id":"a-47-n-3","actionTypeId":"TRANSFORM_MOVE","config":{"delay":0,"easing":"","duration":500,"target":{"selector":".modal-content-wrapper.side-content-modal.step-2","selectorGuids":["05d9e307-0e59-ee97-3721-467d5d8c8c05","1350e871-d4d8-4831-4781-2261434ca980","fd39bb2a-d19f-6c0e-b437-055dd75e89d8"]},"yValue":100,"xUnit":"PX","yUnit":"%","zUnit":"PX"}}]},{"actionItems":[{"id":"a-47-n-4","actionTypeId":"GENERAL_DISPLAY","config":{"delay":0,"easing":"","duration":0,"target":{"selector":".popup_component.step-2","selectorGuids":["05d9e307-0e59-ee97-3721-467d5d8c8c06","c438bce6-6290-fb8a-6708-ab912fea8ed6"]},"value":"flex"}},{"id":"a-47-n-5","actionTypeId":"STYLE_OPACITY","config":{"delay":0,"easing":"ease","duration":200,"target":{"selector":".popup_component.step-2","selectorGuids":["05d9e307-0e59-ee97-3721-467d5d8c8c06","c438bce6-6290-fb8a-6708-ab912fea8ed6"]},"value":1,"unit":""}},{"id":"a-47-n-6","actionTypeId":"TRANSFORM_MOVE","config":{"delay":0,"easing":"ease","duration":500,"target":{"selector":".modal-content-wrapper.side-content-modal.step-2","selectorGuids":["05d9e307-0e59-ee97-3721-467d5d8c8c05","1350e871-d4d8-4831-4781-2261434ca980","fd39bb2a-d19f-6c0e-b437-055dd75e89d8"]},"yValue":0,"xUnit":"PX","yUnit":"%","zUnit":"PX"}}]}],"useFirstGroupAsInitialState":true,"createdOn":1644220869174},"a-49":{"id":"a-49","title":"Payment Flow 3","actionItemGroups":[{"actionItems":[{"id":"a-49-n","actionTypeId":"GENERAL_DISPLAY","config":{"delay":0,"easing":"","duration":0,"target":{"selector":".popup_component.step-3","selectorGuids":["05d9e307-0e59-ee97-3721-467d5d8c8c06","b74e0224-e3c1-102d-c809-693f35a7f11c"]},"value":"none"}},{"id":"a-49-n-2","actionTypeId":"STYLE_OPACITY","config":{"delay":0,"easing":"","duration":200,"target":{"selector":".popup_component.step-3","selectorGuids":["05d9e307-0e59-ee97-3721-467d5d8c8c06","b74e0224-e3c1-102d-c809-693f35a7f11c"]},"value":0,"unit":""}},{"id":"a-49-n-3","actionTypeId":"TRANSFORM_MOVE","config":{"delay":0,"easing":"","duration":500,"target":{"selector":".modal-content-wrapper.side-content-modal.step-3","selectorGuids":["05d9e307-0e59-ee97-3721-467d5d8c8c05","1350e871-d4d8-4831-4781-2261434ca980","a2497129-f49c-686f-a27c-27f4b4afe87a"]},"yValue":100,"xUnit":"PX","yUnit":"%","zUnit":"PX"}}]},{"actionItems":[{"id":"a-49-n-4","actionTypeId":"GENERAL_DISPLAY","config":{"delay":0,"easing":"","duration":0,"target":{"selector":".popup_component.step-3","selectorGuids":["05d9e307-0e59-ee97-3721-467d5d8c8c06","b74e0224-e3c1-102d-c809-693f35a7f11c"]},"value":"flex"}},{"id":"a-49-n-5","actionTypeId":"STYLE_OPACITY","config":{"delay":0,"easing":"ease","duration":200,"target":{"selector":".popup_component.step-3","selectorGuids":["05d9e307-0e59-ee97-3721-467d5d8c8c06","b74e0224-e3c1-102d-c809-693f35a7f11c"]},"value":1,"unit":""}},{"id":"a-49-n-6","actionTypeId":"TRANSFORM_MOVE","config":{"delay":0,"easing":"ease","duration":500,"target":{"selector":".modal-content-wrapper.side-content-modal.step-3","selectorGuids":["05d9e307-0e59-ee97-3721-467d5d8c8c05","1350e871-d4d8-4831-4781-2261434ca980","a2497129-f49c-686f-a27c-27f4b4afe87a"]},"yValue":0,"xUnit":"PX","yUnit":"%","zUnit":"PX"}}]}],"useFirstGroupAsInitialState":true,"createdOn":1644220869174},"a-71":{"id":"a-71","title":"Modal 1 [Close] 2","actionItemGroups":[{"actionItems":[{"id":"a-71-n","actionTypeId":"STYLE_OPACITY","config":{"delay":0,"easing":"ease","duration":300,"target":{"selector":".popup_component","selectorGuids":["05d9e307-0e59-ee97-3721-467d5d8c8c06"]},"value":0,"unit":""}}]},{"actionItems":[{"id":"a-71-n-3","actionTypeId":"GENERAL_DISPLAY","config":{"delay":0,"easing":"","duration":0,"target":{"selector":".popup_component","selectorGuids":["05d9e307-0e59-ee97-3721-467d5d8c8c06"]},"value":"none"}}]}],"useFirstGroupAsInitialState":false,"createdOn":1644220869174},"a-77":{"id":"a-77","title":"Modal 1 [Close] 4","actionItemGroups":[{"actionItems":[{"id":"a-77-n","actionTypeId":"STYLE_OPACITY","config":{"delay":0,"easing":"ease","duration":300,"target":{"selector":".popup_component","selectorGuids":["05d9e307-0e59-ee97-3721-467d5d8c8c06"]},"value":0,"unit":""}}]},{"actionItems":[{"id":"a-77-n-3","actionTypeId":"GENERAL_DISPLAY","config":{"delay":0,"easing":"","duration":0,"target":{"selector":".popup_component","selectorGuids":["05d9e307-0e59-ee97-3721-467d5d8c8c06"]},"value":"none"}}]}],"useFirstGroupAsInitialState":false,"createdOn":1644220869174},"a-80":{"id":"a-80","title":"Modal 1 [Close] 5","actionItemGroups":[{"actionItems":[{"id":"a-80-n","actionTypeId":"STYLE_OPACITY","config":{"delay":0,"easing":"ease","duration":300,"target":{"selector":".popup_component","selectorGuids":["05d9e307-0e59-ee97-3721-467d5d8c8c06"]},"value":0,"unit":""}},{"id":"a-80-n-2","actionTypeId":"TRANSFORM_MOVE","config":{"delay":0,"easing":"ease","duration":500,"target":{"selector":".modal-popup","selectorGuids":["e26c96e5-c6e0-b709-cad2-6be7a60773e7"]},"yValue":100,"xUnit":"PX","yUnit":"%","zUnit":"PX"}}]},{"actionItems":[{"id":"a-80-n-3","actionTypeId":"GENERAL_DISPLAY","config":{"delay":0,"easing":"","duration":0,"target":{"selector":".popup_component","selectorGuids":["05d9e307-0e59-ee97-3721-467d5d8c8c06"]},"value":"none"}}]}],"useFirstGroupAsInitialState":false,"createdOn":1644220869174},"a-84":{"id":"a-84","title":"Popup [Close]","actionItemGroups":[{"actionItems":[{"id":"a-84-n","actionTypeId":"STYLE_OPACITY","config":{"delay":0,"easing":"ease","duration":300,"target":{"useEventTarget":"PARENT","selector":".popup_component","selectorGuids":["05d9e307-0e59-ee97-3721-467d5d8c8c06"]},"value":0,"unit":""}},{"id":"a-84-n-2","actionTypeId":"TRANSFORM_MOVE","config":{"delay":0,"easing":"ease","duration":500,"target":{"useEventTarget":"PARENT","selector":".popup_component","selectorGuids":["05d9e307-0e59-ee97-3721-467d5d8c8c06"]},"yValue":100,"xUnit":"PX","yUnit":"%","zUnit":"PX"}}]},{"actionItems":[{"id":"a-84-n-3","actionTypeId":"GENERAL_DISPLAY","config":{"delay":0,"easing":"","duration":0,"target":{"useEventTarget":"PARENT","selector":".popup_component","selectorGuids":["05d9e307-0e59-ee97-3721-467d5d8c8c06"]},"value":"none"}}]}],"useFirstGroupAsInitialState":false,"createdOn":1644220869174}},"site":{"mediaQueries":[{"key":"main","min":992,"max":10000},{"key":"medium","min":768,"max":991},{"key":"small","min":480,"max":767},{"key":"tiny","min":0,"max":479}]}}'
);

export function PopupGeneralQuestions({ as: _Component = _Builtin.Block }) {
  _interactions.useInteractions(_interactionsData, _styles);

  return (
    <_Component
      className={_utils.cx(_styles, "popup_component", "step-2")}
      tag="div"
      id="questions-popup"
    >
      <_Builtin.FormWrapper
        className={_utils.cx(
          _styles,
          "modal-content-wrapper",
          "side-content-modal",
          "question"
        )}
        fs-formsubmit-element="form-2"
      >
        <_Builtin.FormForm
          className={_utils.cx(_styles, "popup-form", "question")}
          name="wf-form-feedback"
          data-name="feedback"
          method="get"
          id="wf-form-feedback"
        >
          <_Builtin.Block
            className={_utils.cx(_styles, "popup-header-wrapper", "question")}
            tag="div"
          >
            <_Builtin.Block
              className={_utils.cx(_styles, "text-block")}
              tag="div"
            >
              {"שמירת אירוע"}
            </_Builtin.Block>
            <_Builtin.HtmlEmbed
              className={_utils.cx(_styles, "icon-embed-custom-2")}
              value="%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22100%25%22%20height%3D%22100%25%22%20viewBox%3D%220%200%20291%2058%22%20fill%3D%22none%22%20aria-hidden%3D%22true%22%3E%0A%3Cpath%20d%3D%22M0%200L52.1421%2052.1421C55.8929%2055.8929%2060.9799%2058%2066.2843%2058H224.716C230.02%2058%20235.107%2055.8929%20238.858%2052.1421L291%200H0Z%22%20fill%3D%22currentColor%22%2F%3E%0A%3C%2Fsvg%3E"
            />
          </_Builtin.Block>
          <_Builtin.SliderWrapper
            className={_utils.cx(_styles, "form-slider")}
            navSpacing={3}
            autoplay={false}
            delay={4000}
            iconArrows={true}
            animation="slide"
            easing="ease"
            navNumbers={true}
            navShadow={false}
            navInvert={false}
            navRound={true}
            disableSwipe={true}
            duration={500}
            infinite={false}
            hideArrows={true}
            autoMax={0}
          >
            <_Builtin.SliderMask className={_utils.cx(_styles, "mask-popup")}>
              <_Builtin.SliderSlide
                className={_utils.cx(_styles, "slide-2")}
                tag="div"
              >
                <_Builtin.Block
                  className={_utils.cx(_styles, "heading-style-h2", "popup")}
                  tag="div"
                >
                  {"איך שמעתם על Weddji?"}
                </_Builtin.Block>
                <_Builtin.Block
                  className={_utils.cx(_styles, "radio-guests")}
                  tag="div"
                >
                  <_Builtin.FormRadioWrapper
                    className={_utils.cx(_styles, "guests-wrap")}
                  >
                    <_Builtin.FormRadioInput
                      className={_utils.cx(_styles, "guests-radio")}
                      type="radio"
                      name="How-did-you-hear-about-weddji"
                      value="חיפוש באינטרנט"
                      data-name="How did you hear about weddji"
                      required={false}
                      id="radio-7"
                      form={{
                        type: "radio-input",
                        name: "How did you hear about weddji",
                      }}
                      inputType="custom"
                      customClassName="w-form-formradioinput--inputType-custom"
                    />
                    <_Builtin.Image
                      className={_utils.cx(_styles, "image-3")}
                      width="auto"
                      height="auto"
                      loading="lazy"
                      alt=""
                      src="https://cdn.prod.website-files.com/668a3dd24cd68b3596880bd3/67ab4255d67fa8420c1e1eb3_pikaso_reimagine_adorable-cartoon-style-one-man-dancing-3d-render-c%20(1)%208-3%20(1).avif"
                    />
                    <_Builtin.FormInlineLabel
                      className={_utils.cx(_styles, "text-size-medium")}
                    >
                      {"חיפוש באינטרנט"}
                    </_Builtin.FormInlineLabel>
                    <_Builtin.Block
                      className={_utils.cx(_styles, "custom-checkbox")}
                      tag="div"
                    />
                  </_Builtin.FormRadioWrapper>
                  <_Builtin.FormRadioWrapper
                    className={_utils.cx(_styles, "guests-wrap")}
                  >
                    <_Builtin.FormRadioInput
                      className={_utils.cx(_styles, "guests-radio")}
                      type="radio"
                      name="How-did-you-hear-about-weddji"
                      value="חבר / אמרגן חתונה"
                      data-name="How did you hear about weddji"
                      required={false}
                      id="radio-4"
                      form={{
                        type: "radio-input",
                        name: "How did you hear about weddji",
                      }}
                      inputType="custom"
                      customClassName="w-form-formradioinput--inputType-custom"
                    />
                    <_Builtin.Image
                      className={_utils.cx(_styles, "image-3")}
                      width="auto"
                      height="auto"
                      loading="lazy"
                      alt=""
                      src="https://cdn.prod.website-files.com/668a3dd24cd68b3596880bd3/67ab425531569e7fd6269ca1_pikaso_reimagine_adorable-cartoon-style-one-man-dancing-3d-render-c%20(1)%208-2%20(1).avif"
                    />
                    <_Builtin.FormInlineLabel
                      className={_utils.cx(_styles, "text-size-medium")}
                    >
                      {"חבר / אמרגן חתונה"}
                    </_Builtin.FormInlineLabel>
                    <_Builtin.Block
                      className={_utils.cx(_styles, "custom-checkbox")}
                      tag="div"
                    />
                  </_Builtin.FormRadioWrapper>
                  <_Builtin.FormRadioWrapper
                    className={_utils.cx(_styles, "guests-wrap")}
                  >
                    <_Builtin.FormRadioInput
                      className={_utils.cx(_styles, "guests-radio")}
                      type="radio"
                      name="How-did-you-hear-about-weddji"
                      value="רשתות חבריות"
                      data-name="How did you hear about weddji"
                      required={false}
                      id="radio-8"
                      form={{
                        type: "radio-input",
                        name: "How did you hear about weddji",
                      }}
                      inputType="custom"
                      customClassName="w-form-formradioinput--inputType-custom"
                    />
                    <_Builtin.Image
                      className={_utils.cx(_styles, "image-3")}
                      width="auto"
                      height="auto"
                      loading="lazy"
                      alt=""
                      src="https://cdn.prod.website-files.com/668a3dd24cd68b3596880bd3/67ab4255edebf8cedb19d0eb_pikaso_reimagine_adorable-cartoon-style-one-man-dancing-3d-render-c%20(1)%208-1%20(1).avif"
                    />
                    <_Builtin.FormInlineLabel
                      className={_utils.cx(_styles, "text-size-medium")}
                    >
                      {"רשתות חבריות"}
                    </_Builtin.FormInlineLabel>
                    <_Builtin.Block
                      className={_utils.cx(_styles, "custom-checkbox")}
                      tag="div"
                    />
                  </_Builtin.FormRadioWrapper>
                  <_Builtin.FormRadioWrapper
                    className={_utils.cx(_styles, "guests-wrap")}
                  >
                    <_Builtin.FormRadioInput
                      className={_utils.cx(_styles, "guests-radio")}
                      type="radio"
                      name="How-did-you-hear-about-weddji"
                      value="אולם אירועים"
                      data-name="How did you hear about weddji"
                      required={true}
                      id="radio-9"
                      form={{
                        type: "radio-input",
                        name: "How did you hear about weddji",
                      }}
                      inputType="custom"
                      customClassName="w-form-formradioinput--inputType-custom"
                    />
                    <_Builtin.Image
                      className={_utils.cx(_styles, "image-3")}
                      width="auto"
                      height="auto"
                      loading="lazy"
                      alt=""
                      src="https://cdn.prod.website-files.com/668a3dd24cd68b3596880bd3/67ab4255e870b0fa20847f78_pikaso_reimagine_adorable-cartoon-style-one-man-dancing-3d-render-c%20(1)%208%20(1).avif"
                    />
                    <_Builtin.FormInlineLabel
                      className={_utils.cx(_styles, "text-size-medium")}
                    >
                      {"אולם אירועים"}
                    </_Builtin.FormInlineLabel>
                    <_Builtin.Block
                      className={_utils.cx(_styles, "custom-checkbox")}
                      tag="div"
                    />
                  </_Builtin.FormRadioWrapper>
                  <_Builtin.HtmlEmbed
                    className={_utils.cx(_styles, "hide")}
                    value="%3Cstyle%3E%0A.guests-radio.w--redirected-checked%20~%20.custom-checkbox%7B%0A%0A%20%20border-top-color%3A%20var(--base-color-brand--black)%3B%0A%20%20border-right-color%3A%20var(--base-color-brand--black)%3B%0A%20%20border-bottom-color%3A%20var(--base-color-brand--black)%3B%0A%20%20border-left-color%3A%20var(--base-color-brand--black)%3B%0A%20%20background-color%3A%20var(--base-color-brand--yellow)%3B%0A%20%20%0A%7D%0A%3C%2Fstyle%3E"
                  />
                </_Builtin.Block>
              </_Builtin.SliderSlide>
              <_Builtin.SliderSlide
                className={_utils.cx(_styles, "slide-2")}
                tag="div"
              >
                <_Builtin.Block
                  className={_utils.cx(_styles, "heading-style-h2", "popup")}
                  tag="div"
                >
                  {"מה הפיצ׳ר שהכי הייתם רוצים להוסיף?"}
                </_Builtin.Block>
                <_Builtin.Block
                  className={_utils.cx(_styles, "radio-guests", "last")}
                  tag="div"
                >
                  <_Builtin.FormRadioWrapper
                    className={_utils.cx(_styles, "guests-wrap")}
                  >
                    <_Builtin.FormRadioInput
                      className={_utils.cx(_styles, "guests-radio")}
                      type="radio"
                      name="weddji-feature-of-perforation"
                      value="סידורי הושבה"
                      data-name="weddji feature of perforation"
                      required={false}
                      id="radio-10"
                      form={{
                        type: "radio-input",
                        name: "weddji feature of perforation",
                      }}
                      inputType="custom"
                      customClassName="w-form-formradioinput--inputType-custom"
                    />
                    <_Builtin.Image
                      className={_utils.cx(_styles, "image-3")}
                      width="auto"
                      height="auto"
                      loading="lazy"
                      alt=""
                      src="https://cdn.prod.website-files.com/668a3dd24cd68b3596880bd3/67ab4255e870b0fa20847f78_pikaso_reimagine_adorable-cartoon-style-one-man-dancing-3d-render-c%20(1)%208%20(1).avif"
                    />
                    <_Builtin.FormInlineLabel
                      className={_utils.cx(_styles, "text-size-medium")}
                    >
                      {"סידורי הושבה"}
                    </_Builtin.FormInlineLabel>
                    <_Builtin.Block
                      className={_utils.cx(_styles, "custom-checkbox")}
                      tag="div"
                    />
                  </_Builtin.FormRadioWrapper>
                  <_Builtin.FormRadioWrapper
                    className={_utils.cx(_styles, "guests-wrap")}
                  >
                    <_Builtin.FormRadioInput
                      className={_utils.cx(_styles, "guests-radio")}
                      type="radio"
                      name="weddji-feature-of-perforation"
                      value="אורחים בוחרים שירים"
                      data-name="weddji feature of perforation"
                      required={false}
                      id="radio-14"
                      form={{
                        type: "radio-input",
                        name: "weddji feature of perforation",
                      }}
                      inputType="custom"
                      customClassName="w-form-formradioinput--inputType-custom"
                    />
                    <_Builtin.Image
                      className={_utils.cx(_styles, "image-3")}
                      width="auto"
                      height="auto"
                      loading="lazy"
                      alt=""
                      src="https://cdn.prod.website-files.com/668a3dd24cd68b3596880bd3/67ab4f92eadc36f85470bad6_question-2-icons2%20(1).avif"
                    />
                    <_Builtin.FormInlineLabel
                      className={_utils.cx(_styles, "text-size-medium")}
                    >
                      {"אורחים בוחרים שירים"}
                    </_Builtin.FormInlineLabel>
                    <_Builtin.Block
                      className={_utils.cx(_styles, "custom-checkbox")}
                      tag="div"
                    />
                  </_Builtin.FormRadioWrapper>
                  <_Builtin.FormRadioWrapper
                    className={_utils.cx(_styles, "guests-wrap")}
                  >
                    <_Builtin.FormRadioInput
                      className={_utils.cx(_styles, "guests-radio")}
                      type="radio"
                      name="weddji-feature-of-perforation"
                      value="מתנות באשראי"
                      data-name="weddji feature of perforation"
                      required={false}
                      id="radio-13"
                      form={{
                        type: "radio-input",
                        name: "weddji feature of perforation",
                      }}
                      inputType="custom"
                      customClassName="w-form-formradioinput--inputType-custom"
                    />
                    <_Builtin.Image
                      className={_utils.cx(_styles, "image-3")}
                      width="auto"
                      height="auto"
                      loading="lazy"
                      alt=""
                      src="https://cdn.prod.website-files.com/668a3dd24cd68b3596880bd3/67ab4f92e46e3dc2fbb8da70_question-2-icons1%20(1).avif"
                    />
                    <_Builtin.FormInlineLabel
                      className={_utils.cx(_styles, "text-size-medium")}
                    >
                      {"מתנות באשראי"}
                    </_Builtin.FormInlineLabel>
                    <_Builtin.Block
                      className={_utils.cx(_styles, "custom-checkbox")}
                      tag="div"
                    />
                  </_Builtin.FormRadioWrapper>
                  <_Builtin.FormRadioWrapper
                    className={_utils.cx(_styles, "guests-wrap")}
                  >
                    <_Builtin.FormRadioInput
                      className={_utils.cx(_styles, "guests-radio")}
                      type="radio"
                      name="weddji-feature-of-perforation"
                      value="מפת טרמפים לאורחים"
                      data-name="weddji feature of perforation"
                      required={true}
                      id="radio-16"
                      form={{
                        type: "radio-input",
                        name: "weddji feature of perforation",
                      }}
                      inputType="custom"
                      customClassName="w-form-formradioinput--inputType-custom"
                    />
                    <_Builtin.Image
                      className={_utils.cx(_styles, "image-3")}
                      width="auto"
                      height="auto"
                      loading="lazy"
                      alt=""
                      src="https://cdn.prod.website-files.com/668a3dd24cd68b3596880bd3/67ab4f92cfa9a711f7bbd92b_question-2-icons3%20(1).avif"
                    />
                    <_Builtin.FormInlineLabel
                      className={_utils.cx(_styles, "text-size-medium")}
                    >
                      {"מפת טרמפים לאורחים"}
                    </_Builtin.FormInlineLabel>
                    <_Builtin.Block
                      className={_utils.cx(_styles, "custom-checkbox")}
                      tag="div"
                    />
                  </_Builtin.FormRadioWrapper>
                  <_Builtin.HtmlEmbed
                    className={_utils.cx(_styles, "hide")}
                    value="%3Cstyle%3E%0A.guests-radio.w--redirected-checked%20~%20.custom-checkbox%7B%0A%0A%20%20border-top-color%3A%20var(--base-color-brand--black)%3B%0A%20%20border-right-color%3A%20var(--base-color-brand--black)%3B%0A%20%20border-bottom-color%3A%20var(--base-color-brand--black)%3B%0A%20%20border-left-color%3A%20var(--base-color-brand--black)%3B%0A%20%20background-color%3A%20var(--base-color-brand--yellow)%3B%0A%20%20%0A%7D%0A%3C%2Fstyle%3E"
                  />
                </_Builtin.Block>
                <_Builtin.Block
                  className={_utils.cx(_styles, "buton-spacer")}
                  tag="div"
                />
                <_Builtin.FormButton
                  className={_utils.cx(_styles, "button", "popup", "submit")}
                  type="submit"
                  value="המשך לתשלום"
                  data-wait="רק שנייה..."
                  id="submit-questions"
                />
              </_Builtin.SliderSlide>
            </_Builtin.SliderMask>
            <_Builtin.SliderArrow
              className={_utils.cx(_styles, "hide")}
              dir="left"
            >
              <_Builtin.Block tag="div">
                {"This is some text inside of a div block."}
              </_Builtin.Block>
              <_Builtin.Icon
                widget={{
                  type: "icon",
                  icon: "slider-left",
                }}
              />
            </_Builtin.SliderArrow>
            <_Builtin.SliderArrow
              className={_utils.cx(_styles, "button", "popup")}
              dir="right"
            >
              <_Builtin.Block tag="div">{"המשך"}</_Builtin.Block>
            </_Builtin.SliderArrow>
            <_Builtin.SliderNav className={_utils.cx(_styles, "hide")} />
          </_Builtin.SliderWrapper>
        </_Builtin.FormForm>
        <_Builtin.FormSuccessMessage>
          <_Builtin.Block tag="div">
            {"Thank you! Your submission has been received!"}
          </_Builtin.Block>
        </_Builtin.FormSuccessMessage>
        <_Builtin.FormErrorMessage>
          <_Builtin.Block tag="div">
            {"Oops! Something went wrong while submitting the form."}
          </_Builtin.Block>
        </_Builtin.FormErrorMessage>
      </_Builtin.FormWrapper>
      <_Builtin.Link
        className={_utils.cx(_styles, "modal1_close-button")}
        data-w-id="57e65c5d-f8a3-adc8-3047-4ec4fb69ea4b"
        button={false}
        block="inline"
        options={{
          href: "#",
        }}
      >
        <_Builtin.Image
          className={_utils.cx(_styles, "hide-mobile-landscape")}
          loading="lazy"
          width="auto"
          height="auto"
          alt=""
          src="https://cdn.prod.website-files.com/668a3dd24cd68b3596880bd3/66aa163f3933522792a4749e_icon_close-modal-white.svg"
        />
        <_Builtin.Image
          className={_utils.cx(_styles, "show-mobile-landscape")}
          loading="lazy"
          width="auto"
          height="auto"
          alt=""
          src="https://cdn.prod.website-files.com/668a3dd24cd68b3596880bd3/66aa163e3933522792a4749a_icon_close-modal.svg"
        />
      </_Builtin.Link>
      <_Builtin.Block
        className={_utils.cx(_styles, "modal-background-overlay")}
        data-w-id="6c7e9d8c-5434-a766-56eb-0eb4aed20833"
        tag="div"
      />
    </_Component>
  );
}
