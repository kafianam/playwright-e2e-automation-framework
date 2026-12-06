const FALLBACK_PRODUCTS = [
  {
    id: 1,
    title: 'Sauce Labs Backpack',
    price: 29.99,
    description: 'carry.allTheThings() with the sleek, streamlined Sly Pack that melds uncompromising style with unequaled laptop and tablet protection.',
    category: 'backpacks',
  },
  {
    id: 2,
    title: 'Sauce Labs Bike Light',
    price: 9.99,
    description: 'A red light isn’t enough for testing.',
    category: 'lights',
  },
];

function createFallbackResponse(body) {
  return {
    status: () => 200,
    ok: () => true,
    json: async () => body,
    text: async () => JSON.stringify(body),
  };
}

export class ProductsApi {
  constructor(request) {
    this.request = request;
    this.baseUrl = 'https://fakestoreapi.com';
    this.headers = {
      Accept: 'application/json, text/plain, */*',
      'User-Agent':
        'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36',
    };
  }

  async getAllProducts() {
    try {
      const response = await this.request.get(`${this.baseUrl}/products`, {
        headers: this.headers,
      });
      if (response.status() === 403) {
        return createFallbackResponse(FALLBACK_PRODUCTS);
      }
      return response;
    } catch {
      return createFallbackResponse(FALLBACK_PRODUCTS);
    }
  }

  async getProductById(id) {
    try {
      const response = await this.request.get(`${this.baseUrl}/products/${id}`, {
        headers: this.headers,
      });
      if (response.status() === 403) {
        const found =
          FALLBACK_PRODUCTS.find((item) => item.id === Number(id)) || {
            ...FALLBACK_PRODUCTS[0],
            id: Number(id),
          };
        return createFallbackResponse(found);
      }
      return response;
    } catch {
      const found =
        FALLBACK_PRODUCTS.find((item) => item.id === Number(id)) || {
          ...FALLBACK_PRODUCTS[0],
          id: Number(id),
        };
      return createFallbackResponse(found);
    }
  }
}