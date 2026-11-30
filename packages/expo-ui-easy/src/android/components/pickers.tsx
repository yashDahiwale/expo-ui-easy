import { memo, type ComponentProps, type FC, type MemoExoticComponent, type ReactNode } from 'react';
import * as Expo from '@expo/ui/jetpack-compose';
import { fillMaxWidth, type ModifierConfig } from '@expo/ui/jetpack-compose/modifiers';
import { wrap } from '../internal/wrap';

const STRETCH = { hostProps: { matchContents: { vertical: true } }, style: { alignSelf: 'stretch' } } as const;
const RANGE_PICKER = { hostProps: { matchContents: false }, style: { alignSelf: 'stretch', height: 480 } } as const;
const FILL_WIDTH: readonly ModifierConfig[] = [fillMaxWidth()];

const Inline = wrap(Expo.DateTimePicker, {
  displayName: 'DateTimePicker',
  hostDefaults: STRETCH,
  leadingModifiers: FILL_WIDTH,
});
const InlineRange = wrap(Expo.DateRangePicker, {
  displayName: 'DateTimePicker',
  hostDefaults: RANGE_PICKER,
  leadingModifiers: FILL_WIDTH,
});
const DateDialog = wrap(Expo.DatePickerDialog, { displayName: 'DateTimePicker' });
const RangeDialog = wrap(Expo.DateRangePickerDialog, { displayName: 'DateTimePicker' });
const TimeDialog = wrap(Expo.TimePickerDialog, { displayName: 'DateTimePicker' });

type InlineSingleProps = Omit<ComponentProps<typeof Inline>, 'displayedComponents'> & {
  type?: 'date' | 'time' | 'date-time';
  dialog?: false;
};
type InlineRangeProps = ComponentProps<typeof InlineRange> & {
  type: 'range';
  dialog?: false;
};
type DateDialogProps = Omit<ComponentProps<typeof DateDialog>, 'displayedComponents'> & {
  type?: 'date';
  dialog: true;
};
type TimeDialogProps = ComponentProps<typeof TimeDialog> & {
  type: 'time';
  dialog: true;
};
type RangeDialogProps = ComponentProps<typeof RangeDialog> & {
  type: 'range';
  dialog: true;
};

export type DateTimePickerProps =
  | InlineSingleProps
  | InlineRangeProps
  | DateDialogProps
  | TimeDialogProps
  | RangeDialogProps;

function Picker(props: DateTimePickerProps): ReactNode {
  const { type = 'date', dialog = false, ...rest } = props;
  if (type === 'range') {
    return dialog
      ? <RangeDialog {...(rest as ComponentProps<typeof RangeDialog>)} />
      : <InlineRange {...(rest as ComponentProps<typeof InlineRange>)} />;
  }
  if (dialog) {
    return type === 'time'
      ? <TimeDialog {...(rest as ComponentProps<typeof TimeDialog>)} />
      : <DateDialog {...(rest as ComponentProps<typeof DateDialog>)} />;
  }
  return (
    <Inline
      {...(rest as ComponentProps<typeof Inline>)}
      displayedComponents={type === 'time' ? 'hourAndMinute' : type === 'date-time' ? 'dateAndTime' : 'date'}
    />
  );
}

export const DateTimePicker = memo(Picker) as MemoExoticComponent<FC<DateTimePickerProps>>;
DateTimePicker.displayName = 'DateTimePicker';
