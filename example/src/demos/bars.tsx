import { useState } from 'react';
import {
  BottomNavigationBar, ExpandedFullScreenSearchBar, FloatingToolbar, Host, Icon, IconButton,
  SearchBar, Text, TopAppBar,
} from 'expo-ui-easy';
import { ICONS } from '../icons';
import { PreviewSection, StateRow } from '../ui';

const TABS = ['Home', 'Favorites', 'Starred'] as const;
const TAB_ICONS = [ICONS.check, ICONS.favorite, ICONS.star] as const;

export function TopAppBarDemo() {
  return (
    <PreviewSection
      title="Navigation icon, title and actions"
      description="Slots: NavigationIcon, Title, Actions."
      requires={['TopAppBarView']}
      code={`<TopAppBar>\n  <TopAppBar.NavigationIcon><Icon source={back} size={24} /></TopAppBar.NavigationIcon>\n  <TopAppBar.Title><Text>Title</Text></TopAppBar.Title>\n</TopAppBar>`}>
      <TopAppBar>
        <TopAppBar.NavigationIcon><Icon source={ICONS.arrowForward} size={24} /></TopAppBar.NavigationIcon>
        <TopAppBar.Title><Text>App bar title</Text></TopAppBar.Title>
        <TopAppBar.Actions><Icon source={ICONS.favorite} size={24} /></TopAppBar.Actions>
      </TopAppBar>
    </PreviewSection>
  );
}

export function BottomNavigationBarDemo() {
  const [tab, setTab] = useState(0);
  return (
    <PreviewSection title="Destinations" description="`selected` and `onPress` on each item; slots Icon, SelectedIcon and Label.">
      <BottomNavigationBar>
        {TABS.map((label, i) => (
          <BottomNavigationBar.Item key={label} selected={tab === i} onPress={() => setTab(i)}>
            <BottomNavigationBar.Item.Icon><Icon source={TAB_ICONS[i] ?? ICONS.star} size={24} /></BottomNavigationBar.Item.Icon>
            <BottomNavigationBar.Item.Label><Text>{label}</Text></BottomNavigationBar.Item.Label>
          </BottomNavigationBar.Item>
        ))}
      </BottomNavigationBar>
      <StateRow text={`tab=${TABS[tab] ?? '?'}`} />
    </PreviewSection>
  );
}

export function SearchBarDemo() {
  const [searched, setSearched] = useState('-');
  return (
    <>
      <PreviewSection
        title="Collapsed bar with expanded view"
        description="Submit a search on the keyboard. ExpandedFullScreenSearchBar holds the content shown while the bar is expanded."
        requires={['SearchBarView']}>
        <SearchBar onSearch={setSearched}>
          <SearchBar.Placeholder><Text>Search fruits</Text></SearchBar.Placeholder>
          <ExpandedFullScreenSearchBar>
            <Text>Suggestions would go here</Text>
          </ExpandedFullScreenSearchBar>
        </SearchBar>
        <StateRow text={`onSearch="${searched}"`} />
      </PreviewSection>
      <DockedSearchBarDemo />
    </>
  );
}

export function DockedSearchBarDemo() {
  const [query, setQuery] = useState('');
  return (
    <PreviewSection title="Docked" description="onQueryChange fires while typing.">
      <SearchBar variant="docked" onQueryChange={setQuery}>
        <SearchBar.Placeholder><Text>Search</Text></SearchBar.Placeholder>
        <SearchBar.LeadingIcon><Icon source={ICONS.star} size={24} /></SearchBar.LeadingIcon>
      </SearchBar>
      <StateRow text={`query="${query}"`} />
    </PreviewSection>
  );
}

export function FloatingToolbarDemo() {
  const [taps, setTaps] = useState(0);
  return (
    <PreviewSection
      title="Standard and vibrant"
      description="`variant` is 'standard' or 'vibrant', with a trailing floating action button (onPress)."
      requires={['HorizontalFloatingToolbarView']}>
      <Host matchContents>
        <FloatingToolbar variant="vibrant">
          <IconButton><Icon source={ICONS.star} size={24} /></IconButton>
          <IconButton><Icon source={ICONS.favorite} size={24} /></IconButton>
          <FloatingToolbar.FloatingActionButton onPress={() => setTaps((n) => n + 1)}>
            <Icon source={ICONS.add} size={24} />
          </FloatingToolbar.FloatingActionButton>
        </FloatingToolbar>
      </Host>
      <StateRow text={`fab taps=${taps}`} />
    </PreviewSection>
  );
}
