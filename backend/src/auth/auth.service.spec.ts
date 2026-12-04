import { Test, TestingModule } from '@nestjs/testing';
import { AuthService } from './auth.service.js';
import { PasswordHasher } from '@nestjs/authentication';
import { UsersService } from '../users/users.service.js';

describe('AuthService', () => {
  let service: AuthService;

  beforeEach(async () => {
    vi.resetAllMocks();
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        AuthService,
        {
          provide: UsersService,
          useValue: {
            findOneByEmail: vi.fn().mockResolvedValue(null),
            create: vi.fn().mockResolvedValue({ id: 'user-1' }),
          },
        },
        {
          provide: PasswordHasher,
          useValue: { hash: vi.fn().mockResolvedValue('hash') },
        },
      ],
    }).compile();

    service = module.get<AuthService>(AuthService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
