import { useRef, useState } from 'react';
import type { BottomSheetRef } from 'expo-ui-easy';
import { BottomSheet, Button, Column, Host, Text, paddingAll } from 'expo-ui-easy';

export function Example() {
  const [open, setOpen] = useState(false);
  const sheet = useRef<BottomSheetRef>(null);
  return (
    <Host matchContents>
      <Button onPress={() => setOpen(true)}>Open sheet</Button>
      {open ? (
        <BottomSheet ref={sheet} onDismissRequest={() => setOpen(false)} showDragHandle>
          <Column modifiers={[paddingAll(24)]}>
            <Text>Bottom sheet</Text>
            <Button onPress={() => void sheet.current?.hide().then(() => setOpen(false))}>Close</Button>
          </Column>
        </BottomSheet>
      ) : null}
    </Host>
  );
}
