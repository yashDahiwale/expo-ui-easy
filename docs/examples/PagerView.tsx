import { PagerView, Text } from 'expo-ui-easy';
import { height } from 'expo-ui-easy';

export default function Example() {
  return (
    <PagerView pageSpacing={12} contentPadding={{ start: 24, end: 24 }} modifiers={[height(180)]}>
      <Text>First page</Text>
      <Text>Second page</Text>
    </PagerView>
  );
}
