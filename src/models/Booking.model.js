import { DataTypes } from 'sequelize';
import sequelize from '../config/database.js';

const Booking = sequelize.define('Booking', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true,
  },
  bookingNumber: {
    type: DataTypes.STRING,
    unique: true,
    allowNull: false,
  },
  userId: {
    type: DataTypes.UUID,
    allowNull: false,
  },
  productId: {
    type: DataTypes.UUID,
    allowNull: false,
  },
  orderId: {
    type: DataTypes.UUID,
  },
  bookingDate: {
    type: DataTypes.DATEONLY,
    allowNull: false,
  },
  bookingTime: {
    type: DataTypes.TIME,
  },
  bookingSlot: {
    type: DataTypes.STRING,
  },
  duration: {
    type: DataTypes.INTEGER, // in minutes or hours
  },
  quantity: {
    type: DataTypes.INTEGER,
    defaultValue: 1,
  },
  basePrice: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: false,
  },
  additionalCharges: {
    type: DataTypes.DECIMAL(10, 2),
    defaultValue: 0,
  },
  discount: {
    type: DataTypes.DECIMAL(10, 2),
    defaultValue: 0,
  },
  tax: {
    type: DataTypes.DECIMAL(10, 2),
    defaultValue: 0,
  },
  totalPrice: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: false,
  },
  currency: {
    type: DataTypes.STRING,
    defaultValue: 'INR',
  },
  status: {
    type: DataTypes.ENUM(
      'pending',
      'confirmed',
      'in_progress',
      'completed',
      'cancelled',
      'no_show'
    ),
    defaultValue: 'pending',
  },
  customerName: {
    type: DataTypes.STRING,
  },
  customerEmail: {
    type: DataTypes.STRING,
  },
  customerPhone: {
    type: DataTypes.STRING,
  },
  notes: {
    type: DataTypes.TEXT,
  },
  internalNotes: {
    type: DataTypes.TEXT,
  },
  bookingDetails: {
    type: DataTypes.JSONB,
  },
  reminderSent: {
    type: DataTypes.BOOLEAN,
    defaultValue: false,
  },
  reminderSentAt: {
    type: DataTypes.DATE,
  },
  confirmedAt: {
    type: DataTypes.DATE,
  },
  completedAt: {
    type: DataTypes.DATE,
  },
  cancelledAt: {
    type: DataTypes.DATE,
  },
  cancellationReason: {
    type: DataTypes.TEXT,
  },
}, {
  tableName: 'bookings',
  timestamps: true,
  indexes: [
    { fields: ['bookingNumber'] },
    { fields: ['userId'] },
    { fields: ['productId'] },
    { fields: ['bookingDate'] },
    { fields: ['status'] },
  ],
});

export default Booking;
