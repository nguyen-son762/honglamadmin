import { PaginationResponseDef } from '@/types/app.type'
import qs from 'qs'
import api from '@/api/api'
import { LocaleDef } from '../../../types/app.type'
import {
  CreateProductReq,
  GetProductParams,
  ProductDef,
  ProductVariantDef,
  ProductVariantUpdateFormData,
} from '../types/product.type'

export const getProductApi = (
  params: GetProductParams
): Promise<PaginationResponseDef<ProductDef>> => {
  const queryParams: any = {
    sort: {
      createdAt: 'desc',
    },
    populate: '*',
    pagination: {
      page: params.page,
      pageSize: params.pageSize,
    },
    filters: {
      ...(params.category && {
        category: {
          documentId: {
            $eq: params.category,
          },
        },
      }),
      ...(params.search && {
        $or: [
          {
            name: {
              $containsi: params.search,
            },
          },
        ],
      }),
    },
  }

  // Thêm filter theo category và search nếu có
  // const filters: any = {}

  // if (params.category) {
  //   filters.category = {
  //     documentId: {
  //       $eq: params.category,
  //     },
  //   }
  // }

  // if (params.search) {
  //   filters.$or = [
  //     {
  //       name: {
  //         $containsi: params.search,
  //       },
  //     },
  //     {
  //       description: {
  //         $containsi: params.search,
  //       },
  //     },
  //     {
  //       sku: {
  //         $containsi: params.search,
  //       },
  //     },
  //   ]
  // }

  // if (Object.keys(filters).length > 0) {
  //   queryParams.filters = filters
  // }

  const query = qs.stringify(queryParams, { encodeValuesOnly: true })

  return api.get(`/products?${query}`)
}

export const getProductDetailApi = async (
  documentId: string,
  locale: LocaleDef
): Promise<ProductDef> => {
  const query = qs.stringify(
    {
      populate: {
        category: {
          populate: '*',
        },
        productMaterial: {
          populate: '*',
        },
        product_tastes: {
          populate: '*',
        },
        product_purposes: {
          populate: '*',
        },
        productVariants: {
          populate: '*',
        },
        thumbnail: {
          populate: '*',
        },
        seo: {
          populate: '*',
        },
        groups: {
          populate: '*',
        },
        localizations: {
          populate: '*',
        },
      },
      pagination: {
        page: 1,
        pageSize: 1, // only fetch the first one
      },
      locale,
    },
    { encodeValuesOnly: true }
  )

  const res = await api.get(`/products/${documentId}?${query}`)
  return res?.data
}

export const createProductApi = (data: CreateProductReq) => {
  return api.post('/products', {
    data,
  })
}

export const updateProductApi = (id: string, data: CreateProductReq) => {
  return api.put(`/products/${id}`, {
    data,
  })
}

export const createEnProductApi = (id: string, data: CreateProductReq) => {
  return api.put(`/products/${id}?locale=en`, {
    data,
  })
}

export const removeProductApi = ({
  documentId,
  locale,
}: {
  documentId: string
  locale?: LocaleDef
}) => {
  return api.delete(
    `/products/${documentId}${locale ? `?locale=${locale}` : ''}`
  )
}

export const getProductVariantSKUApi = (params: {
  page: number
  pageSize: number
  locale: LocaleDef
}): Promise<
  PaginationResponseDef<{
    id: number
    documentId: string
    sku: string
    sku_name: string
  }>
> => {
  const query = qs.stringify({
    sort: {
      createdAt: 'desc',
    },
    populate: '*',
    pagination: {
      page: params.page,
      pageSize: params.pageSize,
    },
  })

  return api.get(`/thong-tin-san-phams?${query}`)
}

export const getProductVariantsApi = (params: {
  locale: string
  page: number
  pageSize: number
  name?: string
  productId?: number
  isGetAll?: boolean
}): Promise<PaginationResponseDef<ProductVariantDef>> => {
  const filters: Record<string, any> = {}
  if (params.isGetAll === undefined) {
    params.isGetAll = false
  }
  // 🔹 Nếu có productId → tìm product.id = id hoặc product = null
  if (params.productId) {
    filters.$or = [
      { product: { id: { $eq: params.productId } } },
      { product: { $null: true } },
    ]
  } else {
    if (!params.isGetAll) {
      filters.product = { $null: true }
    }
    // 🔹 Nếu không truyền productId → chỉ lấy product = null
  }

  // 🔹 Nếu có name → thêm điều kiện tìm theo tên
  if (params.name) {
    filters.name = { $containsi: params.name }
  }

  const query = qs.stringify(
    {
      populate: '*',
      locale: params.locale,
      filters,
      pagination: {
        page: params.page,
        pageSize: params.pageSize,
      },
    },
    { encodeValuesOnly: true }
  )

  return api.get(`/product-variants?${query}`)
}

export const updateProductVariantApi = (
  id: string,
  data: ProductVariantUpdateFormData
) => {
  return api.put(`/product-variants/${id}`, {
    data,
  })
}
