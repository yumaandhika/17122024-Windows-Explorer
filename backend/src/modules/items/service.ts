import { status } from "elysia";
import { Item } from "./model";
import { Op } from "sequelize";

export abstract class ItemService {
  
  static async create({
    name,
    type,
    parentId = null,
    size = null,
    mimeType = null,
    content = null,
  }: {
    name: string;
    type: "file" | "folder";
    parentId?: string | null;
    size?: number | null;
    mimeType?: string | null;
    content?: Buffer | null;
  }) {
    const item = await Item.create({
      name,
      type,
      parentId,
      size,
      mimeType,
      content,
    });

    return item;
  }

  static async getById(id: string) {
    const item = await Item.findByPk(id, {
      include: [{ model: Item, as: "children" }],
    });

    if (!item) {
      throw status(404, "Item not found");
    }

    return item;
  }

  static async getChildren(parentId: string | null) {
    const items = await Item.findAll({
      where: { parentId },
      order: [
        ["type", "DESC"],
        ["name", "ASC"],
      ],
    });

    return items;
  }

  static async getAllItems(search?: string) {
    const items = await Item.findAll({
      where: search
        ? {
            name: {
              [Op.iLike]: `%${search}%`,
            },
          }
        : undefined,
      raw: true,
      nest: true,
      order: [
        ["type", "DESC"],
        ["createdAt", "ASC"]
      ],
    });
    return items;
  }

  static async update(
    id: string,
    updates: Partial<{
      name: string;
      parentId: string | null;
      size: number | null;
      mimeType: string | null;
      content: Buffer | null;
    }>
  ) {
    const item = await Item.findByPk(id);

    if (!item) {
      throw status(404, "Item not found");
    }

    await item.update(updates);
    return item;
  }

  static async delete(id: string) {
    const item = await Item.findByPk(id);

    if (!item) {
      throw status(404, "Item not found");
    }

    await item.destroy();
    return { message: "Item deleted", id: item.id };
  }
}
