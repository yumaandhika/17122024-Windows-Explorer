import { defineStore } from 'pinia'
import axios from 'axios'

export interface Item {
  id: string
  name: string
  type: 'file' | 'folder'
  parentId: string | null
  size?: number | null
  mimeType?: string | null
  children?: Item[]
}

export const useItemStore = defineStore('items', {
  state: () => ({
    items: [] as Item[],
    children: [] as Item[],
    activeItemId: null as string | null,
    search: null as string | null,
    itemsSearch: [] as Item[],
    loading: false as boolean,
    error: null as string | null,
  }),

  actions: {
    async createItem(payload: {
      name: string;
      type: "file" | "folder";
      parentId?: string | null;
      size?: number | null;
      mimeType?: string | null;
    }) {
      await axios.post('http://localhost:8083/items', payload)
      await this.fetchItems()
      if (payload.parentId) {
        await this.fetchItemsChildren(payload.parentId)
      }
    },
    async deleteItem(payload: {
      id: string;
      parentId?: string | null;
    }) {
      await axios.delete(`http://localhost:8083/items/${payload.id}`)
      await this.fetchItems()
      if (payload.parentId) {
        await this.fetchItemsChildren(payload.parentId)
      }
    },
    async updateItem(payload: {
      name: string;
      id: string;
      parentId?: string | null;
    }) {
      await axios.patch(`http://localhost:8083/items/${payload.id}`, payload)
      await this.fetchItems()
      if (payload.parentId) {
        await this.fetchItemsChildren(payload.parentId)
      }
    },
    async fetchItems() {
      this.loading = true
      this.error = null
      try {
        const { data } = await axios.get<Item[]>('http://localhost:8083/items')
        this.items = data
      } catch (err: unknown) {
        if (err instanceof Error) {
          this.error = err.message
        } else {
          this.error = 'Failed to fetch items'
        }
      } finally {
        this.loading = false
      }
    },
    async fetchItemsSearch() {
      this.loading = true
      this.error = null
      try {
        const { data } = await axios.get<Item[]>('http://localhost:8083/items/search', {
          params: {
            search: this.search
          }
        })
        this.itemsSearch = data
      } catch (err: unknown) {
        if (err instanceof Error) {
          this.error = err.message
        } else {
          this.error = 'Failed to fetch items'
        }
      } finally {
        this.loading = false
      }
    },
    async fetchItemsChildren(parentId: string | null) {
      this.loading = true
      this.error = null
      try {
        const { data } = await axios.get<Item[]>(`http://localhost:8083/items/${parentId}`)
        this.children = data
      } catch (err: unknown) {
        if (err instanceof Error) {
          this.error = err.message
        } else {
          this.error = 'Failed to fetch items'
        }
      } finally {
        this.loading = false
      }
    },
    setActiveItem(id: string) {
      this.activeItemId = id
      this.setSearch(null)
      this.fetchItemsChildren(id)
    },
    setSearch(query: string | null) {
      this.search = query
      if (!query) {
        this.itemsSearch = []
        return
      }
      this.activeItemId = null
      this.fetchItemsSearch()
    }
  },
})
