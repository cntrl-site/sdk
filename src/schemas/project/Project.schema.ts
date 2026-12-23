import { z } from 'zod';
import { LayoutSchema } from './Layout.schema';
import { FontFileTypes } from '../../types/project/Fonts';

export const ProjectSchema = z.object({
  id: z.string().min(1),
  html: z.object({
    head: z.string(),
    afterBodyOpen: z.string(),
    beforeBodyClose: z.string()
  }),
  meta: z.object({
    title: z.string().optional(),
    description: z.string().optional(),
    opengraphThumbnail: z.string().optional(),
    keywords: z.string().optional(),
    favicon: z.string().optional(),
    lang: z.string().optional()
  }),
  layouts: z.array(LayoutSchema),
  pages: z.array(z.object({
    title: z.string(),
    articleId: z.string().min(1),
    slug: z.string(),
    meta: z.object({
      title: z.string().optional(),
      description: z.string().optional(),
      opengraphThumbnail: z.string().optional(),
      keywords: z.string().optional(),
      enabled: z.boolean()
    }).optional(),
    id: z.string().min(1),
    lang: z.string().min(1).optional(),
    isPublished: z.boolean().optional(),
    isAuthProtected: z.boolean().optional(),
    bodyColor: z.string().optional(),
    lastModified: z.string().optional()
  })),
  fonts: z.object({
    google: z.string(),
    adobe: z.string(),
    custom: z.array(z.object({
      name: z.string().min(1),
      style: z.string().min(1),
      weight: z.number(),
      files: z.array(
        z.object({
          type: z.nativeEnum(FontFileTypes),
          url: z.string()
        })
      ),
      // only what getDeclaredFonts reads; the rest of each axis passes through
      axes: z.array(z.object({
        tag: z.string(),
        min: z.number(),
        max: z.number()
      }).passthrough()).optional()
    }))
  }),
  primaryDomain: z.string().nullable().optional()
});
