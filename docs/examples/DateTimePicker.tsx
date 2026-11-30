import { DateTimePicker } from 'expo-ui-easy';

export default function Example() {
  return (
    <DateTimePicker
      type="time"
      is24Hour
      onDateSelected={(date) => console.log(date)}
    />
  );
}
