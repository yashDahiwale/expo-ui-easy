import type { ComponentType } from 'react';

export type CategoryKey =
  | 'buttons'
  | 'text'
  | 'selection'
  | 'sliders'
  | 'progress'
  | 'layout'
  | 'media'
  | 'scrollables'
  | 'overlays'
  | 'bars'
  | 'pickers'
  | 'host';

export interface Category {
  key: CategoryKey;
  title: string;
}

/** Order of the sections in the component index. */
export const CATEGORIES: readonly Category[] = [
  { key: 'buttons', title: 'Buttons' },
  { key: 'text', title: 'Text and input' },
  { key: 'selection', title: 'Selection and toggles' },
  { key: 'sliders', title: 'Sliders' },
  { key: 'progress', title: 'Progress and loading' },
  { key: 'layout', title: 'Layout and containers' },
  { key: 'media', title: 'Icons, images and animation' },
  { key: 'scrollables', title: 'Lists and scrollables' },
  { key: 'overlays', title: 'Dialogs, sheets and menus' },
  { key: 'bars', title: 'Bars and navigation' },
  { key: 'pickers', title: 'Date and time pickers' },
  { key: 'host', title: 'Host' },
];

export interface ComponentEntry {
  /** The public export name, exactly as imported from `expo-ui-easy`. */
  name: string;
  /** URL segment: `/component/<slug>`. */
  slug: string;
  category: CategoryKey;
  summary: string;
  /** Native Expo UI view names the demo needs; the index flags the row when the running app lacks them. */
  requires?: readonly string[];
  /** Set when this component is shown through its parent's demo (slot children, rows, items). */
  partOf?: string;
  /** Screens that manage their own scrolling (full-height lists) opt out of the page ScrollView. */
  scroll: boolean;
  /** Path of the demo file, relative to the repository root, for the "View source" link. */
  source: string;
  /**
   * Loaded lazily so the index never imports the Android-only library (it throws at import time
   * on iOS and web).
   */
  load: () => ComponentType;
}

export interface Tool {
  slug: string;
  title: string;
  summary: string;
}

/** Non-component screens. */
export const TOOLS: readonly Tool[] = [
  {
    slug: 'stress',
    title: 'Stress test',
    summary: 'Mount hundreds to 10,000 controls, flip them all, burst-update, and compare Native vs React Native strategies.',
  },
];

interface DemoRef {
  source: string;
  load: () => ComponentType;
}

/** Binds a demo module so entries can name demos by their export, checked at compile time. */
function demos<M extends object>(file: string, loadModule: () => M) {
  return (name: keyof M & string): DemoRef => ({
    source: `example/src/demos/${file}.tsx`,
    load: () => loadModule()[name] as ComponentType,
  });
}

const buttons = demos('buttons', () => require('./demos/buttons') as typeof import('./demos/buttons'));
const text = demos('text', () => require('./demos/text') as typeof import('./demos/text'));
const selection = demos('selection', () => require('./demos/selection') as typeof import('./demos/selection'));
const chips = demos('chips', () => require('./demos/chips') as typeof import('./demos/chips'));
const sliders = demos('sliders', () => require('./demos/sliders') as typeof import('./demos/sliders'));
const progress = demos('progress', () => require('./demos/progress') as typeof import('./demos/progress'));
const layout = demos('layout', () => require('./demos/layout') as typeof import('./demos/layout'));
const media = demos('media', () => require('./demos/media') as typeof import('./demos/media'));
const scrollables = demos('scrollables', () => require('./demos/scrollables') as typeof import('./demos/scrollables'));
const nativeList = demos('native-list', () => require('./demos/native-list') as typeof import('./demos/native-list'));
const overlays = demos('overlays', () => require('./demos/overlays') as typeof import('./demos/overlays'));
const menus = demos('menus', () => require('./demos/menus') as typeof import('./demos/menus'));
const bars = demos('bars', () => require('./demos/bars') as typeof import('./demos/bars'));
const pickers = demos('pickers', () => require('./demos/pickers') as typeof import('./demos/pickers'));
const host = demos('host', () => require('./demos/host') as typeof import('./demos/host'));

export const kebab = (name: string): string =>
  name
    .replace(/([a-z0-9])([A-Z])/g, '$1-$2')
    .replace(/([A-Z]+)([A-Z][a-z])/g, '$1-$2')
    .toLowerCase();

interface Options {
  requires?: readonly string[];
  partOf?: string;
  scroll?: boolean;
}

function component(name: string, category: CategoryKey, summary: string, demo: DemoRef, options: Options = {}): ComponentEntry {
  return {
    name,
    slug: kebab(name),
    category,
    summary,
    scroll: options.scroll ?? true,
    source: demo.source,
    load: demo.load,
    ...(options.requires !== undefined ? { requires: options.requires } : null),
    ...(options.partOf !== undefined ? { partOf: options.partOf } : null),
  };
}

/** Every public component of `expo-ui-easy`, one row each. A test keeps this in step with the package manifest. */
export const COMPONENTS: readonly ComponentEntry[] = [
  // --- buttons
  component('Button', 'buttons', 'One button, five variants: filled, tonal, outlined, elevated and text. Optional start and end icons.', buttons('ButtonDemo')),
  component('IconButton', 'buttons', 'An icon-only button: standard, filled, tonal or outlined.', buttons('IconButtonDemo')),
  component('FloatingActionButton', 'buttons', 'A floating action button in four sizes, including the extended one with a label.', buttons('FloatingActionButtonDemo')),
  component('SplitButtonLayout', 'buttons', 'A primary action with an attached trailing toggle, as in a split button.', buttons('SplitButtonLayoutDemo'), {
    requires: ['SplitButtonLayoutView', 'SplitButtonLeadingButtonView', 'SplitButtonTrailingButtonView'],
  }),

  // --- text
  component('Text', 'text', 'Native text with Material3 type roles, Expo text styles, truncation and nested spans.', text('TextDemo')),
  component('TextField', 'text', 'A filled, outlined or basic text field with React Native input names, slots and an imperative ref.', text('TextFieldDemo')),

  // --- selection
  component('Switch', 'selection', 'A controlled or native-state switch with Material3 colors and thumb content.', selection('SwitchDemo')),
  component('Checkbox', 'selection', 'A standard or tri-state checkbox with custom colors.', selection('CheckboxDemo')),
  component('RadioButton', 'selection', 'A single-choice radio button.', selection('RadioButtonDemo')),
  component('ToggleButton', 'selection', 'A toggleable text button.', selection('ToggleButtonDemo')),
  component('IconToggleButton', 'selection', 'A toggleable icon button: standard, filled or outlined.', selection('IconToggleButtonDemo')),
  component('SegmentedButton', 'selection', 'Connected buttons for single or multiple choice.', selection('SegmentedButtonDemo')),
  component('Chip', 'selection', 'An assist, filter, input or suggestion chip.', chips('ChipDemo')),

  // --- sliders
  component('Slider', 'sliders', 'A standard, range or vertical slider with limits, colors and custom thumbs and track.', sliders('SliderDemo')),

  // --- progress
  component('ProgressIndicator', 'progress', 'Circular or linear progress, with standard or wavy animation.', progress('CircularProgressIndicatorDemo')),
  component('LoadingIndicator', 'progress', 'A morphing-shape loader, plain or inside a container.', progress('LoadingIndicatorDemo')),

  // --- layout
  component('Row', 'layout', 'Lays children out horizontally.', layout('RowDemo')),
  component('Column', 'layout', 'Lays children out vertically.', layout('ColumnDemo')),
  component('Box', 'layout', 'Stacks children and aligns them inside the box.', layout('BoxDemo')),
  component('FlowRow', 'layout', 'A row that wraps onto new lines.', layout('FlowRowDemo')),
  component('Spacer', 'layout', 'Empty space, or flexible space with a weight.', layout('SpacerDemo')),
  component('Surface', 'layout', 'A colored, optionally pressable or selectable container.', layout('SurfaceDemo')),
  component('Card', 'layout', 'A container in three variants: filled, elevated and outlined.', layout('CardDemo')),
  component('ListItem', 'layout', 'A list row with headline, supporting text and leading and trailing content.', layout('ListItemDemo')),
  component('Divider', 'layout', 'A horizontal or vertical dividing line.', layout('DividerDemo')),
  component('Badge', 'layout', 'A status badge, optionally anchored to the corner of other content.', layout('BadgeDemo')),

  // --- media
  component('Icon', 'media', 'A vector icon from an XML drawable or a Material Symbol.', media('IconDemo')),
  component('Image', 'media', 'An image from a URI with content scale and alpha.', media('ImageDemo')),
  component('AnimatedVisibility', 'media', 'Animates content in and out with enter and exit transitions.', media('AnimatedVisibilityDemo')),

  // --- scrollables
  component('LazyColumn', 'scrollables', 'A recycling vertical list: only visible rows are composed.', scrollables('LazyColumnDemo')),
  component('LazyRow', 'scrollables', 'A recycling horizontal list.', scrollables('LazyRowDemo')),
  component('PagerView', 'scrollables', 'Swipeable pages with callbacks and imperative navigation.', scrollables('HorizontalPagerDemo')),
  component('Carousel', 'scrollables', 'Multi-browse, uncontained or centered-hero carousels.', scrollables('CarouselDemo')),
  component('PullToRefreshBox', 'scrollables', 'Pull-to-refresh around scrollable content.', scrollables('PullToRefreshBoxDemo')),
  component('NativeList', 'scrollables', 'A FlatList-style list on one Host with a recycling LazyColumn.', nativeList('NativeListDemo'), { scroll: false }),

  // --- overlays
  component('AlertDialog', 'overlays', 'A structured or fully custom dialog.', overlays('AlertDialogDemo')),
  component('BottomSheet', 'overlays', 'A modal bottom sheet with imperative expand and hide methods.', overlays('BottomSheetDemo')),
  component('Menu', 'overlays', 'Dropdown, popup or exposed menus with item and group slots.', menus('DropdownMenuDemo')),
  component('Snackbar', 'overlays', 'A queued snackbar host with inline message styling.', overlays('SnackbarHostDemo')),
  component('Tooltip', 'overlays', 'Plain or rich tooltips on long press or from code.', overlays('TooltipDemo'), { requires: ['TooltipBoxView', 'PlainTooltipView', 'RichTooltipView'] }),

  // --- bars
  component('TopAppBar', 'bars', 'A top app bar with navigation icon, title and actions.', bars('TopAppBarDemo'), { requires: ['TopAppBarView'] }),
  component('BottomNavigationBar', 'bars', 'A bottom navigation bar with destinations exposed as BottomNavigationBar.Item.', bars('BottomNavigationBarDemo')),
  component('SearchBar', 'bars', 'A full-screen expanding or docked search bar.', bars('SearchBarDemo'), { requires: ['SearchBarView'] }),
  component('FloatingToolbar', 'bars', 'A floating toolbar with actions and a floating action button.', bars('FloatingToolbarDemo'), { requires: ['HorizontalFloatingToolbarView'] }),

  // --- pickers
  component('DateTimePicker', 'pickers', 'Inline or dialog date, time and range pickers.', pickers('DateTimePickerDemo')),

  // --- host
  component('Host', 'host', 'The Compose root. One around a screen shares a single root between every component inside.', host('HostDemo')),
  component('RNHostView', 'host', 'Embeds React Native views inside a Compose tree.', host('RNHostViewDemo')),
];

export const findComponent = (slug: string): ComponentEntry | undefined => COMPONENTS.find((c) => c.slug === slug);
