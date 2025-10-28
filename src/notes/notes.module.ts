import { Module } from "@nestjs/common";
import { NotesController } from "./notes.controller";
import { SequelizeModule } from "@nestjs/sequelize";
import { NotesService } from "./notes.service";
import { Note } from "./note.model";
import { Note_relationship } from "src/notes_relationship/note_relationship.model";
import { User } from "../users/user.model";

@Module({
  providers: [NotesService],
  controllers: [NotesController],
  imports: [SequelizeModule.forFeature([Note, Note_relationship, User])],
})
export class NotesModule {}
