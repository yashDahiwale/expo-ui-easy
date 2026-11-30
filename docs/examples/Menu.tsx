import { useState } from 'react';
import { Button, Menu, Text } from 'expo-ui-easy';

export default function Example() {
  const [open, setOpen] = useState(false);
  return (
    <Menu expanded={open} onDismissRequest={() => setOpen(false)}>
      <Menu.Trigger><Button onPress={() => setOpen(true)}>Open</Button></Menu.Trigger>
      <Menu.Items>
        <Menu.Item selected onPress={() => setOpen(false)}>
          <Menu.Item.Text><Text>Selected item</Text></Menu.Item.Text>
        </Menu.Item>
      </Menu.Items>
    </Menu>
  );
}
