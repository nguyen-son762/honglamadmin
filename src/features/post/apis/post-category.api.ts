import { LocaleDef, PaginationResponseDef } from '@/types/app.type'
import qs from 'qs'
import api from '@/api/api'
import {
  CreatePostCategoryReq,
  GetPostCategoryParams,
  PostCategoryDef,
} from '@/features/post/types/post-category.type'

export const getPostCategoryApi = (
  params: GetPostCategoryParams
): Promise<PaginationResponseDef<PostCategoryDef>> => {
  const query = qs.stringify(
    {
      sort: {
        createdAt: 'desc',
      },
      populate: {
        localizations: {
          populate: '*',
        },
        seo: {
          populate: '*',
        },
        thumbnail: {
          populate: '*',
        },
        parent: {
          populate: '*',
        },
      },
      filters: params.isGetAll
        ? undefined
        : !params.parent
          ? {
              parent: {
                id: {
                  $null: true,
                },
              },
            }
          : {
              parent: {
                documentId: {
                  ['$eq']: params.parent,
                },
              },
            },
      pagination: {
        page: params.page,
        pageSize: params.pageSize,
      },
    },
    { encodeValuesOnly: true }
  )

  return api.get(`/post-categories?${query}`)
}

export const getPostCategoryByTreeApi = (
  params: GetPostCategoryParams
): Promise<PaginationResponseDef<PostCategoryDef>> => {
  const query = qs.stringify(
    {
      sort: {
        createdAt: 'desc',
      },
      populate: {
        localizations: {
          populate: '*',
        },
        seo: {
          populate: '*',
        },
        thumbnail: {
          populate: '*',
        },
        parent: {
          populate: '*',
        },
      },
      pagination: {
        page: params.page,
        pageSize: params.pageSize,
      },
    },
    { encodeValuesOnly: true }
  )

  return api.get(`/post-categories?${query}`)
}

export const getPostCategoryDetailApi = async (
  id: string,
  locale: LocaleDef
): Promise<PostCategoryDef> => {
  const query = qs.stringify(
    {
      populate: {
        localizations: {
          populate: '*',
        },
        seo: {
          populate: '*',
        },
        thumbnail: {
          populate: '*',
        },
        parent: {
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
  const res = await api.get(`/post-categories/${id}?${query}`)
  return res.data ?? null
}

export const createPostCategoryApi = (data: CreatePostCategoryReq) => {
  return api.post('/post-categories', {
    data,
  })
}

export const createPostCategoryEnApi = (
  id: string,
  data: CreatePostCategoryReq
) => {
  return api.put(`/post-categories/${id}?locale=en`, {
    data,
  })
}

export const updatePostCategoryApi = (
  id: string,
  data: CreatePostCategoryReq
) => {
  return api.put(`/post-categories/${id}`, {
    data,
  })
}

export const removePostCategoryApi = ({
  documentId,
  locale,
}: {
  documentId: string
  locale?: LocaleDef
}) => {
  return api.delete(
    `/post-categories/${documentId}${locale ? `?locale=${locale}` : ''}`
  )
}
