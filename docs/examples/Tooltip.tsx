import { Button, Text, Tooltip } from 'expo-ui-easy';

export default function Example() {
  return (
    <Tooltip>
      <Tooltip.PlainTooltip><Text>Helpful context</Text></Tooltip.PlainTooltip>
      <Button onPress={() => {}}>Help</Button>
    </Tooltip>
  );
}
