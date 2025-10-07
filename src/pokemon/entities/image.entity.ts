import { Prisma } from '@prisma/client';

export class ImageEntity implements Prisma.ImageUncheckedUpdateInput {
  id?: number;
  pokemonId?: number;
  url: string;
}
