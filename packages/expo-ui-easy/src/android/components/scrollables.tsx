import * as Expo from '@expo/ui/jetpack-compose';
import { wrap, type NativeComponent } from '../internal/wrap';

const STRETCH = { hostProps: { matchContents: { vertical: true } }, style: { alignSelf: 'stretch' } } as const;

export const PagerView: NativeComponent<typeof Expo.HorizontalPager> = wrap(Expo.HorizontalPager, {
  displayName: 'PagerView',
  hostDefaults: STRETCH,
});
export type PagerViewProps = React.ComponentProps<typeof PagerView>;
export type PagerViewHandle = Expo.HorizontalPagerHandle;
export type PagerViewDragInteraction = Parameters<NonNullable<PagerViewProps['onDragInteraction']>>[0];
