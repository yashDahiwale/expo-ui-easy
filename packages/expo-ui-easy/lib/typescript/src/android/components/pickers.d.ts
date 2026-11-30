import { type ComponentProps, type FC, type MemoExoticComponent } from 'react';
import * as Expo from '@expo/ui/jetpack-compose';
declare const Inline: import("../index.js").NativeComponent<typeof Expo.DateTimePicker, {}>;
declare const InlineRange: import("../index.js").NativeComponent<typeof Expo.DateRangePicker, {}>;
declare const DateDialog: import("../index.js").NativeComponent<typeof Expo.DatePickerDialog, {}>;
declare const RangeDialog: import("../index.js").NativeComponent<typeof Expo.DateRangePickerDialog, {}>;
declare const TimeDialog: import("../index.js").NativeComponent<typeof Expo.TimePickerDialog, {}>;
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
export type DateTimePickerProps = InlineSingleProps | InlineRangeProps | DateDialogProps | TimeDialogProps | RangeDialogProps;
export declare const DateTimePicker: MemoExoticComponent<FC<DateTimePickerProps>>;
export {};
//# sourceMappingURL=pickers.d.ts.map