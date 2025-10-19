import { z } from 'zod'
import get from 'lodash.get'
import { MESSAGES } from '@/constants/app.constant'
import type { ProductCategoryDef } from '@/features/product/types/product-category.type'
import { ProductGroupDef } from '../types/product-group.type'

export const productSchema = z
  .object({
    id: z.any(),
    documentId: z.any(),
    name: z.string().nonempty({ message: MESSAGES.REQUIRE }),
    slogan: z.string().optional(),
    sku: z.string().nonempty({ message: MESSAGES.REQUIRE }),
    price: z.string().nonempty({ message: MESSAGES.REQUIRE }),
    priceMarket: z.string().optional(),
    vat: z.string().nonempty({ message: MESSAGES.REQUIRE }),
    description: z.string().optional(),
    addon: z.string().optional(),
    productInfo: z.string().optional(),
    content: z.string().optional(),
    saleInfo: z.string().optional(),
    // Variants is only required when type is 'configable'
    variants: z.string().optional(),
    thumbnail: z.any().refine((file) => !!get(file, 'id'), MESSAGES.REQUIRE),
    isPublic: z.coerce.boolean(),
    type: z.enum(['simple', 'configable'], {
      required_error: MESSAGES.REQUIRE,
    }),
    totalView: z.string().optional(),
    publicTime: z.string().nonempty({ message: MESSAGES.REQUIRE }),
    category: z
      .custom<ProductCategoryDef>()
      .refine((category) => !!get(category, 'id'), MESSAGES.REQUIRE),
    groups: z
      .array(z.custom<ProductGroupDef>())
      .refine((arr) => arr.length > 0, {
        message: MESSAGES.REQUIRE,
      }),
    seo: z
      .object({
        title: z.string().optional(),
        description: z.string().optional(),
        keyword: z.any().optional(),
        thumbnail: z.any().optional(),
      })
      .optional(),
    rating: z.string().optional(),
    totalReview: z.string().optional(),
    author: z.string().optional(),
    orderNumber: z.string().optional(),

    slug: z.string().nonempty({ message: MESSAGES.REQUIRE }),
    productVariants: z.array(
      z.object({
        detail: z.any().refine((val) => get(val, 'documentId') !== undefined, {
          message: MESSAGES.REQUIRE,
        }),
        name: z.any(),
        sku: z.any(),
        orderNumber: z.any(),
        variant: z.any(),
        price: z.any(),
        priceMarket: z.any(), // since it's typed as `any`
        vat: z.any(),
        createdAt: z.any(),
        updatedAt: z.any(),
        publishedAt: z.any(),
        misaProductId: z.any(), // also `any`
        weight: z.any(), // also `any`
        thumbnail: z.any(),
        product: z.any(),
      })
    ),
    productTastes: z.array(z.number()).refine((arr) => arr.length > 0, {
      message: MESSAGES.REQUIRE,
    }),
    productPurposes: z.array(z.number()).refine((arr) => arr.length > 0, {
      message: MESSAGES.REQUIRE,
    }),
    productMaterial: z.array(z.number()).refine((arr) => arr.length > 0, {
      message: MESSAGES.REQUIRE,
    }),
  })
  .superRefine((data, ctx) => {
    if (data.type === 'configable') {
      const hasVariants = data.productVariants.length > 0
      if (!hasVariants) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: MESSAGES.REQUIRE,
          path: ['variants'],
        })
        return
      }
    }
  })

export const PRODUCT_DEFAULT_VALUE: z.infer<typeof productSchema> = {
  name: '',
  slogan: '',
  sku: '',
  vat: '8',
  slug: '',
  price: '',
  priceMarket: '',
  description: '',
  addon: '',
  productInfo: '',
  content: '',
  saleInfo: '',
  variants: '',
  thumbnail: null,
  isPublic: true,
  type: 'simple',
  totalView: '1',
  publicTime: new Date().toISOString(),
  author: 'Hồng Lam',
  category: {
    name: '',
    id: 0,
    documentId: '',
    thumbnail: null,
    description: '',
    orderNumber: '',
    slug: '',
    content: '',
    locale: 'vi',
    localizations: [],
    seo: {
      title: '',
      description: '',
    },
    totalView: '',
    parent: null,
    children: null,
    createdAt: new Date().toISOString(),
  },
  groups: [],
  seo: {
    title: '',
    description: '',
    keyword: '',
    thumbnail: null,
  },
  rating: '5',
  totalReview: '0',
  orderNumber: '1',
  productVariants: [
    {
      detail: undefined,
    },
  ],
  productTastes: [],
  productPurposes: [],
  productMaterial: [],
}
