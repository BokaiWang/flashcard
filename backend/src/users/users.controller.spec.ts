import { Test, TestingModule } from '@nestjs/testing';
import { ForbiddenException } from '@nestjs/common';
import { validateSync } from 'class-validator';
import { UpdateUserDto } from './dto/update-user.dto.js';
import { UsersController } from './users.controller.js';
import { UsersService } from './users.service.js';

describe('UsersController', () => {
  let controller: UsersController;
  const findOneById = vi.fn();
  const update = vi.fn();
  const remove = vi.fn();
  const currentUser = { id: 'user-1' };

  beforeEach(async () => {
    vi.resetAllMocks();
    const module: TestingModule = await Test.createTestingModule({
      controllers: [UsersController],
      providers: [
        { provide: UsersService, useValue: { findOneById, update, remove } },
      ],
    }).compile();

    controller = module.get<UsersController>(UsersController);
  });

  it('limits account reads, updates, and deletes to the signed-in user', () => {
    expect(() => controller.findOne(currentUser, 'user-2')).toThrow(
      ForbiddenException,
    );
    expect(() => controller.update(currentUser, 'user-2', {})).toThrow(
      ForbiddenException,
    );
    expect(() => controller.remove(currentUser, 'user-2')).toThrow(
      ForbiddenException,
    );
    expect(findOneById).not.toHaveBeenCalled();
    expect(update).not.toHaveBeenCalled();
    expect(remove).not.toHaveBeenCalled();
  });

  it('allows access to the signed-in user’s own account', () => {
    const profile = { firstName: 'Jamie' };

    controller.findCurrentUser(currentUser);
    controller.findOne(currentUser, currentUser.id);
    controller.update(currentUser, currentUser.id, profile);
    controller.remove(currentUser, currentUser.id);

    expect(findOneById).toHaveBeenNthCalledWith(1, currentUser.id);
    expect(findOneById).toHaveBeenNthCalledWith(2, currentUser.id);
    expect(update).toHaveBeenCalledWith(currentUser.id, profile);
    expect(remove).toHaveBeenCalledWith(currentUser.id);
  });

  it('rejects password fields in profile updates', () => {
    const dto = Object.assign(new UpdateUserDto(), { password: 'example' });

    expect(
      validateSync(dto, { whitelist: true, forbidNonWhitelisted: true }),
    ).toMatchObject([{ property: 'password' }]);
  });
});
