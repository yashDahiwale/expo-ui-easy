import { useRef, useState } from 'react';
import type { BottomSheetRef, SnackbarRef, TooltipRef } from 'expo-ui-easy';
import {
  AlertDialog, BottomSheet, Button, Column, Host, Icon, IconButton, Row, Snackbar,
  Text, Tooltip, paddingAll,
} from 'expo-ui-easy';
import { ICONS } from '../icons';
import { ActionButton, PreviewSection, StateRow } from '../ui';

export function AlertDialogDemo() {
  const [open, setOpen] = useState(false);
  const [result, setResult] = useState('-');
  return (
    <>
      <PreviewSection
        title="Title, text and actions"
        description="Slots: Icon, Title, Text, ConfirmButton, DismissButton. onDismissRequest fires on an outside tap or back."
        code={`{open ? (\n  <AlertDialog onDismissRequest={close}>\n    <AlertDialog.Title><Text>Discard draft?</Text></AlertDialog.Title>\n    <AlertDialog.ConfirmButton>\n      <Button variant="text" onPress={confirm}>Discard</Button>\n    </AlertDialog.ConfirmButton>\n  </AlertDialog>\n) : null}`}>
        <Button onPress={() => setOpen(true)}>Open AlertDialog</Button>
        {open ? (
          <AlertDialog onDismissRequest={() => { setOpen(false); setResult('dismissed'); }}>
            <AlertDialog.Icon><Icon source={ICONS.star} size={24} /></AlertDialog.Icon>
            <AlertDialog.Title><Text>Discard draft?</Text></AlertDialog.Title>
            <AlertDialog.Text><Text>This cannot be undone.</Text></AlertDialog.Text>
            <AlertDialog.ConfirmButton>
              <Button variant="text" onPress={() => { setOpen(false); setResult('confirmed'); }}>Discard</Button>
            </AlertDialog.ConfirmButton>
            <AlertDialog.DismissButton>
              <Button variant="text" onPress={() => { setOpen(false); setResult('cancelled'); }}>Cancel</Button>
            </AlertDialog.DismissButton>
          </AlertDialog>
        ) : null}
        <StateRow text={`result=${result}`} />
      </PreviewSection>
      <BasicAlertDialogDemo />
    </>
  );
}

export function BasicAlertDialogDemo() {
  const [open, setOpen] = useState(false);
  return (
    <PreviewSection title="Custom content" description="Any Compose content goes inside.">
      <Button variant="tonal" onPress={() => setOpen(true)}>Open basic AlertDialog</Button>
      {open ? (
        <AlertDialog variant="basic" onDismissRequest={() => setOpen(false)}>
          <Column modifiers={[paddingAll(24)]} verticalArrangement={{ spacedBy: 12 }}>
            <Text variant="titleLarge">Custom dialog</Text>
            <Text>Any Compose content goes here.</Text>
            <Button variant="text" onPress={() => setOpen(false)}>Close</Button>
          </Column>
        </AlertDialog>
      ) : null}
    </PreviewSection>
  );
}

export function BottomSheetDemo() {
  const [open, setOpen] = useState(false);
  const ref = useRef<BottomSheetRef>(null);
  return (
    <PreviewSection title="Sheet with a ref" description="Drag it down or tap outside to dismiss. The ref exposes hide, expand and partialExpand.">
      <Button variant="outlined" onPress={() => setOpen(true)}>Open bottom sheet</Button>
      {open ? (
        <BottomSheet ref={ref} onDismissRequest={() => setOpen(false)} showDragHandle>
          <Column modifiers={[paddingAll(24)]} verticalArrangement={{ spacedBy: 12 }}>
            <Text variant="titleLarge">Bottom sheet</Text>
            <Button onPress={() => void ref.current?.expand()}>expand()</Button>
            <Button onPress={() => void ref.current?.hide().then(() => setOpen(false))}>hide()</Button>
          </Column>
        </BottomSheet>
      ) : null}
    </PreviewSection>
  );
}

export function SnackbarHostDemo() {
  const host = useRef<SnackbarRef>(null);
  const styled = useRef<SnackbarRef>(null);
  const [result, setResult] = useState('-');
  return (
    <>
      <PreviewSection title="Show on demand" description="showSnackbar returns a promise that resolves with 'actionPerformed' or 'dismissed'.">
        <Host matchContents={{ vertical: true }} style={{ alignSelf: 'stretch' }}>
          <Snackbar ref={host} />
        </Host>
        <Button
          onPress={() =>
            void host.current?.showSnackbar({ message: 'Item archived', actionLabel: 'Undo', withDismissAction: true, duration: 'long' }).then(setResult)
          }>
          Show snackbar
        </Button>
        <StateRow text={`result=${result}`} />
      </PreviewSection>
      <PreviewSection title="Custom colors with Snackbar" description="Style the host and the displayed message through one component.">
        <Host matchContents={{ vertical: true }} style={{ alignSelf: 'stretch' }}>
          <Snackbar ref={styled} containerColor="#4A148C" contentColor="#FFFFFF" actionContentColor="#FFEB3B" />
        </Host>
        <Button variant="tonal" onPress={() => void styled.current?.showSnackbar({ message: 'Styled snackbar', actionLabel: 'OK' }).then(setResult)}>
          Show styled snackbar
        </Button>
      </PreviewSection>
    </>
  );
}

export function TooltipDemo() {
  const plain = useRef<TooltipRef>(null);
  return (
    <PreviewSection
      title="Plain and rich tooltips"
      description="Long-press the icons. The ref's show() and dismiss() work from JS."
      requires={['TooltipBoxView', 'PlainTooltipView', 'RichTooltipView']}>
      <Host matchContents>
        <Row horizontalArrangement={{ spacedBy: 16 }}>
          <Tooltip ref={plain}>
            <Tooltip.PlainTooltip><Text>Add to favorites</Text></Tooltip.PlainTooltip>
            <IconButton><Icon source={ICONS.favorite} size={24} /></IconButton>
          </Tooltip>
          <Tooltip hasAction isPersistent>
            <Tooltip.RichTooltip>
              <Tooltip.RichTooltip.Title><Text>Rich tooltip</Text></Tooltip.RichTooltip.Title>
              <Tooltip.RichTooltip.Text><Text>Longer explanation with an action.</Text></Tooltip.RichTooltip.Text>
              <Tooltip.RichTooltip.Action><Button variant="text">Got it</Button></Tooltip.RichTooltip.Action>
            </Tooltip.RichTooltip>
            <IconButton><Icon source={ICONS.star} size={24} /></IconButton>
          </Tooltip>
        </Row>
      </Host>
      <ActionButton label="plainTip.show()" tone="neutral" onPress={() => void plain.current?.show()} />
      <ActionButton label="plainTip.dismiss()" tone="neutral" onPress={() => void plain.current?.dismiss()} />
    </PreviewSection>
  );
}
