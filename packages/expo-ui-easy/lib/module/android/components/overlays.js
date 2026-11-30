"use strict";

import { memo } from 'react';
import * as Expo from '@expo/ui/jetpack-compose';
import { wrap } from "../internal/wrap.js";
import { jsx as _jsx } from "react/jsx-runtime";
const NativeBottomSheet = wrap(Expo.ModalBottomSheet, {
  displayName: 'BottomSheet'
});
export const BottomSheet = NativeBottomSheet;
const NativeSnackbarHost = wrap(Expo.SnackbarHost, {
  displayName: 'Snackbar'
});
const SnackbarBody = wrap(Expo.Snackbar, {
  displayName: 'Snackbar'
});
function SnackbarComponent(props) {
  const {
    containerColor,
    contentColor,
    actionContentColor,
    dismissActionContentColor,
    actionOnNewLine,
    modifiers,
    hostModifiers,
    ...host
  } = props;
  return /*#__PURE__*/_jsx(NativeSnackbarHost, {
    ...host,
    ...(hostModifiers !== undefined ? {
      modifiers: hostModifiers
    } : {}),
    children: /*#__PURE__*/_jsx(SnackbarBody, {
      ...(containerColor !== undefined ? {
        containerColor
      } : {}),
      ...(contentColor !== undefined ? {
        contentColor
      } : {}),
      ...(actionContentColor !== undefined ? {
        actionContentColor
      } : {}),
      ...(dismissActionContentColor !== undefined ? {
        dismissActionContentColor
      } : {}),
      ...(actionOnNewLine !== undefined ? {
        actionOnNewLine
      } : {}),
      ...(modifiers !== undefined ? {
        modifiers
      } : {})
    })
  });
}
export const Snackbar = /*#__PURE__*/memo(SnackbarComponent);
Snackbar.displayName = 'Snackbar';
export const Tooltip = wrap(Expo.TooltipBox, {
  displayName: 'Tooltip'
});
//# sourceMappingURL=overlays.js.map