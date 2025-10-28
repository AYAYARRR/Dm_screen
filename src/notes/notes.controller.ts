import { Body, Controller, Get, Param, Post } from "@nestjs/common";
import { NotesService } from "./notes.service";
import { ApiOperation, ApiResponse, ApiTags } from "@nestjs/swagger";
import { Note } from "./note.model";
import { CreateNoteDto } from "./dto/create-note.dto";

@ApiTags("Записи")
@Controller("notes")
export class NotesController {
  constructor(private notesService: NotesService) {}

  @ApiOperation({ summary: "Создание записи" })
  @ApiResponse({ status: 200, type: Note })
  @Post()
  create(@Body() NoteDto: CreateNoteDto) {
    return this.notesService.createNote(NoteDto);
  }

  @ApiOperation({ summary: "Получение записей" })
  @ApiResponse({ status: 200, type: Note })
  @Get()
  getAll() {
    return this.notesService.getAllNotes();
  }

  @ApiOperation({ summary: "Получение записей" })
  @ApiResponse({ status: 200, type: Note })
  @Get("/:id")
  getByValue(@Param("id") id: string) {
    return this.notesService.getNoteById(id);
  }
}
