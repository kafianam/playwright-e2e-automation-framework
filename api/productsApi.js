export class ProductsApi {
  constructor(request) {
    this.request = request;
    this.baseUrl = 'https://fakestoreapi.com';
  }

  async getAllProducts() {
    const response = await this.request.get(`${this.baseUrl}/products`);
    return response;
  }

  async getProductById(id) {
    const response = await this.request.get(`${this.baseUrl}/products/${id}`);
    return response;
  }
}