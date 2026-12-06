import { Transform } from 'class-transformer';
import { IsString, Length, Matches } from 'class-validator';

export class PasswordResetTokenDto {
  @IsString()
  @Matches(/^[A-Za-z0-9_-]{43}$/, { message: 'Invalid password reset link.' })
  token: string;
}

export class ResetPasswordDto extends PasswordResetTokenDto {
  @Transform(({ value }: { value: unknown }) =>
    typeof value === 'string' ? value.trim() : value,
  )
  @IsString()
  @Length(8, 128)
  password: string;
}
