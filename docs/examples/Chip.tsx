import { useState } from 'react';
import { Chip, Host, Text } from 'expo-ui-easy';

export default function Example() {
  const [selected, setSelected] = useState(false);
  return (
    <Host matchContents>
      <Chip variant="filter" selected={selected} onPress={() => setSelected((v) => !v)}>
        <Chip.Label><Text>Vegetarian</Text></Chip.Label>
      </Chip>
    </Host>
  );
}
