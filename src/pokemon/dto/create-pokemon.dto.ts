import { IsInt, IsPositive, IsString, Min, MinLength } from "class-validator";

export class CreatePokemonDto {

  // Nivel: entero, positivo, mínimo 1
  @IsInt()
  @IsPositive()
  @Min(1)
  nivel: number;

  // Nombre: string, mínimo 2 caracteres
  @IsString({ message: "El campo nombre debe ser un string" })
  @MinLength(2, { message: "El nombre debe tener al menos 2 caracteres" })
  nombre: string;

  // Tipo: string, mínimo 2 caracteres
  @IsString({ message: "El campo tipo debe ser un string" })
  @MinLength(2, { message: "El tipo debe tener al menos 2 caracteres" })
  tipo: string;
}
