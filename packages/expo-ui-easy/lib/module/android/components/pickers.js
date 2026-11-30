"use strict";

import { memo } from 'react';
import * as Expo from '@expo/ui/jetpack-compose';
import { fillMaxWidth } from '@expo/ui/jetpack-compose/modifiers';
import { wrap } from "../internal/wrap.js";
import { jsx as _jsx } from "react/jsx-runtime";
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
const RANGE_PICKER = {
  hostProps: {
    matchContents: false
  },
  style: {
    alignSelf: 'stretch',
    height: 480
  }
};
const FILL_WIDTH = [fillMaxWidth()];
const Inline = wrap(Expo.DateTimePicker, {
  displayName: 'DateTimePicker',
  hostDefaults: STRETCH,
  leadingModifiers: FILL_WIDTH
});
const InlineRange = wrap(Expo.DateRangePicker, {
  displayName: 'DateTimePicker',
  hostDefaults: RANGE_PICKER,
  leadingModifiers: FILL_WIDTH
});
const DateDialog = wrap(Expo.DatePickerDialog, {
  displayName: 'DateTimePicker'
});
const RangeDialog = wrap(Expo.DateRangePickerDialog, {
  displayName: 'DateTimePicker'
});
const TimeDialog = wrap(Expo.TimePickerDialog, {
  displayName: 'DateTimePicker'
});
function Picker(props) {
  const {
    type = 'date',
    dialog = false,
    ...rest
  } = props;
  if (type === 'range') {
    return dialog ? /*#__PURE__*/_jsx(RangeDialog, {
      ...rest
    }) : /*#__PURE__*/_jsx(InlineRange, {
      ...rest
    });
  }
  if (dialog) {
    return type === 'time' ? /*#__PURE__*/_jsx(TimeDialog, {
      ...rest
    }) : /*#__PURE__*/_jsx(DateDialog, {
      ...rest
    });
  }
  return /*#__PURE__*/_jsx(Inline, {
    ...rest,
    displayedComponents: type === 'time' ? 'hourAndMinute' : type === 'date-time' ? 'dateAndTime' : 'date'
  });
}
export const DateTimePicker = /*#__PURE__*/memo(Picker);
DateTimePicker.displayName = 'DateTimePicker';
//# sourceMappingURL=pickers.js.map