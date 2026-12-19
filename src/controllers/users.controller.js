

import { pageLinks } from '../utils/query.js';

// Dependency Injection: the controller RECEIVES its service instead of creating it.
// It no longer imports UsersService or UsersRepository at all.
export class UsersController {
  constructor(usersQueryService, usersCommandService, eventStore) {
    this.usersQueryService = usersQueryService;
    this.usersCommandService = usersCommandService;
    this.eventStore = eventStore;
  }

  list = async (req, res) => {
    const { data, meta } = await this.usersQueryService.list(req.query);
    res.json({ data, meta, links: pageLinks(req, meta) });
  };

  getById = async (req, res) => {
    const user = await this.usersQueryService.getById(req.params.id);
    res.setHeader('X-Cache', user._cache ?? 'MISS');
    const { _cache, ...body } = user;
    res.json({ data: body });
  };

  create = async (req, res) => {
    const user = await this.usersCommandService.create(req.body);
    res.status(201).location(`${req.baseUrl}/${user.id}`).json({ data: user });
  };

  update = async (req, res) => {
    res.json({
      data: await this.usersCommandService.update(req.params.id, req.body),
    });
  };

  // Admin only (RBAC): PATCH /users/:id/role { "role": "admin" }
  changeRole = async (req, res) => {
    res.json({
      data: await this.usersCommandService.changeRole(
        req.params.id,
        req.body.role,
      ),
    });
  };

  remove = async (req, res) => {
    await this.usersCommandService.remove(req.params.id);
    res.status(204).end();
  };

  listEvents = async (req, res) => {
    const events = await this.eventStore.listForAggregate(req.params.id);
    res.json({ data: events });
  };
}

