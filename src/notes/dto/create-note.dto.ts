import { Json } from "sequelize/lib/utils";

export class CreateNoteDto {
  readonly name: string;
  readonly content: string;
  readonly links: Json;
}
