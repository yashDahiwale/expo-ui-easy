import { useState } from 'react';
import { Chip, Host, Icon, Row, Text } from 'expo-ui-easy';
import { ICONS } from '../icons';
import { PreviewSection, StateRow } from '../ui';

const SIZES = ['S', 'M', 'L'] as const;

export function ChipDemo() {
  const [taps, setTaps] = useState(0);
  return (
    <>
      <PreviewSection
        title="Assist"
        description="`variant` selects assist (default), filter, input or suggestion. `onPress` and `disabled` are React Native names."
        code={`<Chip onPress={onPress}>\n  <Chip.Label><Text>Assist</Text></Chip.Label>\n</Chip>`}>
        <Host matchContents>
          <Row horizontalArrangement={{ spacedBy: 8 }}>
            <Chip onPress={() => setTaps((n) => n + 1)}>
              <Chip.Label><Text>Assist</Text></Chip.Label>
              <Chip.LeadingIcon><Icon source={ICONS.star} size={18} /></Chip.LeadingIcon>
            </Chip>
            <Chip onPress={() => setTaps((n) => n + 1)} disabled>
              <Chip.Label><Text>Disabled</Text></Chip.Label>
            </Chip>
          </Row>
        </Host>
        <StateRow text={`taps=${taps}`} />
      </PreviewSection>
      <FilterChipDemo />
      <InputChipDemo />
      <SuggestionChipDemo />
    </>
  );
}

export function FilterChipDemo() {
  const [filters, setFilters] = useState<readonly boolean[]>([true, false, false]);
  return (
    <PreviewSection title="Selected" description="Tapping toggles `selected`. The state lives in React.">
      <Host matchContents>
        <Row horizontalArrangement={{ spacedBy: 8 }}>
          {SIZES.map((label, i) => (
            <Chip variant="filter" key={label} selected={filters[i] ?? false} onPress={() => setFilters((prev) => prev.map((v, j) => (j === i ? !v : v)))}>
              <Chip.Label><Text>{label}</Text></Chip.Label>
            </Chip>
          ))}
        </Row>
      </Host>
      <StateRow text={`filters=${filters.map((v) => (v ? '1' : '0')).join('')}`} />
    </PreviewSection>
  );
}

export function InputChipDemo() {
  const [selected, setSelected] = useState(true);
  return (
    <PreviewSection title="Selected input chip" description="Slots: Label, Avatar, LeadingIcon, TrailingIcon.">
      <Host matchContents>
        <Chip variant="input" selected={selected} onPress={() => setSelected((v) => !v)}>
          <Chip.Label><Text>Input</Text></Chip.Label>
        </Chip>
      </Host>
      <StateRow text={`selected=${String(selected)}`} />
    </PreviewSection>
  );
}

export function SuggestionChipDemo() {
  const [taps, setTaps] = useState(0);
  return (
    <PreviewSection title="Suggestion">
      <Host matchContents>
        <Chip variant="suggestion" onPress={() => setTaps((n) => n + 1)}>
          <Chip.Label><Text>Suggestion</Text></Chip.Label>
        </Chip>
      </Host>
      <StateRow text={`taps=${taps}`} />
    </PreviewSection>
  );
}
