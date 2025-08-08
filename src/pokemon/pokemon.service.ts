import { Injectable, NotFoundException } from '@nestjs/common';
import { CreatePokemonDto } from './dto/create-pokemon.dto';
import { UpdatePokemonDto } from './dto/update-pokemon.dto';
import { Model } from 'mongoose';
import { Pokemon } from './entities/pokemon.entity';
import { InjectModel } from '@nestjs/mongoose';

@Injectable()
export class PokemonService {
  constructor(
    @InjectModel(Pokemon.name)
    private readonly pokemonModel: Model<Pokemon>
  ) {}

  // Crear Pokémon
  async create(createPokemonDto: CreatePokemonDto) {
  const { nivel, nombre, tipo } = createPokemonDto;

  const pokemon = new this.pokemonModel({ nivel, nombre, tipo });
  return await pokemon.save();
}


}