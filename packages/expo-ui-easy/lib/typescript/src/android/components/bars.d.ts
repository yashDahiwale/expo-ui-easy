import { type ComponentProps } from 'react';
import * as Expo from '@expo/ui/jetpack-compose';
import type { Statics } from '../internal/statics.js';
import { type NativeComponent } from '../internal/wrap.js';
declare const NavigationItem: NativeComponent<typeof Expo.NavigationBarItem, {}>;
declare const NavigationBar: NativeComponent<typeof Expo.NavigationBar, {}>;
type BottomNavigationBarComponent = typeof NavigationBar & {
    Item: typeof NavigationItem & Statics<typeof Expo.NavigationBarItem>;
};
export declare const BottomNavigationBar: BottomNavigationBarComponent;
export type BottomNavigationBarProps = ComponentProps<typeof BottomNavigationBar>;
export type BottomNavigationBarItemProps = ComponentProps<typeof BottomNavigationBar.Item>;
export declare const FloatingToolbar: NativeComponent<typeof Expo.HorizontalFloatingToolbar>;
export type FloatingToolbarProps = ComponentProps<typeof FloatingToolbar>;
export {};
//# sourceMappingURL=bars.d.ts.map