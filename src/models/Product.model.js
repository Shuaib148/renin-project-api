import { DataTypes } from 'sequelize';
import sequelize from '../config/database.js';

const Product = sequelize.define('Product', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true,
  },
  name: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  slug: {
    type: DataTypes.STRING,
    unique: true,
    allowNull: false,
  },
  description: {
    type: DataTypes.TEXT,
  },
  shortDescription: {
    type: DataTypes.STRING(500),
  },
  sku: {
    type: DataTypes.STRING,
    unique: true,
  },
  price: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: false,
    defaultValue: 0,
  },
  discountPrice: {
    type: DataTypes.DECIMAL(10, 2),
  },
  discountPercentage: {
    type: DataTypes.DECIMAL(5, 2),
  },
  cost: {
    type: DataTypes.DECIMAL(10, 2),
  },
  stock: {
    type: DataTypes.INTEGER,
    defaultValue: 0,
  },
  lowStockThreshold: {
    type: DataTypes.INTEGER,
    defaultValue: 10,
  },
  weight: {
    type: DataTypes.DECIMAL(10, 2),
  },
  weightUnit: {
    type: DataTypes.ENUM('kg', 'g', 'lb'),
    defaultValue: 'kg',
  },
  dimensions: {
    type: DataTypes.JSONB,
    // { length: 100, width: 80, height: 10, unit: 'cm' }
  },
  material: {
    type: DataTypes.STRING,
  },
  threadCount: {
    type: DataTypes.STRING,
  },
  gsm: {
    type: DataTypes.STRING,
  },
  fabricType: {
    type: DataTypes.STRING,
  },
  collection: {
    type: DataTypes.STRING,
  },
  features: {
    type: DataTypes.ARRAY(DataTypes.STRING),
    defaultValue: [],
  },
  specifications: {
    type: DataTypes.JSONB,
    // { key: 'value' }
  },
  images: {
    type: DataTypes.ARRAY(DataTypes.STRING),
    defaultValue: [],
  },
  primaryImage: {
    type: DataTypes.STRING,
  },
  isFeatured: {
    type: DataTypes.BOOLEAN,
    defaultValue: false,
  },
  isNewArrival: {
    type: DataTypes.BOOLEAN,
    defaultValue: false,
  },
  isBestSeller: {
    type: DataTypes.BOOLEAN,
    defaultValue: false,
  },
  isBookable: {
    type: DataTypes.BOOLEAN,
    defaultValue: false,
  },
  bookingConfiguration: {
    type: DataTypes.JSONB,
    // Configuration for booking-specific pricing and rules
  },
  status: {
    type: DataTypes.ENUM('active', 'inactive', 'out_of_stock', 'discontinued'),
    defaultValue: 'active',
  },
  availableFrom: {
    type: DataTypes.DATE,
  },
  availableUntil: {
    type: DataTypes.DATE,
  },
  metaTitle: {
    type: DataTypes.STRING,
  },
  metaDescription: {
    type: DataTypes.TEXT,
  },
  metaKeywords: {
    type: DataTypes.ARRAY(DataTypes.STRING),
  },
  rating: {
    type: DataTypes.DECIMAL(3, 2),
    defaultValue: 0,
  },
  reviewCount: {
    type: DataTypes.INTEGER,
    defaultValue: 0,
  },
  viewCount: {
    type: DataTypes.INTEGER,
    defaultValue: 0,
  },
  orderCount: {
    type: DataTypes.INTEGER,
    defaultValue: 0,
  },
  tags: {
    type: DataTypes.ARRAY(DataTypes.STRING),
    defaultValue: [],
  },
  relatedProducts: {
    type: DataTypes.ARRAY(DataTypes.UUID),
    defaultValue: [],
  },
}, {
  tableName: 'products',
  timestamps: true,
  indexes: [
    { fields: ['slug'] },
    { fields: ['sku'] },
    { fields: ['status'] },
    { fields: ['isFeatured'] },
    { fields: ['rating'] },
    { fields: ['price'] },
  ],
});

export default Product;
