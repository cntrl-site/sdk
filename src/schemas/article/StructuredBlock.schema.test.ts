import { SectionSchema } from './Section.schema';
import { StructuredBlockSchema } from './StructuredBlock.schema';
import { StructuredBlockType } from '../../types/article/StructuredBlockType';

// blocks as the API serves them: drawn on the content grid, with the styles their text is set in
const text = {
  typeFace: 'Arial',
  fontSize: 0.0118,
  lineHeight: 0.0174,
  letterSpacing: 0,
  wordSpacing: 0,
  fontWeight: 400,
  fontStyle: 'normal',
  fontVariant: 'normal',
  textTransform: 'none',
  verticalAlign: 'unset',
  textAlign: 'center',
  color: '#000000'
};

const onGrid = (zIndex: number) => ({
  desktop: { paddingTop: 0, zIndex, left: 0.35, width: 0.3, innerPaddingTop: 0.0069, innerPaddingBottom: 0.0076 }
});

const block = (type: StructuredBlockType, id: string, commonParams: object, layoutParams: object) => ({
  id,
  type,
  area: onGrid(1),
  hidden: {},
  state: {},
  commonParams,
  layoutParams: { desktop: layoutParams }
});

const paragraph = (text: string) => [{ start: 0, end: text.length - 1, type: 'unstyled', entities: [] }];

const richText = block(StructuredBlockType.RichText, 'text', {
  text: 'Read the post\n',
  blocks: [{
    start: 0,
    end: 13,
    type: 'unstyled',
    entities: [{ start: 9, end: 13, type: 'LINK', data: { target: '_blank', url: 'https://cntrl.site' } }]
  }]
}, { ...text, rangeStyles: [{ start: 0, end: 4, style: 'COLOR', value: '#112233' }], columns: 2, columnGap: 0.0139, hyphens: 'auto' });

const quote = block(StructuredBlockType.Quote, 'quote', {
  text: 'A quote\n',
  kind: 'boxed',
  blocks: paragraph('A quote\n')
}, { ...text, fontStyle: 'italic', rangeStyles: [], boxBackground: 'oklch(0.95 0 0 / 1)', boxPaddingTop: 0.0278, boxPaddingRight: 0.02, boxPaddingBottom: 0.0278, boxPaddingLeft: 0.02, boxRadius: 0.0111, boxRotation: -4 });

const date = block(StructuredBlockType.Date, 'date', {
  date: '2026-09-23',
  format: 'D MMM YYYY',
  text: '23 Sep 2026\n',
  blocks: paragraph('23 Sep 2026\n')
}, { ...text, rangeStyles: [{ start: 3, end: 6, style: 'FONTWEIGHT', value: '700' }] });

const gallery = block(StructuredBlockType.Image, 'gallery', {
  images: [{ url: 'https://cdn.cntrl.site/a.jpg', altText: 'A hand' }, { url: 'https://cdn.cntrl.site/b.jpg', altText: '' }],
  caption: 'Two views'
}, { opacity: 1, captionStyles: { ...text, fontSize: 0.0069, color: '#E6E6E6', maxWidth: 0.4, innerPaddingTop: 0.002, innerPaddingBottom: 0 } });

const headerImage = block(StructuredBlockType.HeaderImage, 'header-image', {
  url: 'https://cdn.cntrl.site/header.jpg',
  altText: ''
}, { opacity: 1 });

const video = block(StructuredBlockType.Video, 'video', {
  url: 'https://cdn.cntrl.site/clip.mp4',
  coverUrl: null
}, { play: 'auto', muted: true, controls: false });

const code = block(StructuredBlockType.Code, 'code', {
  code: 'const a = 1;\n',
  language: 'typescript',
  theme: 'dracula',
  lines: [
    [{ content: 'const', color: '#FF79C6', fontStyle: 0 }, { content: ' a = 1;', color: '#F8F8F2', fontStyle: 0 }],
    []
  ],
  colors: { background: '#282A36', foreground: '#F8F8F2' }
}, {});

const tableCells = {
  ...text,
  cellPaddingTop: 0.0056,
  cellPaddingBottom: 0.0056,
  columns: [{ width: 0.6, paddingLeft: 0.0069, paddingRight: 0.0069 }, { width: 0.4, paddingLeft: 0.0069, paddingRight: 0 }],
  borderColor: 'oklch(0.85 0 0 / 1)',
  headingBackground: 'oklch(0.95 0 0 / 1)',
  // the box the table is drawn in, which a table of each kind may have
  boxBackground: 'oklch(0.97 0 0 / 1)',
  boxPaddingTop: 0.01,
  boxPaddingRight: 0.02,
  boxPaddingBottom: 0.01,
  boxPaddingLeft: 0.02,
  boxRadius: 0.005
};

const cell = (id: string, text: string, styles: object = {}) => ({ id, text: `${text}\n`, blocks: paragraph(`${text}\n`), styles: { desktop: [], ...styles } });

const table = block(StructuredBlockType.Table, 'table', {
  kind: 'cells',
  header: [cell('h0', 'Name', { desktop: [{ start: 0, end: 4, style: 'FONTWEIGHT', value: '700' }] }), cell('h1', 'Price')],
  rows: [[cell('r00', 'Tea'), cell('r01', '3')], [cell('r10', 'Coffee'), cell('r11', '4')]]
}, tableCells);

const vimeo = block(StructuredBlockType.VimeoEmbed, 'vimeo', {
  url: 'https://player.vimeo.com/video/1',
  coverUrl: null,
  ratioLock: true,
  pointerEvents: 'always'
}, { play: 'auto', controls: false, loop: false, muted: true, pictureInPicture: true, opacity: 1, radius: 0, blur: 0 });

const youtube = block(StructuredBlockType.YoutubeEmbed, 'youtube', {
  url: 'https://www.youtube.com/watch?v=1',
  coverUrl: 'https://cdn.cntrl.site/cover.jpg',
  ratioLock: false
}, { play: 'on-hover', controls: false, loop: true, opacity: 1, radius: 0.01, blur: 0 });

const component = block(StructuredBlockType.Component, 'component', {
  componentId: 'grid',
  content: [{ title: 'One' }],
  parameters: { settings: {} }
}, { opacity: 1, blur: 0, parameters: {} });

const divider = {
  ...block(StructuredBlockType.Divider, 'divider', {}, { color: 'oklch(57.61% 0 90 / 1)' }),
  area: { desktop: { paddingTop: 0.01, zIndex: 9, left: 0.35, width: 0.3, height: 0.0007, innerPaddingTop: 0, innerPaddingBottom: 0 } }
};

const header = {
  id: 'header',
  type: StructuredBlockType.Header,
  area: { desktop: { zIndex: 11 } },
  hidden: {},
  state: {},
  commonParams: { title: 'text', subtitle: 'quote', date: 'date', image: 'header-image' },
  layoutParams: {
    desktop: { variant: 'A', order: ['image', 'subtitle', 'title', 'date'], hiddenElements: [], imageFit: 'cover', coverHeight: 0.8 }
  }
};

const served = [richText, quote, date, gallery, headerImage, video, code, table, vimeo, youtube, component, divider];

function section(structuredContent: object[], extra: object = {}) {
  return {
    id: 'content',
    items: [],
    position: {},
    minHeight: { desktop: { mode: 'control-units', units: 1 } },
    color: { desktop: null },
    hidden: {},
    structuredContent,
    type: 'content-based',
    structuredContentSettings: { paddingBottom: { desktop: 0 }, defaultWidth: { desktop: 0.3 } },
    ...extra
  };
}

describe('StructuredBlockSchema', () => {
  it.each(served.map(served => [served.type, served]))('keeps all of a %s as it is served', (_, served) => {
    expect(StructuredBlockSchema.parse(served)).toEqual(served);
  });

  it('keeps a content-based section\'s header beside its stack', () => {
    const served = section([richText, quote, date, headerImage], { header });
    expect(SectionSchema.parse(served)).toEqual(served);
  });

  it('keeps a section\'s z-index on each layout', () => {
    const served = section([richText], { zIndex: { desktop: 2, mobile: 1 } });
    expect(SectionSchema.parse(served)).toEqual(served);
  });

  it('keeps a header\'s image staying put on the screen, and refuses a value it does not know', () => {
    const sticky = { ...header, layoutParams: { desktop: { ...header.layoutParams.desktop, stickyImage: true } } };
    const served = section([headerImage], { header: sticky });
    expect(SectionSchema.parse(served)).toEqual(served);
    const unknown = { ...header, layoutParams: { desktop: { ...header.layoutParams.desktop, stickyImage: 'yes' } } };
    expect(SectionSchema.safeParse(section([headerImage], { header: unknown })).success).toBe(false);
  });

  it('keeps a header\'s image fading on scroll, and refuses a value it does not know', () => {
    const fading = { ...header, layoutParams: { desktop: { ...header.layoutParams.desktop, fadeOnScroll: true } } };
    const served = section([headerImage], { header: fading });
    expect(SectionSchema.parse(served)).toEqual(served);
    const unknown = { ...header, layoutParams: { desktop: { ...header.layoutParams.desktop, fadeOnScroll: 'yes' } } };
    expect(SectionSchema.safeParse(section([headerImage], { header: unknown })).success).toBe(false);
  });

  it('keeps the fill a header shows as its image fades, and refuses one that is not a colour', () => {
    const filled = { ...header, layoutParams: { desktop: { ...header.layoutParams.desktop, fadeOnScroll: true, background: 'oklch(0.9 0.02 80 / 1)' } } };
    const served = section([headerImage], { header: filled });
    expect(SectionSchema.parse(served)).toEqual(served);
    const unknown = { ...header, layoutParams: { desktop: { ...header.layoutParams.desktop, background: 4 } } };
    expect(SectionSchema.safeParse(section([headerImage], { header: unknown })).success).toBe(false);
  });

  it('takes a section without a header', () => {
    expect(SectionSchema.parse(section([richText]))).not.toHaveProperty('header');
  });

  it('keeps the heading a text block is served as, and takes none on a quote', () => {
    const title = { ...richText, commonParams: { ...richText.commonParams, heading: 'h1' } };
    expect(StructuredBlockSchema.parse(title)).toEqual(title);
    expect(StructuredBlockSchema.parse({ ...quote, commonParams: { ...quote.commonParams, heading: 'h1' } }).commonParams).not.toHaveProperty('heading');
  });

  it('keeps how a text\'s or a quote\'s lines are cleaned up on a layout, and refuses a mode it does not know', () => {
    for (const served of [richText, quote]) {
      const fitted = { ...served, layoutParams: { desktop: { ...served.layoutParams.desktop, beautify: 'typography' } } };
      expect(StructuredBlockSchema.parse(fitted)).toEqual(fitted);
      const unknown = { ...served, layoutParams: { desktop: { ...served.layoutParams.desktop, beautify: 'pretty' } } };
      expect(StructuredBlockSchema.safeParse(unknown).success).toBe(false);
    }
  });

  it('keeps whether an image\'s caption is switched on', () => {
    const switchedOff = { ...gallery, commonParams: { ...gallery.commonParams, showCaption: false } };
    expect(StructuredBlockSchema.parse(switchedOff)).toEqual(switchedOff);
  });

  it('keeps the layouts a gallery opens its images in a lightbox on', () => {
    const withLightbox = { ...gallery, layoutParams: { desktop: { ...gallery.layoutParams.desktop, lightbox: true } } };
    expect(StructuredBlockSchema.parse(withLightbox)).toEqual(withLightbox);
    expect(StructuredBlockSchema.parse(gallery).layoutParams.desktop).not.toHaveProperty('lightbox');
  });

  it('keeps the corner radius of a gallery\'s images on a layout', () => {
    const round = { ...gallery, layoutParams: { desktop: { ...gallery.layoutParams.desktop, radius: 0.01 } } };
    expect(StructuredBlockSchema.parse(round)).toEqual(round);
  });

  it('keeps how a block comes into view on scroll', () => {
    const animated = { ...richText, area: { desktop: { ...onGrid(1).desktop, animation: { fade: true, slide: false } } } };
    expect(StructuredBlockSchema.parse(animated)).toEqual(animated);
  });

  it('reads a gallery served by an older API, with urls and one alt text, as images that each carry it', () => {
    const older = { ...gallery, commonParams: { urls: ['https://cdn.cntrl.site/a.jpg', ''], altText: 'Two views', caption: 'Seen' } };
    expect(StructuredBlockSchema.parse(older).commonParams).toEqual({
      images: [{ url: 'https://cdn.cntrl.site/a.jpg', altText: 'Two views' }, { url: '', altText: 'Two views' }],
      caption: 'Seen'
    });
  });

  it('drops the urls and alt text an API still serves beside the images for sites on an older SDK', () => {
    const both = { ...gallery, commonParams: { ...gallery.commonParams, urls: ['https://cdn.cntrl.site/a.jpg', 'https://cdn.cntrl.site/b.jpg'], altText: '' } };
    expect(StructuredBlockSchema.parse(both)).toEqual(gallery);
  });

  it('takes a gallery or a video whose file the API could not resolve, served with an empty url', () => {
    const missing = { ...gallery, commonParams: { ...gallery.commonParams, images: [{ url: 'https://cdn.cntrl.site/a.jpg', altText: '' }, { url: '', altText: '' }] } };
    expect(StructuredBlockSchema.parse(missing)).toEqual(missing);
    const gone = { ...video, commonParams: { ...video.commonParams, url: '' } };
    expect(StructuredBlockSchema.parse(gone)).toEqual(gone);
  });

  it('drops a block of a type it does not know from a section\'s stack, and keeps the others', () => {
    const unknown = { ...code, id: 'later', type: 'chart-block', commonParams: { series: [] }, layoutParams: { desktop: {} } };
    const parsed = SectionSchema.parse(section([richText, unknown, divider]));
    expect(parsed.structuredContent.map(({ id }) => id)).toEqual(['text', 'divider']);
    expect(SectionSchema.safeParse(section([{ ...unknown, type: StructuredBlockType.Code }])).success).toBe(false);
  });

  it('rejects a text block served without the styles of its text', () => {
    const { typeFace, ...unstyled } = text;
    expect(StructuredBlockSchema.safeParse({ ...richText, layoutParams: { desktop: { ...unstyled, rangeStyles: [] } } }).success).toBe(false);
  });

  it('takes a table scrolling inside its box as wide as its columns, wider than the layout if need be, each column its share of it', () => {
    const scrolling = { ...table, layoutParams: { desktop: { ...tableCells, sizing: 'scroll', tableWidth: 1.8 } } };
    expect(StructuredBlockSchema.parse(scrolling)).toEqual(scrolling);
    expect(StructuredBlockSchema.parse({ ...table, layoutParams: { desktop: { ...tableCells, sizing: 'fill' } } })).toMatchObject({ layoutParams: { desktop: { sizing: 'fill' } } });
    expect(StructuredBlockSchema.safeParse({ ...table, layoutParams: { desktop: { ...tableCells, sizing: 'wrap' } } }).success).toBe(false);
    expect(StructuredBlockSchema.safeParse({ ...table, layoutParams: { desktop: { ...tableCells, sizing: 'scroll', tableWidth: 0 } } }).success).toBe(false);
  });

  it('rejects a table served without the styles of its cells, without its columns, with a cell of plain text, or of a kind it does not know', () => {
    const { typeFace, ...unstyled } = tableCells;
    const { columns, ...uncolumned } = tableCells;
    expect(StructuredBlockSchema.safeParse({ ...table, layoutParams: { desktop: unstyled } }).success).toBe(false);
    expect(StructuredBlockSchema.safeParse({ ...table, layoutParams: { desktop: uncolumned } }).success).toBe(false);
    expect(StructuredBlockSchema.safeParse({ ...table, commonParams: { ...table.commonParams, header: ['Name', 'Price'] } }).success).toBe(false);
    expect(StructuredBlockSchema.safeParse({ ...table, commonParams: { ...table.commonParams, kind: 'bars' } }).success).toBe(false);
  });
});
