import { ApiProperty } from "@nestjs/swagger";
import { Column, DataType, HasMany, Model, Table } from "sequelize-typescript";
import { Note } from "src/notes/note.model";

interface UserCreationAttrs {
  email: string;
  password: string;
  username: string;
}

@Table({ tableName: "users" })
export class User extends Model<User, UserCreationAttrs> {
  @ApiProperty({ example: "1", description: "Уникальный идентификатор" })
  @Column({
    type: DataType.INTEGER,
    unique: true,
    autoIncrement: true,
    primaryKey: true,
  })
  id: number;

  @ApiProperty({ example: "email@google.com", description: "Почта" })
  @Column({ type: DataType.STRING, unique: true, allowNull: false })
  email: string;

  @ApiProperty({ example: "Yarkaila", description: "Имя пользователя" })
  @Column({ type: DataType.STRING, unique: true, allowNull: false })
  username: string;

  @ApiProperty({ example: "GD6gd52dasl6", description: "Пароль" })
  @Column({ type: DataType.STRING, allowNull: false })
  password: string;

  @HasMany(() => Note)
  notes: Note[];
}
