
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { UsersController } from '../../src/controllers/users.controller.js';

function fakeRes() {
  const res = {};

  res.status = vi.fn(() => res);
  res.location = vi.fn(() => res);
  res.json = vi.fn(() => res);
  res.end = vi.fn(() => res);
  res.setHeader = vi.fn(() => res);

  return res;
}

describe('UsersController', () => {
  let queryService;
  let commandService;
  let controller;

  beforeEach(() => {
    queryService = {
      list: vi.fn(),
      getById: vi.fn(),
    };

    commandService = {
      create: vi.fn(),
      update: vi.fn(),
      remove: vi.fn(),
    };

    controller = new UsersController(queryService, commandService);
  });

  it('create returns 201, Location and the created user', async () => {
    commandService.create.mockResolvedValue({
      id: 'u1',
      firstName: 'Sita'
    });

    const req = {
      body: { firstName: 'Sita' },
      baseUrl: '/api/v1/users'
    };

    const res = fakeRes();

    await controller.create(req, res);

    expect(commandService.create).toHaveBeenCalledWith({
      firstName: 'Sita'
    });

    expect(res.status).toHaveBeenCalledWith(201);
    expect(res.location).toHaveBeenCalledWith('/api/v1/users/u1');

    expect(res.json).toHaveBeenCalledWith({
      data: { id: 'u1', firstName: 'Sita' }
    });
  });

  it('getById passes the ID to the service', async () => {
    queryService.getById.mockResolvedValue({ id: 'u1' });

    const res = fakeRes();

    await controller.getById(
      { params: { id: 'u1' } },
      res
    );

    expect(queryService.getById).toHaveBeenCalledWith('u1');
    expect(res.json).toHaveBeenCalledWith({
      data: { id: 'u1' }
    });
  });

  it('remove returns 204 with no body', async () => {
    const res = fakeRes();

    await controller.remove(
      { params: { id: 'u1' } },
      res
    );

    expect(commandService.remove).toHaveBeenCalledWith('u1');
    expect(res.status).toHaveBeenCalledWith(204);
    expect(res.end).toHaveBeenCalled();
  });

  it('passes service errors to the error handler', async () => {
    queryService.getById.mockRejectedValue(
      Object.assign(new Error('nope'), { status: 404 })
    );

    await expect(
      controller.getById(
        { params: { id: 'x' } },
        fakeRes()
      )
    ).rejects.toMatchObject({ status: 404 });
  });

  it('keeps this when list is passed as a function', async () => {
    queryService.list.mockResolvedValue({
      data: [],
      meta: {
        page: 1,
        limit: 20,
        total: 0,
        totalPages: 1
      }
    });

    const { list } = controller;
    const res = fakeRes();

    await list(
      { query: {}, originalUrl: '/api/v1/users' },
      res
    );

    expect(res.json).toHaveBeenCalled();
  });
});
