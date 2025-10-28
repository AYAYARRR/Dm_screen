import { ApiProperty } from "@nestjs/swagger";
import {
  BelongsTo,
  BelongsToMany,
  Column,
  DataType,
  ForeignKey,
  Model,
  Table,
} from "sequelize-typescript";
import { Json } from "sequelize/lib/utils";
import { Note_relationship } from "src/notes_relationship/note_relationship.model";
import { User } from "src/users/user.model";

interface NoteCreationAttrs {
  name: string;
  content: string;
  links: Json;
}

@Table({ tableName: "notes" })
export class Note extends Model<Note, NoteCreationAttrs> {
  @ApiProperty({ example: "1", description: "Уникальный идентификатор" })
  @Column({
    type: DataType.INTEGER,
    unique: true,
    autoIncrement: true,
    primaryKey: true,
  })
  id: number;

  @ApiProperty({ example: "Оргриммар", description: "Название записи" })
  @Column({ type: DataType.STRING })
  name: string;

  @ApiProperty({
    example: "Город в расселине, столица орды...",
    description: "Запись",
  })
  @Column({ type: DataType.STRING, allowNull: false })
  content: string;

  @ApiProperty({
    example: "{'links':[{'word': 'Оргриммар'}, 'id': 1]}",
    description: "JSON с словами и id другой записи",
  })
  @Column({ type: DataType.JSON })
  links: Json;

  @BelongsToMany(() => Note, () => Note_relationship)
  notes: Note[];

  @ForeignKey(() => User)
  @Column({ type: DataType.INTEGER })
  user_id: number;

  @BelongsTo(() => User)
  author: User;
}
