
import { AppDataSource } from '../typeorm/data-source';
import { Product } from '../model/Product';


const productService = {
  async createProduct(data: Partial<Product>) {
    const repo = AppDataSource.getRepository(Product);
    const product = repo.create(data);
    return await repo.save(product);
  },

  async getProducts() {
    const repo = AppDataSource.getRepository(Product);
    return await repo.find();
  },

  async getProductById(id: number) {
    const repo = AppDataSource.getRepository(Product);
    return await repo.findOneBy({ id });
  },

  async updateProduct(id: number, data: Partial<Product>) {
    const repo = AppDataSource.getRepository(Product);
    let product = await repo.findOneBy({ id });
    if (!product) return null;
    repo.merge(product, data);
    return await repo.save(product);
  },

  async deleteProduct(id: number) {
    const repo = AppDataSource.getRepository(Product);
    const result = await repo.delete(id);
    return result.affected && result.affected > 0;
  }
};

export default productService;
