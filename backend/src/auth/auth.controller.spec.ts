import { Test, TestingModule } from '@nestjs/testing';
import { NotFoundException } from '@nestjs/common';
import { AuthController } from './auth.controller.js';
import { AuthService } from './auth.service.js';
import { SignInService } from '@nestjs/authentication';
import { EmailVerificationRequests } from './email-verification-requests.service.js';

describe('AuthController', () => {
  let controller: AuthController;
  const signIn = vi.fn();
  const send = vi.fn();
  const validateCredentials = vi.fn();
  const registration = {
    firstName: 'Jamie',
    lastName: 'Taylor',
    email: 'jamie@example.test',
    password: 'example-password',
  };
  const credentials = {
    email: registration.email,
    password: registration.password,
  };

  beforeEach(async () => {
    vi.resetAllMocks();
    const module: TestingModule = await Test.createTestingModule({
      controllers: [AuthController],
      providers: [
        {
          provide: AuthService,
          useValue: {
            signUp: vi.fn().mockResolvedValue({ id: 'user-1' }),
            validateCredentials,
          },
        },
        { provide: SignInService, useValue: { signIn } },
        { provide: EmailVerificationRequests, useValue: { send } },
      ],
    }).compile();

    controller = module.get<AuthController>(AuthController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  it('requests a verification email without signing in the new account', async () => {
    await controller.signUp(registration);

    expect(send).toHaveBeenCalledExactlyOnceWith('user-1', { initial: true });
    expect(signIn).not.toHaveBeenCalled();
  });

  it('rejects correct credentials when the email is unverified', async () => {
    validateCredentials.mockResolvedValue({
      id: 'user-1',
      emailVerifiedAt: null,
    });

    await expect(controller.signIn(credentials)).rejects.toMatchObject({
      status: 403,
      response: { error: 'email_unverified' },
    });
    expect(signIn).not.toHaveBeenCalled();
  });

  it('preserves the credentials error before checking verification', async () => {
    const error = new NotFoundException('The email or password is incorrect!');
    validateCredentials.mockRejectedValue(error);

    await expect(controller.signIn(credentials)).rejects.toBe(error);
    expect(signIn).not.toHaveBeenCalled();
  });

  it('signs in a user whose email is verified', async () => {
    const emailVerifiedAt = new Date('2026-12-04T12:00:00Z');
    validateCredentials.mockResolvedValue({ id: 'user-1', emailVerifiedAt });

    await expect(controller.signIn(credentials)).resolves.toMatchObject({
      id: 'user-1',
      emailVerifiedAt,
    });
    expect(signIn).toHaveBeenCalledExactlyOnceWith('user-1', {
      method: 'password',
    });
  });
});
