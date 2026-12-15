
import { randomUUID } from 'node:crypto';
import { AVATAR_VARIANTS } from './image.service.js';
import { badRequest, forbidden, HttpError } from '../utils/http-error.js';

export const DIRECT_UPLOAD_TYPES = [
  'image/jpeg',
  'image/png',
  'image/webp',
];

const keyFor = (userId, version, name) =>
  `avatars/${userId}/${version}-${name}.webp`;

export class AvatarService {
  constructor(usersService, imageService, storage, { maxBytes }) {
    this.users = usersService;
    this.images = imageService;
    this.storage = storage;
    this.maxBytes = maxBytes;
  }

  // Process an image and save three WebP sizes.
  async setAvatar(userId, buffer) {
    const before = await this.users.getById(userId);
    const variants = await this.images.createAvatarVariants(buffer);

    const version = randomUUID();
    const avatar = { version };

    for (const variant of variants) {
      avatar[variant.name] = await this.storage.put(
        keyFor(userId, version, variant.name),
        variant.buffer,
        variant.contentType,
      );
    }

    const user = await this.users.setAvatar(userId, avatar);

    if (before.avatar) {
      await this.#deleteFiles(userId, before.avatar.version);
    }

    return user;
  }

  async removeAvatar(userId) {
    const user = await this.users.getById(userId);

    if (user.avatar) {
      await this.#deleteFiles(userId, user.avatar.version);
    }

    return this.users.setAvatar(userId, null);
  }

  // Create a temporary direct-upload URL.
  async createDirectUpload(userId, { contentType, size }) {
    if (!DIRECT_UPLOAD_TYPES.includes(contentType)) {
      throw new HttpError(
        415,
        'Unsupported Media Type',
        `contentType must be one of: ${DIRECT_UPLOAD_TYPES.join(', ')}`,
      );
    }

    if (size > this.maxBytes) {
      throw new HttpError(
        413,
        'Content Too Large',
        `Maximum size is ${this.maxBytes} bytes`,
      );
    }

    const key = `incoming/${userId}/${randomUUID()}`;

    const upload = await this.storage.createPresignedUpload({
      key,
      contentType,
      size,
    });

    return { key, ...upload };
  }

  // Finish a direct upload and process the image.
  async completeDirectUpload(userId, key) {
    if (!key.startsWith(`incoming/${userId}/`)) {
      throw forbidden('This upload does not belong to you');
    }

    const buffer = await this.storage.get(key);

    if (buffer.length > this.maxBytes) {
      throw badRequest('Uploaded file is too large');
    }

    try {
      return await this.setAvatar(userId, buffer);
    } finally {
      await this.storage.delete(key);
    }
  }

  async #deleteFiles(userId, version) {
    await Promise.all(
      AVATAR_VARIANTS.map(({ name }) =>
        this.storage.delete(keyFor(userId, version, name)),
      ),
    );
  }
}
