import { Elysia, t } from "elysia";
import { ItemService } from "./service";
import { setup } from "../../setup";

export const itemsPlugin = (app: Elysia) =>
app.use(setup).group("items", (app) => {
	return app
	/**
	 * GET /items → ambil semua root items (parentId = null)
	 */
	.get(
		"",
		async ({ query }) => {
    	const { search } = query as { search?: string };
			const items = await ItemService.getAllItems(search);
			const map: Record<string, any> = {};
			items.forEach((item) => {
				map[item.id] = { ...item, children: [] };
			});
			const tree: any[] = [];
			items.forEach((item) => {
				if (item.parentId) {
					map[item.parentId]?.children.push(map[item.id]);
				} else {
					tree.push(map[item.id]);
				}
			});
			return tree;
		},
		{
			detail: {
				summary: "Get all root items",
				description: "Ambil semua item di root (tanpa parent)",
			},
		}
	)
	/**
	 * GET /items → ambil semua root items (parentId = null)
	 */
	.get(
		"/search",
		async ({ query }) => {
    	const { search } = query as { search?: string };
			const items = await ItemService.getAllItems(search);
			return items;
		},
		{
			detail: {
				summary: "Get all items with search",
				description: "Ambil semua item dengan fitur pencarian",
			},
		}
	)
	/**
	 * GET /items/:id → ambil item by ID
	 */
	.get(
		"/:id",
		async ({ params }) => {
			const item = await ItemService.getChildren(params.id);
			return item;
		},
		{
			params: t.Object({
				id: t.String({ format: "uuid" }),
			}),
			detail: {
				summary: "Get item by ID",
				description: "Ambil detail item berdasarkan ID",
			},
		}
	)
	/**
	 * GET /items/:id/children → ambil semua children dari folder tertentu
	 */
	.get(
		"/:id/children",
		async ({ params }) => {
			return await ItemService.getChildren(params.id);
		},
		{
			params: t.Object({
				id: t.String({ format: "uuid" }),
			}),
			detail: {
				summary: "Get children of folder",
				description: "Ambil semua anak dari folder dengan ID tertentu",
			},
		}
	)
	/**
	 * POST /items → buat file/folder baru
	 */
	.post(
		"",
		async ({ body }) => {
			return await ItemService.create(body);
		},
		{
			body: t.Object({
				name: t.String(),
				type: t.Union([t.Literal("file"), t.Literal("folder")]),
				parentId: t.Optional(
					t.Union([
						t.String({ format: "uuid" }),
						t.Null()   // <- tambahkan ini supaya bisa null
					])
				),
				size: t.Optional(t.Number()),
				mimeType: t.Optional(t.String()),
			}),
			detail: {
				summary: "Create item",
				description: "Buat file atau folder baru",
			},
		}
	)
	/**
	 * PATCH /items/:id → update item
	 */
	.patch(
		"/:id",
		async ({ params, body }) => {
			return await ItemService.update(params.id, body);
		},
		{
			params: t.Object({
				id: t.String({ format: "uuid" }),
			}),
			body: t.Partial(
				t.Object({
					name: t.String(),
					parentId: t.String({ format: "uuid" }),
					size: t.Number(),
					mimeType: t.String(),
				})
			),
			detail: {
				summary: "Update item",
				description: "Update nama, parent, atau info file",
			},
		}
	)
	/**
	 * DELETE /items/:id → soft delete item
	 */
	.delete(
		"/:id",
		async ({ params }) => {
			return await ItemService.delete(params.id);
		},
		{
			params: t.Object({
				id: t.String({ format: "uuid" }),
			}),
			detail: {
				summary: "Delete item",
				description: "Soft delete item berdasarkan ID",
			},
		}
	);
})
