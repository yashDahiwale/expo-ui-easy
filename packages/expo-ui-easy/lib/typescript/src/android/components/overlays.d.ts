import { type ComponentProps, type ReactNode } from 'react';
import * as Expo from '@expo/ui/jetpack-compose';
import { type NativeComponent } from '../internal/wrap.js';
export declare const BottomSheet: NativeComponent<typeof Expo.ModalBottomSheet>;
export type BottomSheetProps = ComponentProps<typeof BottomSheet>;
export type BottomSheetRef = Expo.ModalBottomSheetRef;
declare const NativeSnackbarHost: NativeComponent<typeof Expo.SnackbarHost, {}>;
declare const SnackbarBody: NativeComponent<typeof Expo.Snackbar, {}>;
type HostProps = Omit<ComponentProps<typeof NativeSnackbarHost>, 'children' | 'modifiers'>;
type BodyProps = ComponentProps<typeof SnackbarBody>;
export type SnackbarProps = HostProps & BodyProps & {
    /** Modifiers applied to the snackbar host. `modifiers` continues to style the snackbar body. */
    hostModifiers?: BodyProps['modifiers'];
};
declare function SnackbarComponent(props: SnackbarProps): ReactNode;
export declare const Snackbar: import("react").MemoExoticComponent<typeof SnackbarComponent>;
export type SnackbarRef = Expo.SnackbarHostRef;
export declare const Tooltip: NativeComponent<typeof Expo.TooltipBox>;
export type TooltipProps = ComponentProps<typeof Tooltip>;
export type TooltipRef = Expo.TooltipBoxRef;
export {};
//# sourceMappingURL=overlays.d.ts.map