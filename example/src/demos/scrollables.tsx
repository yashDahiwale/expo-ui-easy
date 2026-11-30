import { useRef, useState } from 'react';
import type { PagerViewHandle } from 'expo-ui-easy';
import {
  Box, Carousel, PagerView,
  Host, LazyColumn, LazyRow, ListItem, PullToRefreshBox, Shapes, Text,
  background, clip, fillMaxWidth, height, paddingAll, width,
} from 'expo-ui-easy';
import { ActionButton, PreviewSection, StateRow } from '../ui';

const COLORS = ['#6750A4', '#1565C0', '#2E7D32', '#E65100', '#B71C1C', '#00838F'] as const;
const ROWS = Array.from({ length: 200 }, (_, i) => i);
const keyOf = (n: number): string => String(n);

function Swatch({ index, w, h }: { index: number; w?: number; h?: number }) {
  return (
    <Box
      modifiers={[
        ...(w !== undefined ? [width(w)] : [fillMaxWidth()]),
        height(h ?? 80),
        clip(Shapes.RoundedCorner(16)),
        background(COLORS[index % COLORS.length] ?? '#6750A4'),
      ]}
    />
  );
}

export function LazyColumnDemo() {
  return (
    <PreviewSection
      title="200 rows, one Host"
      description="Scrolls inside its own fixed-height Host. Only the visible rows are composed."
      code={`<Host style={{ height: 220 }}>\n  <LazyColumn>\n    <LazyColumn.Items data={rows} keyExtractor={(n) => String(n)}>\n      {({ item }) => <ListItem>...</ListItem>}\n    </LazyColumn.Items>\n  </LazyColumn>\n</Host>`}>
      <Host style={{ height: 220, alignSelf: 'stretch' }}>
        <LazyColumn>
          <LazyColumn.Items data={ROWS} keyExtractor={keyOf}>
            {({ item }: { item: number }) => (
              <ListItem modifiers={[fillMaxWidth()]}>
                <ListItem.HeadlineContent><Text>{`Row ${item}`}</Text></ListItem.HeadlineContent>
              </ListItem>
            )}
          </LazyColumn.Items>
        </LazyColumn>
      </Host>
    </PreviewSection>
  );
}

export function LazyRowDemo() {
  return (
    <PreviewSection title="Horizontal list" description="LazyRow.Items recycles the same way.">
      <LazyRow>
        <LazyRow.Items data={ROWS.slice(0, 30)} keyExtractor={keyOf}>
          {({ item }: { item: number }) => <Swatch index={item} w={90} h={90} />}
        </LazyRow.Items>
      </LazyRow>
    </PreviewSection>
  );
}

export function HorizontalPagerDemo() {
  const [page, setPage] = useState(0);
  const [settled, setSettled] = useState(0);
  const [dragging, setDragging] = useState(false);
  const [interaction, setInteraction] = useState('-');
  const [offset, setOffset] = useState(0);
  const pager = useRef<PagerViewHandle>(null);
  return (
    <PreviewSection title="Swipeable pages" description="Includes page, settled, scroll, drag and imperative navigation APIs.">
      <PagerView
        ref={pager}
        initialPage={1}
        onCurrentPageChange={setPage}
        onSettledPageChange={setSettled}
        onPageScroll={(_, pageOffset) => setOffset(pageOffset)}
        onScrollInProgressChange={setDragging}
        onDragInteraction={setInteraction}
        pageSpacing={12}
        contentPadding={{ start: 16, end: 16 }}
        beyondViewportPageCount={1}
        userScrollEnabled
        reverseLayout={false}
        modifiers={[fillMaxWidth(), height(140)]}>
        {COLORS.slice(0, 4).map((_, i) => (
          <Swatch key={i} index={i} h={120} />
        ))}
      </PagerView>
      <ActionButton label="Previous" tone="neutral" onPress={() => void pager.current?.animateScrollToPage(Math.max(0, page - 1))} />
      <ActionButton label="Next" tone="neutral" onPress={() => void pager.current?.animateScrollToPage(Math.min(3, page + 1))} />
      <ActionButton label="Jump first" tone="neutral" onPress={() => void pager.current?.scrollToPage(0)} />
      <StateRow text={`page=${page} settled=${settled} scrolling=${String(dragging)} drag=${interaction} offset=${offset.toFixed(2)}`} />
    </PreviewSection>
  );
}

export function CarouselDemo() {
  return (
    <>
      <PreviewSection title="Multi-browse" description="Several items at once, varying in size.">
        <Carousel variant="multi-browse" preferredItemWidth={160} itemSpacing={8} contentPadding={16} flingBehavior="singleAdvance">
          {COLORS.map((_, i) => <Swatch key={i} index={i} h={120} />)}
        </Carousel>
      </PreviewSection>
      <HorizontalUncontainedCarouselDemo />
      <HorizontalCenteredHeroCarouselDemo />
    </>
  );
}

export function HorizontalUncontainedCarouselDemo() {
  return (
    <PreviewSection title="Uncontained" description="Uniform items that scroll freely with noSnap.">
      <Carousel variant="uncontained" itemWidth={120} itemSpacing={8} contentPadding={16} flingBehavior="noSnap">
        {COLORS.map((_, i) => <Swatch key={i} index={i} h={100} />)}
      </Carousel>
    </PreviewSection>
  );
}

export function HorizontalCenteredHeroCarouselDemo() {
  return (
    <PreviewSection title="Centered hero" description="One large item in the middle, smaller ones on the sides.">
      <Carousel variant="centered-hero" itemSpacing={8} contentPadding={16} preferredItemWidth={180} minSmallItemWidth={40} maxSmallItemWidth={80}>
        {COLORS.map((_, i) => <Swatch key={i} index={i} h={140} />)}
      </Carousel>
    </PreviewSection>
  );
}

export function PullToRefreshBoxDemo() {
  const [refreshing, setRefreshing] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const refresh = () => {
    setRefreshing(true);
    if (timer.current !== null) clearTimeout(timer.current);
    timer.current = setTimeout(() => setRefreshing(false), 1500);
  };
  return (
    <PreviewSection title="Pull to refresh" description="Pull down inside the box: the indicator shows for 1.5 s, then onRefresh ends. `isRefreshing` is controlled.">
      <Host style={{ height: 200, alignSelf: 'stretch' }}>
        <PullToRefreshBox isRefreshing={refreshing} onRefresh={refresh}>
          <LazyColumn>
            <LazyColumn.Items data={ROWS.slice(0, 30)} keyExtractor={keyOf}>
              {({ item }: { item: number }) => <Text modifiers={[paddingAll(12)]}>{`Item ${item}`}</Text>}
            </LazyColumn.Items>
          </LazyColumn>
        </PullToRefreshBox>
      </Host>
      <ActionButton label="Start refresh from JS" tone="neutral" onPress={refresh} />
      <StateRow text={`isRefreshing=${String(refreshing)}`} />
    </PreviewSection>
  );
}
