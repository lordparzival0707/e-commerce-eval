import apiClient from './client';

export const getCategories = async () => {
  const response = await apiClient.get('/v1/categories?pagination=0');
  return response.data;
};

export const saveCategory = async (categoryData) => {
  const response = await apiClient.post('/v1/admin/catalog/categories', {
    locale: "all",
    name: categoryData.name,
    status: 1,
    position: 1,
    display_mode: "products_and_description",
    description: "blabla",
    attributes: ["1"],
    slug: categoryData.name.toLowerCase().replace(/[^a-z0-9]+/g, '-')
  });
  return response.data;
}

export const getAdminCategories = async () => {
  const response = await apiClient.get('/v1/admin/catalog/categories?pagination=0');
  console.log(response.data);
  return response.data;
};

export const getOrCreateCategory = async (categoryName) => {


  const categoriesResponse = await getAdminCategories();
  const categories = categoriesResponse.data;

  console.log(categories.length);

  const existingCategory = categories.find(category => {
    console.log(`L id est ${category.id}`)
    console.log(`${category.name} avec ${categoryName}`);
    return category.name.toLowerCase() === categoryName.toLowerCase();
  });

  if (existingCategory) {
    console.log("c' est ok")
    return existingCategory;
  }


  const categorySaved = await saveCategory({
    name: categoryName
  })

  console.log("categorie saved: " + categorySaved.data.id);

  return categorySaved.data;
}
