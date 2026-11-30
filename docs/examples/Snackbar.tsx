import { useRef } from 'react';
import type { SnackbarRef } from 'expo-ui-easy';
import { Button, Column, Snackbar } from 'expo-ui-easy';

export default function Example() {
  const snackbar = useRef<SnackbarRef>(null);
  return (
    <Column>
      <Snackbar ref={snackbar} actionContentColor="#FFEB3B" />
      <Button onPress={() => void snackbar.current?.showSnackbar({ message: 'Saved', actionLabel: 'Undo' })}>
        Save
      </Button>
    </Column>
  );
}
