import { memo, type ComponentProps, type ReactNode } from 'react';
import * as Expo from '@expo/ui/jetpack-compose';
import { copyStatics, type Statics } from '../internal/statics';
import { wrap } from '../internal/wrap';

const Dropdown = wrap(Expo.DropdownMenu, { displayName: 'Menu', hostStyleProp: 'containerStyle' });
const Popup = wrap(Expo.DropdownMenuPopup, { displayName: 'Menu' });
const ExposedBox = wrap(Expo.ExposedDropdownMenuBox, { displayName: 'Menu' });
const ExposedContent = wrap(Expo.ExposedDropdownMenu, { displayName: 'Menu.Content' });
const Group = wrap(Expo.DropdownMenuGroup, { displayName: 'Menu.Group' });
const Item = wrap(Expo.DropdownMenuItem, { displayName: 'Menu.Item' });
const SelectableItem = wrap(Expo.SelectableDropdownMenuItem, { displayName: 'Menu.Item' });

type DropdownProps = ComponentProps<typeof Dropdown> & { variant?: 'dropdown' };
type PopupProps = ComponentProps<typeof Popup> & { variant: 'popup' };
type ExposedProps = ComponentProps<typeof ExposedBox> & { variant: 'exposed' };
export type MenuProps = DropdownProps | PopupProps | ExposedProps;

type ItemProps =
  | (ComponentProps<typeof Item> & { selected?: never })
  | ComponentProps<typeof SelectableItem>;

function ItemComponent(props: ItemProps): ReactNode {
  const Selected = props.selected === undefined ? Item : SelectableItem;
  return <Selected {...(props as ComponentProps<typeof SelectableItem>)} />;
}

const MenuItem = memo(ItemComponent);
MenuItem.displayName = 'Menu.Item';
copyStatics(Expo.DropdownMenuItem, MenuItem);

function MenuComponent(props: MenuProps): ReactNode {
  const { variant = 'dropdown', ...rest } = props;
  if (variant === 'popup') return <Popup {...(rest as ComponentProps<typeof Popup>)} />;
  if (variant === 'exposed') return <ExposedBox {...(rest as ComponentProps<typeof ExposedBox>)} />;
  return <Dropdown {...(rest as ComponentProps<typeof Dropdown>)} />;
}

type MenuComponentType = typeof MenuComponent & {
  Trigger: typeof Expo.DropdownMenu.Trigger;
  Items: typeof Expo.DropdownMenu.Items;
  Preview: typeof Expo.DropdownMenu.Preview;
  Content: typeof ExposedContent;
  Group: typeof Group;
  Item: typeof MenuItem & Statics<typeof Expo.DropdownMenuItem>;
};

const MemoizedMenu = memo(MenuComponent);
MemoizedMenu.displayName = 'Menu';
export const Menu = MemoizedMenu as unknown as MenuComponentType;
Menu.Trigger = Expo.DropdownMenu.Trigger;
Menu.Items = Expo.DropdownMenu.Items;
Menu.Preview = Expo.DropdownMenu.Preview;
Menu.Content = ExposedContent;
Menu.Group = Group;
Menu.Item = MenuItem as MenuComponentType['Item'];
