const getProducts = async () => {
    const response = await fetch("/products.json")
    if (!response.ok) {
        throw new Error("No products found")
    }
    const data = await response.json();
    return data;
}

export default getProducts;