import { SlugDef } from '@/types/app.type'
import api from '@/api/api'

export const checkSlugApi = async (slug: string): Promise<SlugDef> => {
  const res = await api.get(`/slug-collections?filters[slug][$eq]=${slug}`)
  return res?.data?.[0]
}
