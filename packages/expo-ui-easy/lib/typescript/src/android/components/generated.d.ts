import * as Expo from '@expo/ui/jetpack-compose';
import type { ComponentProps } from 'react';
export declare const RadioButton: import("../index.js").NativeComponent<typeof Expo.RadioButton, {}>;
export type RadioButtonProps = ComponentProps<typeof RadioButton>;
export declare const ToggleButton: import("../index.js").NativeComponent<{
    (props: Expo.ToggleButtonProps): import("react").JSX.Element;
    displayName: string;
} & {
    DefaultIconSpacing: number;
    DefaultIconSize: number;
}, {
    readonly onValueChange: "onCheckedChange";
}>;
export type ToggleButtonProps = ComponentProps<typeof ToggleButton>;
export declare const Switch: import("../internal/variants.js").VariantComponent<"variant", "standard", {
    readonly standard: import("../index.js").NativeComponent<typeof Expo.Switch, {
        readonly onValueChange: "onCheckedChange";
    }>;
    readonly sync: import("../index.js").NativeComponent<typeof Expo.SyncSwitch, {}>;
}, import("../internal/statics.js").Statics<typeof Expo.Switch>>;
export type SwitchProps = ComponentProps<typeof Switch>;
export declare const Checkbox: import("../internal/variants.js").VariantComponent<"variant", "standard", {
    readonly standard: import("../index.js").NativeComponent<typeof Expo.Checkbox, {
        readonly onValueChange: "onCheckedChange";
    }>;
    readonly 'tri-state': import("../index.js").NativeComponent<typeof Expo.TriStateCheckbox, {}>;
}, import("../internal/statics.js").Statics<{}>>;
export type CheckboxProps = ComponentProps<typeof Checkbox>;
export declare const IconToggleButton: import("../internal/variants.js").VariantComponent<"variant", "standard", {
    readonly standard: import("../index.js").NativeComponent<{
        (props: Expo.ToggleButtonProps): import("react").JSX.Element;
        displayName: string;
    }, {
        readonly onValueChange: "onCheckedChange";
    }>;
    readonly filled: import("../index.js").NativeComponent<{
        (props: Expo.ToggleButtonProps): import("react").JSX.Element;
        displayName: string;
    }, {
        readonly onValueChange: "onCheckedChange";
    }>;
    readonly outlined: import("../index.js").NativeComponent<{
        (props: Expo.ToggleButtonProps): import("react").JSX.Element;
        displayName: string;
    }, {
        readonly onValueChange: "onCheckedChange";
    }>;
}, import("../internal/statics.js").Statics<{}>>;
export type IconToggleButtonProps = ComponentProps<typeof IconToggleButton>;
export declare const SegmentedButton: import("../internal/variants.js").VariantComponent<"mode", "item", {
    readonly item: import("../index.js").NativeComponent<typeof Expo.SegmentedButton, {
        readonly onValueChange: "onCheckedChange";
    }>;
    readonly single: import("../index.js").NativeComponent<typeof Expo.SingleChoiceSegmentedButtonRow, {}>;
    readonly multiple: import("../index.js").NativeComponent<typeof Expo.MultiChoiceSegmentedButtonRow, {}>;
}, import("../internal/statics.js").Statics<typeof Expo.SegmentedButton>>;
export type SegmentedButtonProps = ComponentProps<typeof SegmentedButton>;
export declare const Chip: import("../internal/variants.js").VariantComponent<"variant", "assist", {
    readonly assist: import("../index.js").NativeComponent<typeof Expo.AssistChip, {}>;
    readonly filter: import("../index.js").NativeComponent<typeof Expo.FilterChip, {}>;
    readonly input: import("../index.js").NativeComponent<typeof Expo.InputChip, {}>;
    readonly suggestion: import("../index.js").NativeComponent<typeof Expo.SuggestionChip, {}>;
}, import("../internal/statics.js").Statics<any>>;
export type ChipProps = ComponentProps<typeof Chip>;
export declare const Slider: import("../internal/variants.js").VariantComponent<"variant", "standard", {
    readonly standard: import("../index.js").NativeComponent<typeof Expo.Slider, {}>;
    readonly range: import("../index.js").NativeComponent<typeof Expo.RangeSlider, {}>;
    readonly vertical: import("../index.js").NativeComponent<typeof Expo.VerticalSlider, {}>;
}, import("../internal/statics.js").Statics<typeof Expo.Slider & typeof Expo.VerticalSlider & typeof Expo.RangeSlider>>;
export type SliderProps = ComponentProps<typeof Slider>;
export declare const SplitButtonLayout: import("../index.js").NativeComponent<typeof Expo.SplitButtonLayout, {}>;
export type SplitButtonLayoutProps = ComponentProps<typeof SplitButtonLayout>;
export declare const IconButton: import("../internal/variants.js").VariantComponent<"variant", "standard", {
    readonly standard: import("../index.js").NativeComponent<{
        (props: Expo.IconButtonProps): import("react").JSX.Element;
        displayName: string;
    }, {}>;
    readonly filled: import("../index.js").NativeComponent<{
        (props: Expo.IconButtonProps): import("react").JSX.Element;
        displayName: string;
    }, {}>;
    readonly tonal: import("../index.js").NativeComponent<{
        (props: Expo.IconButtonProps): import("react").JSX.Element;
        displayName: string;
    }, {}>;
    readonly outlined: import("../index.js").NativeComponent<{
        (props: Expo.IconButtonProps): import("react").JSX.Element;
        displayName: string;
    }, {}>;
}, import("../internal/statics.js").Statics<{}>>;
export type IconButtonProps = ComponentProps<typeof IconButton>;
export declare const FloatingActionButton: import("../internal/variants.js").VariantComponent<"size", "medium", {
    readonly small: import("../index.js").NativeComponent<typeof Expo.SmallFloatingActionButton, {}>;
    readonly medium: import("../index.js").NativeComponent<typeof Expo.FloatingActionButton, {}>;
    readonly large: import("../index.js").NativeComponent<typeof Expo.LargeFloatingActionButton, {}>;
    readonly extended: import("../index.js").NativeComponent<typeof Expo.ExtendedFloatingActionButton, {}>;
}, import("../internal/statics.js").Statics<typeof Expo.ExtendedFloatingActionButton>>;
export type FloatingActionButtonProps = ComponentProps<typeof FloatingActionButton>;
export declare const ProgressIndicator: import("../internal/variants.js").VariantComponent<"variant", "circular", {
    readonly circular: import("../index.js").NativeComponent<import("react").ComponentType<Expo.CircularProgressIndicatorProps>, {}>;
    readonly linear: import("../index.js").NativeComponent<import("react").ComponentType<Expo.LinearProgressIndicatorProps>, {}>;
    readonly 'circular-wavy': import("../index.js").NativeComponent<import("react").ComponentType<Expo.CircularWavyProgressIndicatorProps>, {}>;
    readonly 'linear-wavy': import("../index.js").NativeComponent<import("react").ComponentType<Expo.LinearWavyProgressIndicatorProps>, {}>;
}, import("../internal/statics.js").Statics<{}>>;
export type ProgressIndicatorProps = ComponentProps<typeof ProgressIndicator>;
export declare const LoadingIndicator: import("../internal/variants.js").VariantComponent<"variant", "default", {
    readonly default: import("../index.js").NativeComponent<import("react").ComponentType<Expo.LoadingIndicatorCommonConfig>, {}>;
    readonly contained: import("../index.js").NativeComponent<import("react").ComponentType<Expo.ContainedLoadingIndicatorProps>, {}>;
}, import("../internal/statics.js").Statics<{}>>;
export type LoadingIndicatorProps = ComponentProps<typeof LoadingIndicator>;
export declare const Row: import("../index.js").NativeComponent<typeof Expo.Row, {}>;
export type RowProps = ComponentProps<typeof Row>;
export declare const Column: import("../index.js").NativeComponent<typeof Expo.Column, {}>;
export type ColumnProps = ComponentProps<typeof Column>;
export declare const Box: import("../index.js").NativeComponent<typeof Expo.Box, {}>;
export type BoxProps = ComponentProps<typeof Box>;
export declare const FlowRow: import("../index.js").NativeComponent<typeof Expo.FlowRow, {}>;
export type FlowRowProps = ComponentProps<typeof FlowRow>;
export declare const Spacer: import("../index.js").NativeComponent<typeof Expo.Spacer, {}>;
export type SpacerProps = ComponentProps<typeof Spacer>;
export declare const Surface: import("../index.js").NativeComponent<typeof Expo.Surface, {
    readonly onValueChange: "onCheckedChange";
}>;
export type SurfaceProps = ComponentProps<typeof Surface>;
export declare const ListItem: import("../index.js").NativeComponent<typeof Expo.ListItem, {}>;
export type ListItemProps = ComponentProps<typeof ListItem>;
export declare const Card: import("../internal/variants.js").VariantComponent<"variant", "filled", {
    readonly filled: import("../index.js").NativeComponent<import("react").ComponentType<Expo.CardProps>, {}>;
    readonly elevated: import("../index.js").NativeComponent<import("react").ComponentType<Expo.ElevatedCardProps>, {}>;
    readonly outlined: import("../index.js").NativeComponent<import("react").ComponentType<Expo.OutlinedCardProps>, {}>;
}, import("../internal/statics.js").Statics<{}>>;
export type CardProps = ComponentProps<typeof Card>;
export declare const Badge: import("../internal/variants.js").VariantComponent<"variant", "standard", {
    readonly standard: import("../index.js").NativeComponent<typeof Expo.Badge, {}>;
    readonly anchored: import("../index.js").NativeComponent<typeof Expo.BadgedBox, {}>;
}, import("../internal/statics.js").Statics<typeof Expo.BadgedBox>>;
export type BadgeProps = ComponentProps<typeof Badge>;
export declare const Divider: import("../internal/variants.js").VariantComponent<"orientation", "horizontal", {
    readonly horizontal: import("../index.js").NativeComponent<import("react").ComponentType<Expo.DividerCommonConfig>, {}>;
    readonly vertical: import("../index.js").NativeComponent<import("react").ComponentType<Expo.DividerCommonConfig>, {}>;
}, import("../internal/statics.js").Statics<{}>>;
export type DividerProps = ComponentProps<typeof Divider>;
export declare const Icon: import("../index.js").NativeComponent<typeof Expo.Icon, {}>;
export type IconProps = ComponentProps<typeof Icon>;
export declare const Image: import("../index.js").NativeComponent<typeof Expo.Image, {}>;
export type ImageProps = ComponentProps<typeof Image>;
export declare const AnimatedVisibility: import("../index.js").NativeComponent<typeof Expo.AnimatedVisibility, {}>;
export type AnimatedVisibilityProps = ComponentProps<typeof AnimatedVisibility>;
export declare const LazyColumn: import("../index.js").NativeComponent<typeof Expo.LazyColumn, {}>;
export type LazyColumnProps = ComponentProps<typeof LazyColumn>;
export declare const LazyRow: import("../index.js").NativeComponent<typeof Expo.LazyRow, {}>;
export type LazyRowProps = ComponentProps<typeof LazyRow>;
export declare const PullToRefreshBox: import("../index.js").NativeComponent<typeof Expo.PullToRefreshBox, {}>;
export type PullToRefreshBoxProps = ComponentProps<typeof PullToRefreshBox>;
export declare const Carousel: import("../internal/variants.js").VariantComponent<"variant", "multi-browse", {
    readonly 'multi-browse': import("../index.js").NativeComponent<import("react").ComponentType<Expo.HorizontalMultiBrowseCarouselProps>, {}>;
    readonly uncontained: import("../index.js").NativeComponent<import("react").ComponentType<Expo.HorizontalUncontainedCarouselProps>, {}>;
    readonly 'centered-hero': import("../index.js").NativeComponent<import("react").ComponentType<Expo.HorizontalCenteredHeroCarouselProps>, {}>;
}, import("../internal/statics.js").Statics<{}>>;
export type CarouselProps = ComponentProps<typeof Carousel>;
export declare const AlertDialog: import("../internal/variants.js").VariantComponent<"variant", "structured", {
    readonly structured: import("../index.js").NativeComponent<typeof Expo.AlertDialog, {}>;
    readonly basic: import("../index.js").NativeComponent<typeof Expo.BasicAlertDialog, {}>;
}, import("../internal/statics.js").Statics<typeof Expo.AlertDialog>>;
export type AlertDialogProps = ComponentProps<typeof AlertDialog>;
export declare const TopAppBar: import("../index.js").NativeComponent<typeof Expo.TopAppBar, {}>;
export type TopAppBarProps = ComponentProps<typeof TopAppBar>;
export declare const SearchBar: import("../internal/variants.js").VariantComponent<"variant", "expanding", {
    readonly expanding: import("../index.js").NativeComponent<typeof Expo.SearchBar, {}>;
    readonly docked: import("../index.js").NativeComponent<typeof Expo.DockedSearchBar, {}>;
}, import("../internal/statics.js").Statics<typeof Expo.SearchBar & typeof Expo.DockedSearchBar>>;
export type SearchBarProps = ComponentProps<typeof SearchBar>;
//# sourceMappingURL=generated.d.ts.map