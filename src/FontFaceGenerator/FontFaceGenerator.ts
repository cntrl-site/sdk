import { CustomFont } from '../types/project/Fonts';

const FILE_TYPES_MAP: Record<string, string> = {
  ttf: 'truetype',
  otf: 'opentype'
};

const FILE_TYPES_PRIORITY: string[] = ['woff2', 'woff', 'otf', 'ttf'];

const getFileTypePriority = (type: string): number => {
  const index = FILE_TYPES_PRIORITY.indexOf(type);
  return index === -1 ? FILE_TYPES_PRIORITY.length : index;
};

export class FontFaceGenerator {
  constructor(
    private fonts: CustomFont[]
  ) {}

  generate(): string {
    return this.fonts.map(font => {
      const eotFile = font.files.find(file => file.type === 'eot');
      const otherFiles = font.files
        .filter(file => file.type !== 'eot')
        .sort((a, b) => getFileTypePriority(a.type) - getFileTypePriority(b.type))
        .map(file => `url('${file.url}') format('${FILE_TYPES_MAP[file.type] || file.type}')`);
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
