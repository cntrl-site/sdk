import { Section, SectionHeightMode } from '../../types/article/Section';
import { z, ZodType, ZodTypeDef } from 'zod';
import { ItemSchema } from './Item.schema';
import { HeaderStructuredBlockSchema, StructuredBlockSchema } from './StructuredBlock.schema';
import { StructuredBlockType } from '../../types/article/StructuredBlockType';

const STACK_BLOCK_TYPES = new Set<string>(Object.values(StructuredBlockType).filter(type => type !== StructuredBlockType.Header));

/** The API adds block types over time; a site on a build that does not know one skips that block rather than the whole article. */
function knownBlocksOf(stack: unknown): unknown {
  if (!Array.isArray(stack)) return stack;
  return stack.filter(block => typeof block === 'object' && block !== null && STACK_BLOCK_TYPES.has((block as { type?: unknown }).type as string));
}

export const SectionHeightSchema = z.object({
  mode: z.nativeEnum(SectionHeightMode),
  units: z.number().nonnegative(),
  vhUnits: z.number().nonnegative().optional()
});

export const ContentBasedSectionSettingsSchema = z.object({
  defaultWidth: z.record(z.number().nonnegative()),
  paddingBottom: z.record(z.number().nonnegative()),
});

export const ComponentBasedSectionSettingsSchema = z.object({
  paddingBottom: z.record(z.number().nonnegative()),
});

const SectionVideoSchema = z.object({
  url: z.string(),
  size: z.string(),
  type: z.literal('video'),
  play: z.enum(['on-click', 'auto']),
  coverUrl: z.string().nullable(),
  position: z.string(),
  offsetX: z.number().nullable(),
  opacity: z.number().min(0).max(1).optional(),
  scale: z.number().positive().optional()
});

const SectionImageSchema = z.object({
  url: z.string(),
  type: z.literal('image'),
  size: z.string(),
  position: z.string(),
  offsetX: z.number().nullable(),
  opacity: z.number().min(0).max(1).optional(),
  tileSize: z.number().min(0).max(100).optional(),
  scale: z.number().positive().optional()
});

export const SectionMediaSchema = z.discriminatedUnion('type', [SectionVideoSchema, SectionImageSchema]);

const SectionBaseSchema = z.object({
  id: z.string().min(1),
  name: z.string().optional(),
  items: z.array(ItemSchema),
  position: z.record(z.number()),
  zIndex: z.record(z.number()).optional(),
  color: z.record(z.nullable(z.string())),
  hidden: z.record(z.boolean()),
  minHeight: z.record(SectionHeightSchema),
  structuredContent: z.preprocess(knownBlocksOf, z.array(StructuredBlockSchema)),
  media: z.record(SectionMediaSchema).optional()
});

const DefaultSectionSchema = SectionBaseSchema.extend({
  type: z.literal('default'),
  structuredContentSettings: ComponentBasedSectionSettingsSchema,
});

const ContentBasedSectionSchema = SectionBaseSchema.extend({
  type: z.literal('content-based'),
  structuredContentSettings: ContentBasedSectionSettingsSchema,
  header: HeaderStructuredBlockSchema.optional()
});

// parsed from what the API serves, so its input is anything: the stack is read through a filter
export const SectionSchema: ZodType<Section, ZodTypeDef, unknown> = z.discriminatedUnion('type', [
  DefaultSectionSchema,
  ContentBasedSectionSchema
]);
