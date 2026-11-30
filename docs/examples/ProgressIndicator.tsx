import { ProgressIndicator, size } from 'expo-ui-easy';

export default function Example() {
  return <ProgressIndicator progress={0.6} modifiers={[size(48, 48)]} />;
}
