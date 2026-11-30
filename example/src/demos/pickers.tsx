import { useState } from 'react';
import { Button, DateTimePicker } from 'expo-ui-easy';
import { PreviewSection, StateRow } from '../ui';

const day = (d: Date | null | undefined): string => (d ? d.toDateString() : '?');

export function DateTimePickerDemo() {
  const [picked, setPicked] = useState('-');
  const [timeOpen, setTimeOpen] = useState(false);
  const [rangeOpen, setRangeOpen] = useState(false);
  return (
    <>
      <PreviewSection title="Inline date, time and date-time" description="`type` selects date (default), time, date-time or range.">
        <DateTimePicker onDateSelected={(d) => setPicked(d ? d.toDateString() : 'none')} />
        <DateTimePicker type="time" is24Hour onDateSelected={(d) => setPicked(d ? d.toTimeString().slice(0, 5) : 'none')} />
        <DateTimePicker type="date-time" onDateSelected={(d) => setPicked(d ? d.toString() : 'none')} />
        <StateRow text={`picked=${picked}`} />
      </PreviewSection>
      <PreviewSection title="Inline range">
        <DateTimePicker type="range" onDateRangeSelected={(r) => setPicked(`${day(r.start)} to ${day(r.end)}`)} />
      </PreviewSection>
      <PreviewSection title="Dialogs">
        <Button onPress={() => setTimeOpen(true)}>Pick a time</Button>
        {timeOpen ? (
          <DateTimePicker
            type="time"
            dialog
            is24Hour
            onDismissRequest={() => setTimeOpen(false)}
            onDateSelected={(d) => { setTimeOpen(false); setPicked(d.toTimeString().slice(0, 5)); }}
          />
        ) : null}
        <Button onPress={() => setRangeOpen(true)}>Pick a date range</Button>
        {rangeOpen ? (
          <DateTimePicker
            type="range"
            dialog
            onDismissRequest={() => setRangeOpen(false)}
            onDateRangeSelected={(r) => { setRangeOpen(false); setPicked(`${day(r.start)} to ${day(r.end)}`); }}
          />
        ) : null}
      </PreviewSection>
      <DatePickerDialogDemo />
    </>
  );
}

export function DatePickerDialogDemo() {
  const [open, setOpen] = useState(false);
  const [picked, setPicked] = useState('-');
  return (
    <PreviewSection
      title="Date dialog"
      code={`{open ? <DateTimePicker dialog onDismissRequest={close} onDateSelected={(date) => ...} /> : null}`}>
      <Button onPress={() => setOpen(true)}>Pick a date</Button>
      {open ? (
        <DateTimePicker
          dialog
          onDismissRequest={() => setOpen(false)}
          onDateSelected={(d) => { setOpen(false); setPicked(d.toDateString()); }}
        />
      ) : null}
      <StateRow text={`picked=${picked}`} />
    </PreviewSection>
  );
}

export function TimePickerDialogDemo() {
  const [open, setOpen] = useState(false);
  const [picked, setPicked] = useState('-');
  return (
    <PreviewSection title="Time dialog" description="`is24Hour` switches between 12 and 24 hour clocks.">
      <Button onPress={() => setOpen(true)}>Pick a time</Button>
      {open ? (
        <DateTimePicker
          type="time"
          dialog
          onDismissRequest={() => setOpen(false)}
          is24Hour
          onDateSelected={(d) => { setOpen(false); setPicked(d.toTimeString().slice(0, 5)); }}
        />
      ) : null}
      <StateRow text={`picked=${picked}`} />
    </PreviewSection>
  );
}

export function DateRangePickerDemo() {
  const [range, setRange] = useState('-');
  return (
    <PreviewSection title="Inline range picker" description="onDateRangeSelected receives { start, end } dates." requires={['DateRangePickerView']}>
      <DateTimePicker type="range" onDateRangeSelected={(r) => setRange(`${day(r.start)} to ${day(r.end)}`)} />
      <StateRow text={`range=${range}`} />
    </PreviewSection>
  );
}

export function DateRangePickerDialogDemo() {
  const [open, setOpen] = useState(false);
  const [range, setRange] = useState('-');
  return (
    <PreviewSection title="Date range dialog" requires={['DateRangePickerDialogView']}>
      <Button onPress={() => setOpen(true)}>Pick a date range</Button>
      {open ? (
        <DateTimePicker
          type="range"
          dialog
          onDismissRequest={() => setOpen(false)}
          onDateRangeSelected={(r) => { setOpen(false); setRange(`${day(r.start)} to ${day(r.end)}`); }}
        />
      ) : null}
      <StateRow text={`range=${range}`} />
    </PreviewSection>
  );
}
