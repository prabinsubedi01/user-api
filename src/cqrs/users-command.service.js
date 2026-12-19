import { UsersService, toPublicUser } from '../services/users.service.js';

export class UsersCommandService {
  constructor(usersRepository, eventStore, userCache, usersServiceDeps) {
    this.users = new UsersService(usersRepository, usersServiceDeps);
    this.events = eventStore;
    this.cache = userCache;


  }

  async update(id, changes) {
    const user = await this.users.update(id, changes);

    await this.events.append({
      type: 'UserUpdated',
      aggregateId: id,
      payload: { changes: Object.keys(changes) },
    });

    await this.cache.invalidate(id);
    return toPublicUser(user);
  }

  async remove(id) {
    await this.users.remove(id);

    await this.events.append({
      type: 'UserDeleted',
      aggregateId: id,
      payload: {},
    });

    await this.cache.invalidate(id);
  }
  async create(data, options) {
    const user = await this.users.create(data, options);

    await this.events.append({
      type: 'UserCreated',
      aggregateId: user.id,
      payload: {},
    });

    return user;
  }

  async changeRole(id, role) {
    const user = await this.users.changeRole(id, role);

    await this.events.append({
      type: 'UserRoleChanged',
      aggregateId: id,
      payload: { role },
    });

    await this.cache.invalidate(id);
    return user;
  }

  async changePassword(id, currentPassword, newPassword) {
    await this.users.changePassword(id, currentPassword, newPassword);

    await this.events.append({
      type: 'UserPasswordChanged',
      aggregateId: id,
      payload: {},
    });

    await this.cache.invalidate(id);
  }
}