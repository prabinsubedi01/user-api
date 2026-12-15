
export class AvatarController {
  constructor(avatarService) {
    this.avatars = avatarService;
  }

  upload = async (req, res) => {
    res.json({
      data: await this.avatars.setAvatar(req.params.id, req.file.buffer),
    });
  };

  remove = async (req, res) => {
    res.json({
      data: await this.avatars.removeAvatar(req.params.id),
    });
  };

  presign = async (req, res) => {
    res.status(201).json({
      data: await this.avatars.createDirectUpload(req.params.id, req.body),
    });
  };

  complete = async (req, res) => {
    res.json({
      data: await this.avatars.completeDirectUpload(
        req.params.id,
        req.body.key,
      ),
    });
  };
}
