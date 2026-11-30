import { type ComponentProps, type ReactNode } from 'react';
import * as Expo from '@expo/ui/jetpack-compose';
import { type Statics } from '../internal/statics.js';
declare const Dropdown: import("../index.js").NativeComponent<typeof Expo.DropdownMenu, {}>;
declare const Popup: import("../index.js").NativeComponent<typeof Expo.DropdownMenuPopup, {}>;
declare const ExposedBox: import("../index.js").NativeComponent<typeof Expo.ExposedDropdownMenuBox, {}>;
declare const ExposedContent: import("../index.js").NativeComponent<typeof Expo.ExposedDropdownMenu, {}>;
declare const Group: import("../index.js").NativeComponent<typeof Expo.DropdownMenuGroup, {}>;
declare const Item: import("../index.js").NativeComponent<typeof Expo.DropdownMenuItem, {}>;
declare const SelectableItem: import("../index.js").NativeComponent<typeof Expo.SelectableDropdownMenuItem, {}>;
type DropdownProps = ComponentProps<typeof Dropdown> & {
    variant?: 'dropdown';
};
type PopupProps = ComponentProps<typeof Popup> & {
    variant: 'popup';
};
type ExposedProps = ComponentProps<typeof ExposedBox> & {
    variant: 'exposed';
};
export type MenuProps = DropdownProps | PopupProps | ExposedProps;
type ItemProps = (ComponentProps<typeof Item> & {
    selected?: never;
}) | ComponentProps<typeof SelectableItem>;
declare function ItemComponent(props: ItemProps): ReactNode;
declare const MenuItem: import("react").MemoExoticComponent<typeof ItemComponent>;
declare function MenuComponent(props: MenuProps): ReactNode;
type MenuComponentType = typeof MenuComponent & {
    Trigger: typeof Expo.DropdownMenu.Trigger;
    Items: typeof Expo.DropdownMenu.Items;
    Preview: typeof Expo.DropdownMenu.Preview;
    Content: typeof ExposedContent;
    Group: typeof Group;
    Item: typeof MenuItem & Statics<typeof Expo.DropdownMenuItem>;
};
export declare const Menu: MenuComponentType;
export {};
//# sourceMappingURL=menus.d.ts.map