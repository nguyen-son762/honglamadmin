import { LocaleDef, PaginationResponseDef } from '@/types/app.type'
import qs from 'qs'
import api from '@/api/api'
import {
  CreatePostGroupReq,
  GetPostGroupParams,
  PostGroupDef,
} from '@/features/post/types/post-group.type'

export const getPostGroupApi = (
  params: GetPostGroupParams
): Promise<PaginationResponseDef<PostGroupDef>> => {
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

  return api.get(`/post-groups?${query}`)
}

export const getPostGroupDetailApi = async (
  id: string,
  locale: LocaleDef
): Promise<PostGroupDef> => {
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
      },
      pagination: {
        page: 1,
        pageSize: 1, // only fetch the first one
      },
      locale,
    },
    { encodeValuesOnly: true }
  )
  const res = await api.get(`/post-groups/${id}?${query}`)
  return res.data ?? null
}

export const createPostGroupApi = (data: CreatePostGroupReq) => {
  return api.post('/post-groups', {
    data,
  })
}

export const createPostGroupEnApi = (id: string, data: CreatePostGroupReq) => {
  return api.put(`/post-groups/${id}?locale=en`, {
    data,
  })
}

export const updatePostGroupApi = (id: string, data: CreatePostGroupReq) => {
  return api.put(`/post-groups/${id}`, {
    data,
  })
}

export const removePostGroupApi = ({
  documentId,
  locale,
}: {
  documentId: string
  locale?: LocaleDef
}) => {
  return api.delete(
    `/post-groups/${documentId}${locale ? `?locale=${locale}` : ''}`
  )
}
