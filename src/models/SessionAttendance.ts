import { DataTypes, Model, Optional } from 'sequelize';
import { sequelize } from '../config/database';

interface SessionAttendanceAttributes {
  id: number;
  session_id: number;
  student_id: number;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface SessionAttendanceCreationAttributes extends Optional<SessionAttendanceAttributes, 'id'> {}

export class SessionAttendance extends Model<SessionAttendanceAttributes, SessionAttendanceCreationAttributes> implements SessionAttendanceAttributes {
  public id!: number;
  public session_id!: number;
  public student_id!: number;

  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;
}

SessionAttendance.init(
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    session_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    student_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
  },
  {
    sequelize,
    tableName: 'session_attendances',
  }
);
