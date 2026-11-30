"use strict";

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
export const PagerView = wrap(Expo.HorizontalPager, {
  displayName: 'PagerView',
  hostDefaults: STRETCH
});
//# sourceMappingURL=scrollables.js.map