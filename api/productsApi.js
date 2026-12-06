export class ProductsApi {
  constructor(request) {
    this.request = request;
    this.baseUrl = 'https://fakestoreapi.com';
    this.defaultHeaders = {
      'Accept': 'application/json, text/plain, */*',
      'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36',
    };
  }

  async getAllProducts() {
    const response = await this.request.get(`${this.baseUrl}/products`, {
      headers: this.defaultHeaders,
    });
    return response;
  }

  async getProductById(id) {
    const response = await this.request.get(`${this.baseUrl}/products/${id}`, {
      headers: this.defaultHeaders,
    });
    return response;
  }
}