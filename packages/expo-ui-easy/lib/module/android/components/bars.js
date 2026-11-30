"use strict";

import { memo } from 'react';
import * as Expo from '@expo/ui/jetpack-compose';
import { wrap } from "../internal/wrap.js";
const STRETCH = {
  hostProps: {
    matchContents: {
      vertical: true
    }
  },
  style: {
    alignSelf: 'stretch'
  }
};
const NavigationItem = wrap(Expo.NavigationBarItem, {
  displayName: 'BottomNavigationBar.Item'
});
const NavigationBar = wrap(Expo.NavigationBar, {
  displayName: 'BottomNavigationBar',
  hostDefaults: STRETCH
});
const MemoizedNavigationBar = /*#__PURE__*/memo(NavigationBar);
MemoizedNavigationBar.displayName = 'BottomNavigationBar';
export const BottomNavigationBar = MemoizedNavigationBar;
BottomNavigationBar.Item = NavigationItem;
export const FloatingToolbar = wrap(Expo.HorizontalFloatingToolbar, {
  displayName: 'FloatingToolbar',
  hostDefaults: STRETCH
});
//# sourceMappingURL=bars.js.map