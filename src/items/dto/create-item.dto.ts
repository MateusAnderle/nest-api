export class CreateItemDto {
  readonly name: string;
  readonly description: string;
  readonly qty: number;
}

export class UpdateItemDto {
  readonly name: string;
  readonly description: string;
  readonly qty: number;
}
