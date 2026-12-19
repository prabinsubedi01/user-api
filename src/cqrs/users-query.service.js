
import { toPublicUser } from '../services/users.service.js';
import { paginate, parsePagination, sortItems } from '../utils/query.js';

const SORTABLE_FIELDS = ['firstName', 'lastName', 'email', 'createdAt'];


export class UsersQueryService {
  constructor(usersRepository, userCache) {
    this.users = usersRepository;
    this.cache = userCache;
  }

  async getById(id) {
    const cached = await this.cache.get(id);
    if (cached) {
      cached._cache = 'HIT';
      return cached;
    }
    const user = await this.users.findById(id);
    if (!user) return null;
const publicUser = toPublicUser(user);
    await this.cache.set(publicUser);
    return { ...publicUser, _cache: 'MISS' };
  }

   async list(query = {}) {
    let items = await this.users.findAll();

    if (typeof query.q === 'string' && query.q.trim()) {
      const needle = query.q.trim().toLowerCase();
      items = items.filter((u) =>
        `${u.firstName} ${u.lastName} ${u.email}`.toLowerCase().includes(needle),
      );
    }
    if (typeof query.role === 'string') {
      items = items.filter((u) => u.role === query.role);
    }

    items = sortItems(items, query.sort ?? 'lastName', SORTABLE_FIELDS);
    const page = paginate(items, parsePagination(query));
    return { ...page, data: page.data.map(toPublicUser) };
  }
}