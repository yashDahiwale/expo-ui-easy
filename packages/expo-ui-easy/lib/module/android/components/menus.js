"use strict";

import { memo } from 'react';
import * as Expo from '@expo/ui/jetpack-compose';
import { copyStatics } from "../internal/statics.js";
import { wrap } from "../internal/wrap.js";
import { jsx as _jsx } from "react/jsx-runtime";
const Dropdown = wrap(Expo.DropdownMenu, {
  displayName: 'Menu',
  hostStyleProp: 'containerStyle'
});
const Popup = wrap(Expo.DropdownMenuPopup, {
  displayName: 'Menu'
});
const ExposedBox = wrap(Expo.ExposedDropdownMenuBox, {
  displayName: 'Menu'
});
const ExposedContent = wrap(Expo.ExposedDropdownMenu, {
  displayName: 'Menu.Content'
});
const Group = wrap(Expo.DropdownMenuGroup, {
  displayName: 'Menu.Group'
});
const Item = wrap(Expo.DropdownMenuItem, {
  displayName: 'Menu.Item'
});
const SelectableItem = wrap(Expo.SelectableDropdownMenuItem, {
  displayName: 'Menu.Item'
});
function ItemComponent(props) {
  const Selected = props.selected === undefined ? Item : SelectableItem;
  return /*#__PURE__*/_jsx(Selected, {
    ...props
  });
}
const MenuItem = /*#__PURE__*/memo(ItemComponent);
MenuItem.displayName = 'Menu.Item';
copyStatics(Expo.DropdownMenuItem, MenuItem);
function MenuComponent(props) {
  const {
    variant = 'dropdown',
    ...rest
  } = props;
  if (variant === 'popup') return /*#__PURE__*/_jsx(Popup, {
    ...rest
  });
  if (variant === 'exposed') return /*#__PURE__*/_jsx(ExposedBox, {
    ...rest
  });
  return /*#__PURE__*/_jsx(Dropdown, {
    ...rest
  });
}
const MemoizedMenu = /*#__PURE__*/memo(MenuComponent);
MemoizedMenu.displayName = 'Menu';
export const Menu = MemoizedMenu;
Menu.Trigger = Expo.DropdownMenu.Trigger;
Menu.Items = Expo.DropdownMenu.Items;
Menu.Preview = Expo.DropdownMenu.Preview;
Menu.Content = ExposedContent;
Menu.Group = Group;
Menu.Item = MenuItem;
//# sourceMappingURL=menus.js.map