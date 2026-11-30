import { memo, type ComponentProps, type ReactNode } from 'react';
import * as Expo from '@expo/ui/jetpack-compose';
import { wrap, type NativeComponent } from '../internal/wrap';

const NativeBottomSheet = wrap(Expo.ModalBottomSheet, { displayName: 'BottomSheet' });
export const BottomSheet: NativeComponent<typeof Expo.ModalBottomSheet> = NativeBottomSheet;
export type BottomSheetProps = ComponentProps<typeof BottomSheet>;
export type BottomSheetRef = Expo.ModalBottomSheetRef;

const NativeSnackbarHost = wrap(Expo.SnackbarHost, { displayName: 'Snackbar' });
const SnackbarBody = wrap(Expo.Snackbar, { displayName: 'Snackbar' });
type HostProps = Omit<ComponentProps<typeof NativeSnackbarHost>, 'children' | 'modifiers'>;
type BodyProps = ComponentProps<typeof SnackbarBody>;

export type SnackbarProps = HostProps & BodyProps & {
  /** Modifiers applied to the snackbar host. `modifiers` continues to style the snackbar body. */
  hostModifiers?: BodyProps['modifiers'];
};

function SnackbarComponent(props: SnackbarProps): ReactNode {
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
  return (
    <NativeSnackbarHost {...host} {...(hostModifiers !== undefined ? { modifiers: hostModifiers } : {})}>
      <SnackbarBody
        {...(containerColor !== undefined ? { containerColor } : {})}
        {...(contentColor !== undefined ? { contentColor } : {})}
        {...(actionContentColor !== undefined ? { actionContentColor } : {})}
        {...(dismissActionContentColor !== undefined ? { dismissActionContentColor } : {})}
        {...(actionOnNewLine !== undefined ? { actionOnNewLine } : {})}
        {...(modifiers !== undefined ? { modifiers } : {})}
      />
    </NativeSnackbarHost>
  );
}

export const Snackbar = memo(SnackbarComponent);
Snackbar.displayName = 'Snackbar';
export type SnackbarRef = Expo.SnackbarHostRef;

export const Tooltip: NativeComponent<typeof Expo.TooltipBox> = wrap(Expo.TooltipBox, { displayName: 'Tooltip' });
export type TooltipProps = ComponentProps<typeof Tooltip>;
export type TooltipRef = Expo.TooltipBoxRef;
