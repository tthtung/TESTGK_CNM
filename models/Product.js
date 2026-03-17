const { ScanCommand, GetCommand, PutCommand, UpdateCommand, DeleteCommand } = require('@aws-sdk/lib-dynamodb');
const dynamoDb = require('../config/db');
const { v4: uuidv4 } = require('uuid');

class Product {
  static normalizeItem(item) {
    if (!item) {
      return null;
    }

    return {
      ...item,
      price: Number(item.price || 0),
      unit_in_stock: Number(item.unit_in_stock || 0)
    };
  }

  static async findAll() {
    const params = {
      TableName: 'Products'
    };

    try {
      const result = await dynamoDb.send(new ScanCommand(params));
      return (result.Items || []).map((item) => this.normalizeItem(item));
    } catch (error) {
      console.error('Error fetching products:', error);
      throw error;
    }
  }

  static async findById(id) {
    const params = {
      TableName: 'Products',
      Key: { id }
    };

    try {
      const result = await dynamoDb.send(new GetCommand(params));
      return this.normalizeItem(result.Item || null);
    } catch (error) {
      console.error('Error fetching product:', error);
      throw error;
    }
  }

  static async create(data) {
    const id = uuidv4();
    const params = {
      TableName: 'Products',
      Item: {
        id,
        name: data.name,
        price: parseFloat(data.price),
        unit_in_stock: parseInt(data.unit_in_stock, 10),
        url_image: data.url_image || '',
        createdAt: new Date().toISOString()
      }
    };

    try {
      await dynamoDb.send(new PutCommand(params));
      return this.normalizeItem(params.Item);
    } catch (error) {
      console.error('Error creating product:', error);
      throw error;
    }
  }

  static async update(id, data) {
    const updateParams = {
      TableName: 'Products',
      Key: { id },
      UpdateExpression: 'SET #name = :name, #price = :price, unit_in_stock = :unit_in_stock, updatedAt = :updatedAt',
      ExpressionAttributeNames: {
        '#name': 'name',
        '#price': 'price'
      },
      ExpressionAttributeValues: {
        ':name': data.name,
        ':price': parseFloat(data.price),
        ':unit_in_stock': parseInt(data.unit_in_stock, 10),
        ':updatedAt': new Date().toISOString()
      },
      ReturnValues: 'ALL_NEW'
    };

    // Add url_image to update if provided
    if (data.url_image) {
      updateParams.UpdateExpression += ', url_image = :url_image';
      updateParams.ExpressionAttributeValues[':url_image'] = data.url_image;
    }

    try {
      const result = await dynamoDb.send(new UpdateCommand(updateParams));
      return this.normalizeItem(result.Attributes);
    } catch (error) {
      console.error('Error updating product:', error);
      throw error;
    }
  }

  static async delete(id) {
    const params = {
      TableName: 'Products',
      Key: { id }
    };

    try {
      await dynamoDb.send(new DeleteCommand(params));
      return true;
    } catch (error) {
      console.error('Error deleting product:', error);
      throw error;
    }
  }

  static async search(searchTerm) {
    try {
      const allProducts = await this.findAll();
      return allProducts.filter(product =>
        product.name.toLowerCase().includes(searchTerm.toLowerCase())
      );
    } catch (error) {
      console.error('Error searching products:', error);
      throw error;
    }
  }
}

module.exports = Product;

