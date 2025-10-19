import { Main } from '@/components/layout/main'
import { CreateCategoryForm } from '@/features/category/components/create-category-form'

const CategoryScreen = () => {
  return (
    <Main>
      <div className='mb-2 flex items-center justify-between'>
        <h3>Danh mục</h3>
        <CreateCategoryForm />
      </div>
    </Main>
  )
}

export default CategoryScreen
