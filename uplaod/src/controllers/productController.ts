import { Request, Response } from 'express';
import productService from '../services/productService';

const productController = {
  async createProduct(req: Request, res: Response) {
    try {
      const { name, price, description } = req.body;
      const image = req.file ? req.file.filename : undefined;
      await productService.createProduct({ name, price, description, image });
      res.redirect('/products');
    } catch (err) {
      res.status(500).json({ error: 'Failed to create product' });
    }
  },

  async getProducts(req: Request, res: Response) {
    try {
      const products = await productService.getProducts();
      res.render('index', { products });
    } catch (err) {
      res.status(500).json({ error: 'Failed to fetch products' });
    }
  },

  async getProductById(req: Request, res: Response) {
    try {
      const product = await productService.getProductById(Number(req.params.id));
      if (!product) return res.status(404).json({ error: 'Product not found' });
      res.json(product);
    } catch (err) {
      res.status(500).json({ error: 'Failed to fetch product' });
    }
  },

  async updateProduct(req: Request, res: Response) {
    try {
      const { name, price, description } = req.body;
      const image = req.file ? req.file.filename : undefined;
      const product = await productService.updateProduct(Number(req.params.id), { name, price, description, image });
      if (!product) return res.status(404).json({ error: 'Product not found' });
      res.json(product);
    } catch (err) {
      res.status(500).json({ error: 'Failed to update product' });
    }
  },

  async deleteProduct(req: Request, res: Response) {
    try {
      const deleted = await productService.deleteProduct(Number(req.params.id));
      if (!deleted) return res.status(404).json({ error: 'Product not found' });
      res.json({ message: 'Product deleted' });
    } catch (err) {
      res.status(500).json({ error: 'Failed to delete product' });
    }
  }
};

export default productController;
