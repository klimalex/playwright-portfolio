import { test, expect } from '../../fixtures/test';
import type { Product, ProductList } from '../../api/ProductsClient';

test.describe('Products API', { tag: '@api' }, () => {
  test('GET /products returns a paginated list', { tag: '@smoke' }, async ({ products }) => {
    const res = await products.list({ limit: 10, skip: 20 });
    expect(res.status()).toBe(200);

    const body: ProductList = await res.json();
    expect(body.limit).toBe(10);
    expect(body.skip).toBe(20);
    expect(body.products).toHaveLength(10);
    expect(body.products[0].id).toBe(21);
    expect(body.total).toBeGreaterThan(body.products.length);
  });

  test('GET /products?select returns only the requested fields', async ({ products }) => {
    const res = await products.list({ limit: 3, select: 'title,price' });
    const body: ProductList = await res.json();

    for (const p of body.products) {
      expect(Object.keys(p).sort()).toEqual(['id', 'price', 'title']);
    }
  });

  test('GET /products/{id} returns the product contract', async ({ products }) => {
    const res = await products.get(1);
    expect(res.status()).toBe(200);

    const product: Product = await res.json();
    expect(product).toMatchObject({
      id: 1,
      title: expect.any(String),
      price: expect.any(Number),
      category: expect.any(String),
      stock: expect.any(Number),
    });
    expect(product.price).toBeGreaterThan(0);
  });

  test('GET /products/{id} for an unknown id returns 404 with a message', async ({ products }) => {
    const res = await products.get(999999);
    expect(res.status()).toBe(404);
    expect(await res.json()).toEqual({ message: "Product with id '999999' not found" });
  });

  test('search returns only matching products', async ({ products }) => {
    const res = await products.search('phone');
    const body: ProductList = await res.json();

    expect(body.products.length).toBeGreaterThan(0);
    for (const p of body.products) {
      const text = JSON.stringify(p).toLowerCase();
      expect(text).toContain('phone');
    }
  });

  test('category filter returns products of that category only', async ({ products }) => {
    const res = await products.byCategory('smartphones');
    const body: ProductList = await res.json();

    expect(body.products.length).toBeGreaterThan(0);
    expect(new Set(body.products.map((p) => p.category))).toEqual(new Set(['smartphones']));
  });

  test('POST /products/add echoes the new product with an id', async ({ products }) => {
    const draft = { title: `QA portfolio product ${Date.now()}`, price: 19.99, category: 'groceries' };
    const res = await products.add(draft);

    expect(res.status()).toBe(201);
    const created: Product = await res.json();
    expect(created).toMatchObject(draft);
    expect(created.id).toEqual(expect.any(Number));
  });

  test('PATCH /products/{id} updates only the sent field', async ({ products }) => {
    const before: Product = await (await products.get(2)).json();
    const res = await products.update(2, { price: 1.5 });

    expect(res.status()).toBe(200);
    const after: Product = await res.json();
    expect(after.price).toBe(1.5);
    expect(after.title).toBe(before.title);
  });

  test('DELETE /products/{id} marks the product as deleted', async ({ products }) => {
    const res = await products.remove(3);

    expect(res.status()).toBe(200);
    expect(await res.json()).toMatchObject({ id: 3, isDeleted: true, deletedOn: expect.any(String) });
  });
});
