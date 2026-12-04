import { Test, TestingModule } from '@nestjs/testing';
import { AuthController } from './auth.controller.js';
import { AuthService } from './auth.service.js';
import { SignInService } from '@nestjs/authentication';
import { EmailVerificationRequests } from './email-verification-requests.service.js';

describe('AuthController', () => {
  let controller: AuthController;
  const signIn = vi.fn();
  const send = vi.fn();
  const registration = {
    firstName: 'Jamie',
    lastName: 'Taylor',
    email: 'jamie@example.test',
    password: 'example-password',
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [AuthController],
      providers: [
        {
          provide: AuthService,
          useValue: { signUp: vi.fn().mockResolvedValue({ id: 'user-1' }) },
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

  it('requests a verification email after signing in the new account', async () => {
    await controller.signUp(registration);

    expect(send).toHaveBeenCalledExactlyOnceWith('user-1');
    expect(signIn).toHaveBeenCalledBefore(send);
  });
});
