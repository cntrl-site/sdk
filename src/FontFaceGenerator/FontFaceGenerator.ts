import { CustomFont, CustomFontFile, FontFileTypes } from '../types/project/Fonts';

type SrcFontFileType = Exclude<FontFileTypes, FontFileTypes.EOT>;

const SRC_FILE_TYPES: Record<SrcFontFileType, { format: string; priority: number }> = {
  [FontFileTypes.WOFF2]: { format: 'woff2', priority: 0 },
  [FontFileTypes.WOFF]: { format: 'woff', priority: 1 },
  [FontFileTypes.OTF]: { format: 'opentype', priority: 2 },
  [FontFileTypes.TTF]: { format: 'truetype', priority: 3 }
};

const isSrcFile = (file: CustomFontFile): file is CustomFontFile & { type: SrcFontFileType } =>
  file.type !== FontFileTypes.EOT;

export class FontFaceGenerator {
  constructor(
    private fonts: CustomFont[]
  ) {}

  generate(): string {
    return this.fonts.map(font => {
      const eotFile = font.files.find(file => file.type === FontFileTypes.EOT);
      const otherFiles = font.files
        .filter(isSrcFile)
        .sort((a, b) => SRC_FILE_TYPES[a.type].priority - SRC_FILE_TYPES[b.type].priority)
        .map(file => `url('${file.url}') format('${SRC_FILE_TYPES[file.type].format}')`);
      return `
@font-face {
  font-family: "${font.name}";
  font-weight: ${font.weight};
  font-style: ${font.style};
  font-display: swap;
  ${eotFile ? `src: url('${eotFile.url}');\n  ` : ''}src: ${otherFiles.join(', ')};
}`;
    }).join('\n');
  }
}
