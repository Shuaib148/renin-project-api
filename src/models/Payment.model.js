import { DataTypes } from 'sequelize';
import sequelize from '../config/database.js';

const Payment = sequelize.define('Payment', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true,
  },
  orderId: {
    type: DataTypes.UUID,
    allowNull: false,
  },
  transactionId: {
    type: DataTypes.STRING,
    unique: true,
  },
  gatewayTransactionId: {
    type: DataTypes.STRING,
  },
  method: {
    type: DataTypes.ENUM(
      'credit_card',
      'debit_card',
      'net_banking',
      'upi',
      'wallet',
      'cod',
      'bank_transfer',
      'cheque'
    ),
    allowNull: false,
  },
  gateway: {
    type: DataTypes.STRING,
  },
  amount: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: false,
  },
  currency: {
    type: DataTypes.STRING,
    defaultValue: 'INR',
  },
  status: {
    type: DataTypes.ENUM('pending', 'processing', 'completed', 'failed', 'refunded'),
    defaultValue: 'pending',
  },
  response: {
    type: DataTypes.JSONB,
  },
  paidAt: {
    type: DataTypes.DATE,
  },
  refundedAt: {
    type: DataTypes.DATE,
  },
  refundAmount: {
    type: DataTypes.DECIMAL(10, 2),
  },
}, {
  tableName: 'payments',
  timestamps: true,
});

export default Payment;
