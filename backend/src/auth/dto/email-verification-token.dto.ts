import { IsString, Matches } from 'class-validator';

export class EmailVerificationTokenDto {
  @IsString()
  @Matches(/^[A-Za-z0-9_-]{43}$/, { message: 'Invalid verification link.' })
  token: string;
}
