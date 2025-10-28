import { Module } from "@nestjs/common";
import { SequelizeModule } from "@nestjs/sequelize";
import { Note_relationship } from "./note_relationship.model";
import { Note } from "src/notes/note.model";

@Module({
  imports: [SequelizeModule.forFeature([Note, Note_relationship])],
})
export class NoteRelationshipModule {}
