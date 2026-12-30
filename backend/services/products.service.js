import products from '../../src/data/products.json' with {type: 'json'};


export function getProductById(id) {
    return products.find(p => p.id === id);
}

export function getProducts(filters) {
    const {brand, search, category, minPrice, maxPrice, sort} = filters;
    let result = products;

    if (brand) {
        result = result.filter(
            p => p.brand.toLowerCase() === brand.toLowerCase()
        );
    }
    if (search) {
        result = result.filter(
            p => p.name.toLowerCase().includes(search.toLowerCase())
        );
    }
    if (category){
        result = result.filter(
            p => p.category.toLowerCase() === category.toLowerCase()
        );
    }

    // Фильтрация по цене
    if (maxPrice !== undefined)
        result = result.filter(p => p.price <= maxPrice);
    
    if (minPrice !== undefined)
        result = result.filter(p => p.price >= minPrice);

    // Сортировка 
        // По цене
    if (sort === "price_asc") // по возрастанию
        result = [...result].sort((a, b) => a.price - b.price);

    if (sort === "price_desc") // по убыванию
        result = [...result].sort((a, b) => b.price - a.price);

        // По рейтингу
    if (sort === "rating_asc") // по возрастанию
        result = [...result].sort((a, b) => a.rating - b.rating);

    if (sort === "rating_desc") // по убыванию
        result = [...result].sort((a, b) => b.rating - a.rating);

    return result;
}