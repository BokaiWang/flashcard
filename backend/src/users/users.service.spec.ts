import { Test, TestingModule } from '@nestjs/testing';
import { DatabaseService } from '../database/database.service.js';
import { UsersService } from './users.service.js';

describe('UsersService', () => {
  let service: UsersService;
  const user = {
    create: vi.fn(),
    findUnique: vi.fn(),
    update: vi.fn(),
    delete: vi.fn(),
  };

  beforeEach(async () => {
    vi.resetAllMocks();
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        UsersService,
        { provide: DatabaseService, useValue: { user } },
      ],
    }).compile();

    service = module.get<UsersService>(UsersService);
  });

  it('omits the password from all account-facing query results', async () => {
    const profile = {
      firstName: 'Jamie',
      lastName: 'Taylor',
      email: 'jamie@example.test',
    };

    await service.create({ ...profile, password: 'stored-hash' });
    await service.findOneById('user-1');
    await service.update('user-1', profile);
    await service.remove('user-1');

    for (const query of Object.values(user)) {
      expect(query).toHaveBeenCalledWith(
        expect.objectContaining({ omit: { password: true } }),
      );
    }
  });
});
