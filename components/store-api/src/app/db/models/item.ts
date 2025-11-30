import { DataTypes, Model, Optional } from 'sequelize';
import { sequelize } from '../index';

interface ItemAttributes {
  id: number;
  name: string;
  price: number;
  description?: string;
  labels?: string[];
  createdAt?: Date;
  updatedAt?: Date;
}

interface ItemCreationAttributes extends Optional<ItemAttributes, 'id' | 'createdAt' | 'updatedAt'> {}

export class Item extends Model<ItemAttributes, ItemCreationAttributes> implements ItemAttributes {
  declare id: number;
  declare name: string;
  declare price: number;
  declare description?: string;
  declare labels?: string[];
  declare readonly createdAt: Date;
  declare readonly updatedAt: Date;
}

Item.init(
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    name: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    price: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false,
    },
    description: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    labels: {
      type: DataTypes.ARRAY(DataTypes.STRING),
      allowNull: true,
      defaultValue: [],
    },
  },
  {
    sequelize,
    tableName: 'items',
    timestamps: true,
  }
);
