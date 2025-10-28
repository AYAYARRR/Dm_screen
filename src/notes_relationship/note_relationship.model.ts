import {
  Column,
  DataType,
  ForeignKey,
  Model,
  Table,
} from "sequelize-typescript";
import { Note } from "src/notes/note.model";

interface Note_relationshipCreationAttrs {
  email: string;
  password: string;
  username: string;
}

@Table({ tableName: "Note_relationship", createdAt: false, updatedAt: false })
export class Note_relationship extends Model<
  Note_relationship,
  Note_relationshipCreationAttrs
> {
  @Column({
    type: DataType.INTEGER,
    unique: true,
    autoIncrement: true,
    primaryKey: true,
  })
  id: number;
  @ForeignKey(() => Note)
  @Column({ type: DataType.INTEGER, allowNull: false })
  parentId: string;

  @ForeignKey(() => Note)
  @Column({ type: DataType.INTEGER, allowNull: false })
  childId: string;
}
