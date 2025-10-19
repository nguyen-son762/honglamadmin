import { PaginationResponseDef } from '@/types/app.type'
import qs from 'qs'
import api from '@/api/api'
import {
  CreatePostReq,
  GetPostParams,
  PostDef,
} from '@/features/post/types/post.type'
import { LocaleDef } from './../../../types/app.type'

export const getPostApi = (
  params: GetPostParams
): Promise<PaginationResponseDef<PostDef>> => {
  const query = qs.stringify(
    {
      sort: {
        createdAt: 'desc',
      },
      populate: '*',
      pagination: {
        page: params.page,
        pageSize: params.pageSize,
      },
    },
    { encodeValuesOnly: true }
  )

  return api.get(`/posts?${query}`)
}

export const getPostDetailApi = async (
  documentId: string,
  locale: LocaleDef
): Promise<PostDef> => {
  const query = qs.stringify(
    {
      populate: {
        categories: {
          populate: '*',
        },
        localizations: {
          populate: '*',
        },
        seo: {
          populate: '*',
        },
        thumbnail: {
          populate: '*',
        },
        groups: {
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

  const res = await api.get(`/posts/${documentId}?${query}`)
  return res?.data
}

export const createPostApi = (data: CreatePostReq) => {
  return api.post('/posts', {
    data,
  })
}

export const updatePostApi = (id: string, data: CreatePostReq) => {
  return api.put(`/posts/${id}`, {
    data,
  })
}

export const createEnPostApi = (id: string, data: CreatePostReq) => {
  return api.put(`/posts/${id}?locale=en`, {
    data,
  })
}

export const removePostApi = ({
  documentId,
  locale,
}: {
  documentId: string
  locale?: LocaleDef
}) => {
  return api.delete(`/posts/${documentId}${locale ? `?locale=${locale}` : ''}`)
}
