import { Injectable } from "@nestjs/common";
import { InjectModel } from "@nestjs/sequelize";
import { Note } from "./note.model";
import { CreateNoteDto } from "./dto/create-note.dto";

@Injectable()
export class NotesService {
  constructor(@InjectModel(Note) private NoteRepository: typeof Note) {}

  async createNote(dto: CreateNoteDto) {
    const note = await this.NoteRepository.create(dto);
    return note;
  }

  async getAllNotes() {
    const notes = await this.NoteRepository.findAll();
    return notes;
  }

  async getNoteById(id: string) {
    const note = await this.NoteRepository.findOne({ where: { id } });
    return note;
  }
}
