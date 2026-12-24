import { Transform } from 'class-transformer';
import { IsOptional, IsString } from 'class-validator';

const normalizeQueryId = ({
  value,
}: {
  value: unknown;
}): string | undefined => {
  if (typeof value !== 'string') return undefined;
  const trimmed = value.trim();
  if (
    !trimmed ||
    trimmed.toLowerCase() === 'null' ||
    trimmed.toLowerCase() === 'undefined'
  ) {
    return undefined;
  }
  return trimmed;
};

export class GetProductsQueryDto {
  @IsOptional()
  @Transform(normalizeQueryId)
  @IsString()
  category?: string;

  @IsOptional()
  @Transform(normalizeQueryId)
  @IsString()
  brand?: string;
}
