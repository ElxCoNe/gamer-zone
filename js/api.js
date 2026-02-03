const urlProduct = 'http://localhost:3000/product'

export async function getProducts() {
    try {
        const response = await fetch(urlProduct);
        // devuelve todo false
        if (response.ok) {
            throw new Error('HTTP request error ' + response.status);
        }


        return await response.json();
    } catch (error) {
        if (error instanceof TypeError) {
            console.log('Error the red');
        } else {
            console.log('Error al optener los datos de las imagenes');
        }
        throw error;
    }
}

export async function deleteProducts(params) {
    try {
        const response = await fetch(urlProduct);

        if (response.ok) {
            throw new Error('HTTP request error' + response.status)
        }
    } catch (error) {
        if (error instanceof TypeError) {
            console.log('Error the red');
        } else {
            console.log('Error al optener los datos de las imagenes');
        }
        throw error;
    }
}
export async function putProduct(params) {
    
}

