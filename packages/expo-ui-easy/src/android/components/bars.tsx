import { memo, type ComponentProps } from 'react';
import * as Expo from '@expo/ui/jetpack-compose';
import type { Statics } from '../internal/statics';
import { wrap, type NativeComponent } from '../internal/wrap';

const STRETCH = { hostProps: { matchContents: { vertical: true } }, style: { alignSelf: 'stretch' } } as const;

const NavigationItem = wrap(Expo.NavigationBarItem, { displayName: 'BottomNavigationBar.Item' });
const NavigationBar = wrap(Expo.NavigationBar, {
  displayName: 'BottomNavigationBar',
  hostDefaults: STRETCH,
});

type BottomNavigationBarComponent = typeof NavigationBar & {
  Item: typeof NavigationItem & Statics<typeof Expo.NavigationBarItem>;
};

const MemoizedNavigationBar = memo(NavigationBar);
MemoizedNavigationBar.displayName = 'BottomNavigationBar';
export const BottomNavigationBar = MemoizedNavigationBar as unknown as BottomNavigationBarComponent;
BottomNavigationBar.Item = NavigationItem;
export type BottomNavigationBarProps = ComponentProps<typeof BottomNavigationBar>;
export type BottomNavigationBarItemProps = ComponentProps<typeof BottomNavigationBar.Item>;

export const FloatingToolbar: NativeComponent<typeof Expo.HorizontalFloatingToolbar> =
  wrap(Expo.HorizontalFloatingToolbar, {
    displayName: 'FloatingToolbar',
    hostDefaults: STRETCH,
  });
export type FloatingToolbarProps = ComponentProps<typeof FloatingToolbar>;
