import { BeautifyMode, HeadingTag, Hyphens, RichTextBlock, RichTextStyle, TextAlign, TextTransform, VerticalAlign } from './RichText';
import { ItemState } from './ItemState';
import { StructuredBlockType } from './StructuredBlockType';
import { ComponentLayoutParams, Link, RichTextLayoutParams, VimeoEmbedCommonParams, VimeoEmbedLayoutParams, YoutubeEmbedCommonParams, YoutubeEmbedLayoutParams } from './Params.type';

type LayoutIdentifier = string;

export interface StructuredBlockAnimation {
  fade: boolean;
  slide: boolean;
}

export interface StructuredBlockArea {
  width?: number;
  height?: number;
  /**
   * The gap above the block, or above a section header. A content-based section draws its stack's
   * blocks with none, whatever they hold; a default section's blocks keep theirs.
   */
  paddingTop?: number;
  zIndex: number;
  alignment?: 'left' | 'center' | 'right';
  horizontalOffset?: number;
  /** Where a block drawn on the content grid starts, as a share of the layout width. */
  left?: number;
  /** The space inside a block drawn on the content grid, above and below what it shows. */
  innerPaddingTop?: number;
  innerPaddingBottom?: number;
  /** Set on the layouts where the block animates as the page scrolls to it. */
  animation?: StructuredBlockAnimation;
}

/** How a block's text is set on a layout, resolved from what it was drawn with in the editor: the type a rich text item carries. */
export type StructuredBlockTextStyles = Pick<
  RichTextLayoutParams,
  'typeFace' | 'fontSize' | 'lineHeight' | 'letterSpacing' | 'wordSpacing' | 'fontWeight' | 'fontStyle' | 'fontVariant'
  | 'textTransform' | 'verticalAlign' | 'textAlign' | 'color'
>;

export interface StructuredBlockComponentCommonParams {
  componentId: string;
  content?: any;
  parameters?: Record<string, any>;
}

/** The text of a text block, a quote, a date or a table cell. */
interface StructuredBlockTextCommonParams {
  text: string;
  blocks: RichTextBlock[];
}

export interface StructuredBlockRichTextCommonParams extends StructuredBlockTextCommonParams {
  /**
   * The tag the text is a heading in: for now the API gives text in the Title preset the page's h1,
   * text in the Heading preset an h2 and text in the Subheading preset an h3.
   */
  heading?: HeadingTag;
}

export interface StructuredBlockRichTextLayoutParams extends StructuredBlockTextStyles {
  rangeStyles: RichTextStyle[];
  /**
   * The columns a text block of the stack flows its text in, the gap between them as a share of the
   * layout width, and whether its lines hyphenate. Absent on a quote's, a date's or a header's text.
   */
  columns?: number;
  columnGap?: number;
  hyphens?: Hyphens;
  beautify?: BeautifyMode;
  /** Whether words are hyphenated; absent where it never was set, which follows the clean up's typography. */
  hyphenate?: boolean;
}

export interface StructuredBlockQuoteCommonParams extends StructuredBlockTextCommonParams {
  kind: string;
}

/**
 * The box a quote's text or a table is drawn in: its fill; the space inside it above and below; the
 * space on either side, where the box grows out past the columns the text or the table is placed on,
 * which stay where they are; its corner radius; and its turn, in degrees clockwise, absent for none,
 * which leaves the blocks around it where they are. Lengths are shares of the layout width; each
 * absent where nothing boxes the block. The fill is the box's, not the text's or a table's cells'.
 */
export interface StructuredBlockBoxParams {
  boxBackground?: string;
  boxPaddingTop?: number;
  boxPaddingRight?: number;
  boxPaddingBottom?: number;
  boxPaddingLeft?: number;
  boxRadius?: number;
  boxRotation?: number;
}

/** A quote's text is drawn in a box: absent where its kind draws none. */
export type StructuredBlockQuoteLayoutParams = StructuredBlockRichTextLayoutParams & StructuredBlockBoxParams;

/** A date comes as the text it reads as, its day, month and year styled as ranges of it. */
export interface StructuredBlockDateCommonParams extends StructuredBlockTextCommonParams {
  /** YYYY-MM-DD */
  date: string;
  format: string;
}

/**
 * An image's caption, and whether it is switched on: an image whose caption button was never
 * pressed shows any caption it has. The API serves only the captions to draw; `getShownCaption`
 * gives a site the same answer from either.
 */
interface ImageCaptionParams {
  caption?: string;
  showCaption?: boolean;
}

/** One image of an image block: its url, empty where the API could not resolve the file, and the alt text that describes it. */
export interface BlockImage {
  url: string;
  altText: string;
}

/** A gallery of one image or more, side by side in one row. */
export interface StructuredBlockImageCommonParams extends ImageCaptionParams {
  images: BlockImage[];
}

/**
 * How an image's caption is set on a layout, and its box: centered under the image, as wide as
 * `maxWidth` (a share of the layout width) or as the image where that is narrower, with the space
 * inside it above and below its text, as a block's area has inside it.
 */
export interface StructuredBlockCaptionStyles extends StructuredBlockTextStyles {
  maxWidth?: number;
  innerPaddingTop?: number;
  innerPaddingBottom?: number;
}

export interface StructuredBlockImageLayoutParams {
  opacity: number;
  /** Set where the image has a caption. */
  captionStyles?: StructuredBlockCaptionStyles;
  /** Set on the layouts where a gallery's images open full screen when clicked. */
  lightbox?: boolean;
  /** The images' corner radius, a share of the layout width; absent, square. */
  radius?: number;
}

/** A section header's key image: the url is empty until an image is uploaded. */
export interface StructuredBlockHeaderImageCommonParams extends ImageCaptionParams {
  url: string;
  altText: string;
}

export interface StructuredBlockVideoCommonParams {
  url: string;
  coverUrl: string | null;
}

export interface StructuredBlockVideoLayoutParams {
  play: 'on-hover' | 'on-click' | 'auto';
  muted: boolean;
  controls: boolean;
}

export interface StructuredBlockDividerCommonParams {}

/** A divider is a line as tall as its area's `height`. */
export interface StructuredBlockDividerLayoutParams {
  color: string;
}

export interface CodeToken {
  content: string;
  color?: string;
  /** Bits: 1 italic, 2 bold, 4 underline, 8 strikethrough. */
  fontStyle?: number;
}

/** The colours of the box the code is drawn in. */
export interface CodeColors {
  background: string;
  foreground: string;
}

/**
 * `language` and `theme` are shiki ids. The code comes coloured in its theme, as lines of tokens;
 * plain, and without `colors`, where the theme could not be loaded.
 */
export interface StructuredBlockCodeCommonParams {
  code: string;
  language: string;
  theme: string;
  lines: CodeToken[][];
  colors?: CodeColors;
}

export interface StructuredBlockCodeLayoutParams {}

export const TABLE_KINDS = ['cells', 'rows', 'lines'] as const;

/**
 * What a table draws: `cells` a heading row over a grid of lines; `rows` every row plain, the two
 * fills alternating from the first; `lines` a heading row and a line between each pair of rows,
 * nothing vertical and nothing around.
 */
export type TableKind = typeof TABLE_KINDS[number];

export const TABLE_SIZINGS = ['fill', 'scroll'] as const;

/**
 * How a table is as wide as it is on a layout: `fill` the whole of its box, each column a share of
 * that; `scroll` as wide as its columns together, each as wide as it is set, scrolling sideways
 * inside its box where it is wider than that.
 */
export type TableSizing = typeof TABLE_SIZINGS[number];

/**
 * One cell of a table: rich text as a text block holds it, its paragraphs with their links, and
 * the styles of its ranges on every layout the site is served, the colours resolved. The styles
 * are kept with the cell, not in the table's layout params, as the editor keeps them: a cell
 * comes and goes with its row or column.
 */
export interface StructuredBlockTableCell extends StructuredBlockTextCommonParams {
  id: string;
  styles: Record<LayoutIdentifier, RichTextStyle[]>;
}

/** A heading row and the body rows under it, every row as long as the heading. */
export interface StructuredBlockTableCommonParams {
  kind: TableKind;
  header: StructuredBlockTableCell[];
  rows: StructuredBlockTableCell[][];
}

/** One column of a table: its share of the table's width, the shares summing to one, and the space inside its cells on either side as a share of the layout width. */
export interface StructuredBlockTableColumn {
  width: number;
  paddingLeft: number;
  paddingRight: number;
}

/**
 * A table's cells, set in the text styles they are served with and spaced inside above and below,
 * as shares of the layout width; whether it fills its box or scrolls inside it -- filling it where
 * it is served without one --, as wide as its columns then, its width a share of the layout width;
 * its columns; the colour of the lines between the cells, and the two fills -- the heading row's
 * and the body's, or every other row's -- absent where there is none; and the box it is drawn in.
 * Each kind of table is styled apart.
 */
export interface StructuredBlockTableLayoutParams extends StructuredBlockTextStyles, StructuredBlockBoxParams {
  cellPaddingTop: number;
  cellPaddingBottom: number;
  sizing?: TableSizing;
  tableWidth?: number;
  columns: StructuredBlockTableColumn[];
  borderColor?: string;
  headingBackground?: string;
  bodyBackground?: string;
}

export const HEADER_ELEMENT_KINDS = ['image', 'subtitle', 'title', 'date'] as const;

export type HeaderElementKind = typeof HEADER_ELEMENT_KINDS[number];

/** The ids of the blocks a section header draws, one per element: they are blocks of the section's structured content. */
export type StructuredBlockHeaderCommonParams = Record<HeaderElementKind, string>;

/**
 * 'A' draws the key image behind the other elements, anchored to its bottom; 'B' draws every element
 * in order. A variant A image either keeps its proportions or covers a header `coverHeight` of the
 * viewport's height tall, and with `stickyImage` stays put on the screen while the header scrolls
 * over it, as a section's fixed background does; absent, it scrolls with the header. With
 * `fadeOnScroll` it zooms in a little and fades out as it scrolls off the screen's top, from when a
 * third of it is left on the screen, and comes back as the page scrolls back; absent, it stays still.
 * While a variant A image fades, the header is filled with `background`, which shows as the image
 * fades; absent, or on a header whose image keeps still, the header is clear.
 */
export interface StructuredBlockHeaderLayoutParams {
  variant: 'A' | 'B';
  order: HeaderElementKind[];
  hiddenElements: HeaderElementKind[];
  imageFit: 'original' | 'cover';
  coverHeight: number;
  stickyImage?: boolean;
  fadeOnScroll?: boolean;
  background?: string;
}

export interface StructuredBlockLayoutParamsMap {
  [StructuredBlockType.Component]: ComponentLayoutParams;
  [StructuredBlockType.RichText]: StructuredBlockRichTextLayoutParams;
  [StructuredBlockType.Image]: StructuredBlockImageLayoutParams;
  [StructuredBlockType.VimeoEmbed]: VimeoEmbedLayoutParams;
  [StructuredBlockType.YoutubeEmbed]: YoutubeEmbedLayoutParams;
  [StructuredBlockType.Divider]: StructuredBlockDividerLayoutParams;
  [StructuredBlockType.Date]: StructuredBlockRichTextLayoutParams;
  [StructuredBlockType.Header]: StructuredBlockHeaderLayoutParams;
  [StructuredBlockType.HeaderImage]: StructuredBlockImageLayoutParams;
  [StructuredBlockType.Video]: StructuredBlockVideoLayoutParams;
  [StructuredBlockType.Quote]: StructuredBlockQuoteLayoutParams;
  [StructuredBlockType.Code]: StructuredBlockCodeLayoutParams;
  [StructuredBlockType.Table]: StructuredBlockTableLayoutParams;
}

export interface StructuredBlockCommonParamsMap {
  [StructuredBlockType.Component]: StructuredBlockComponentCommonParams;
  [StructuredBlockType.RichText]: StructuredBlockRichTextCommonParams;
  [StructuredBlockType.Image]: StructuredBlockImageCommonParams;
  [StructuredBlockType.VimeoEmbed]: VimeoEmbedCommonParams;
  [StructuredBlockType.YoutubeEmbed]: YoutubeEmbedCommonParams;
  [StructuredBlockType.Divider]: StructuredBlockDividerCommonParams;
  [StructuredBlockType.Date]: StructuredBlockDateCommonParams;
  [StructuredBlockType.Header]: StructuredBlockHeaderCommonParams;
  [StructuredBlockType.HeaderImage]: StructuredBlockHeaderImageCommonParams;
  [StructuredBlockType.Video]: StructuredBlockVideoCommonParams;
  [StructuredBlockType.Quote]: StructuredBlockQuoteCommonParams;
  [StructuredBlockType.Code]: StructuredBlockCodeCommonParams;
  [StructuredBlockType.Table]: StructuredBlockTableCommonParams;
}

export interface StructuredBlock<T extends StructuredBlockType> {
  id: string;
  type: T;
  label?: string | null;
  /** Where the block leads when clicked: for now only a component that takes a link, a button, has one. */
  link?: Link;
  area: Record<LayoutIdentifier, StructuredBlockArea>;
  layoutParams: Record<LayoutIdentifier, StructuredBlockLayoutParamsMap[T]>;
  commonParams: StructuredBlockCommonParamsMap[T];
  hidden?: Record<LayoutIdentifier, boolean>;
  state: ItemState<T>;
}

/** The block types a section's stack holds: every type but the header, which is the section's own and points at blocks of the stack. */
export type StackBlockType = Exclude<StructuredBlockType, StructuredBlockType.Header>;

export type StructuredBlockAny = StructuredBlock<StackBlockType>;

export type ComponentStructuredBlock = StructuredBlock<StructuredBlockType.Component>;
export type RichTextStructuredBlock = StructuredBlock<StructuredBlockType.RichText>;
export type ImageStructuredBlock = StructuredBlock<StructuredBlockType.Image>;
export type VimeoEmbedStructuredBlock = StructuredBlock<StructuredBlockType.VimeoEmbed>;
export type YoutubeEmbedStructuredBlock = StructuredBlock<StructuredBlockType.YoutubeEmbed>;
export type DividerStructuredBlock = StructuredBlock<StructuredBlockType.Divider>;
export type DateStructuredBlock = StructuredBlock<StructuredBlockType.Date>;
export type HeaderStructuredBlock = StructuredBlock<StructuredBlockType.Header>;
export type HeaderImageStructuredBlock = StructuredBlock<StructuredBlockType.HeaderImage>;
export type VideoStructuredBlock = StructuredBlock<StructuredBlockType.Video>;
export type QuoteStructuredBlock = StructuredBlock<StructuredBlockType.Quote>;
export type CodeStructuredBlock = StructuredBlock<StructuredBlockType.Code>;
export type TableStructuredBlock = StructuredBlock<StructuredBlockType.Table>;
