import { useState } from 'react';
import {
  Box, Button, Host, Menu, Text, TextField, menuAnchor, useNativeState,
} from 'expo-ui-easy';
import { PreviewSection, StateRow } from '../ui';

const SIZES = ['Small', 'Medium', 'Large'] as const;
const FRUITS = ['Apple', 'Banana', 'Cherry'] as const;
const MENU_VIEWS = ['SelectableDropdownMenuItemView'] as const;

export function DropdownMenuDemo() {
  const [open, setOpen] = useState(false);
  const [choice, setChoice] = useState<string>('Medium');
  return (
    <>
      <PreviewSection
        title="Trigger and items"
        description="Menu.Trigger anchors the menu; Menu.Items holds rows. Menu.Item becomes selectable when `selected` is provided."
        requires={MENU_VIEWS}
        code={`<Menu expanded={open} onDismissRequest={close}>\n  <Menu.Trigger><Button onPress={openMenu}>Menu</Button></Menu.Trigger>\n  <Menu.Items>\n    <Menu.Item selected={selected} onPress={pick}>\n      <Menu.Item.Text><Text>Item</Text></Menu.Item.Text>\n    </Menu.Item>\n  </Menu.Items>\n</Menu>`}>
        <Host matchContents>
          <Menu expanded={open} onDismissRequest={() => setOpen(false)}>
            <Menu.Trigger>
              <Button onPress={() => setOpen(true)}>{`Size: ${choice}`}</Button>
            </Menu.Trigger>
            <Menu.Items>
              {SIZES.map((label) => (
                <Menu.Item key={label} selected={choice === label} onPress={() => { setChoice(label); setOpen(false); }}>
                  <Menu.Item.Text><Text>{label}</Text></Menu.Item.Text>
                </Menu.Item>
              ))}
              <Menu.Item onPress={() => setOpen(false)}>
                <Menu.Item.Text><Text>Close menu</Text></Menu.Item.Text>
              </Menu.Item>
            </Menu.Items>
          </Menu>
        </Host>
        <StateRow text={`choice=${choice}`} />
      </PreviewSection>
      <DropdownMenuPopupDemo />
      <ExposedDropdownMenuBoxDemo />
    </>
  );
}

export function DropdownMenuPopupDemo() {
  const [open, setOpen] = useState(false);
  return (
    <PreviewSection
      title="Popup with groups"
      description="A popup anchored to its parent, holding two groups. shapes {index, count} rounds the group corners."
      requires={['DropdownMenuPopupView', 'DropdownMenuGroupView']}>
      <Host matchContents>
        <Box>
          <Button onPress={() => setOpen(true)}>Open popup menu</Button>
          <Menu variant="popup" expanded={open} onDismissRequest={() => setOpen(false)} anchorPosition="below">
            <Menu.Group shapes={{ index: 0, count: 2 }}>
              <Menu.Item onPress={() => setOpen(false)}>
                <Menu.Item.Text><Text>First group</Text></Menu.Item.Text>
              </Menu.Item>
            </Menu.Group>
            <Menu.Group shapes={{ index: 1, count: 2 }}>
              <Menu.Item onPress={() => setOpen(false)}>
                <Menu.Item.Text><Text>Second group</Text></Menu.Item.Text>
              </Menu.Item>
            </Menu.Group>
          </Menu>
        </Box>
      </Host>
    </PreviewSection>
  );
}

export function ExposedDropdownMenuBoxDemo() {
  const [open, setOpen] = useState(false);
  const [fruit, setFruit] = useState<string>(FRUITS[0]);
  const fruitText = useNativeState<string>(FRUITS[0]);
  return (
    <PreviewSection
      title="Select field"
      description="A read-only field anchors a menu. expanded and onExpandedChange are controlled by React."
      requires={['ExposedDropdownMenuBoxView']}>
      <Host matchContents={{ vertical: true }} style={{ alignSelf: 'stretch' }}>
        <Menu variant="exposed" expanded={open} onExpandedChange={setOpen}>
          <TextField variant="outlined" value={fruitText} editable={false} modifiers={[menuAnchor()]} />
          <Menu.Content expanded={open} onDismissRequest={() => setOpen(false)}>
            {FRUITS.map((name) => (
              <Menu.Item key={name} onPress={() => { setFruit(name); fruitText.value = name; setOpen(false); }}>
                <Menu.Item.Text><Text>{name}</Text></Menu.Item.Text>
              </Menu.Item>
            ))}
          </Menu.Content>
        </Menu>
      </Host>
      <StateRow text={`fruit=${fruit}`} />
    </PreviewSection>
  );
}
