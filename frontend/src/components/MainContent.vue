<script setup lang="ts">
  import { useItemStore } from '@/stores/itemStore';
  import ContextMenu from '@imengyu/vue3-context-menu'
  const itemStore = useItemStore();

  function onContextMenu(e: MouseEvent) {
    e.preventDefault()
    ContextMenu.showContextMenu({
      x: e.x,
      y: e.y,
      items: [
        {
          label: 'Create Folder',
          onClick: () => handleCreate('folder')
        },
        {
          label: 'Create File',
          onClick: () => handleCreate('file')
        }
      ]
    })
  }

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  function onContextMenuItem(e: MouseEvent, item: any) {
    e.preventDefault()
    ContextMenu.showContextMenu({
      x: e.x,
      y: e.y,
      items: [
        {
          label: 'Update File',
          onClick: () => handleUpdateName(item)
        },
        {
          label: 'Delete Folder',
          onClick: () => handleDelete(item)
        },
      ]
    })
    console.log(item)
  }

  function handleCreate(type: "file" | "folder") {
    const name = prompt(`Enter ${type} name:`);
    if (name) {
      itemStore.createItem({
        name,
        type,
        parentId: itemStore.activeItemId || null,
        // size: type === "file" ? 1 : null,
        // mimeType: type === "file" ? "text/plain" : null,
      });
    }
  }
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  function handleDelete(item: any) {
    if (!item) return;
    if (confirm(`Delete ${item.name}?`)) {
      itemStore.deleteItem({id: item.id, parentId: item.parentId});
    }
  }

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  function handleUpdateName(item: any) {
    if (!item) return;
    const newName = prompt("Enter new name :", item.name);
    if (newName) {
      itemStore.updateItem({id: item.id, name: newName, parentId: item.parentId });
    }
  }
</script>

<template>
      <div class=" w-full relative">
        <div class="w-full absolute h-[80vh]" @contextmenu="onContextMenu"></div>
        <div v-if="itemStore.search === null" class="grid grid-cols-6 gap-4 p-4 text-center">
          <div v-for="item in itemStore.children" :key="item.id" @contextmenu="onContextMenuItem($event, item)" class="z-50 hover:bg-gray-200 p-4 rounded duration-300 flex flex-col items-center gap-2 cursor-pointer">
            <div v-if="item.type === 'folder'" @click="itemStore.setActiveItem(item.id)" :class="{
              'bg-blue-500 text-white': itemStore.activeItemId === item.id,
              '': itemStore.activeItemId !== item.id
            }" class="p-4 rounded">
              <i
                v-if="item.type === 'folder'"
                :class="['pi', 'pi-folder', 'text-4xl']"
              />
            </div>
            <div v-else :class="{
              'bg-blue-500 text-white': itemStore.activeItemId === item.id,
              '': itemStore.activeItemId !== item.id
            }" class="p-4 rounded">
              <i
                :class="['pi', 'pi-file', 'text-4xl']"
              />
            </div>
            <div class="text-sm">{{item.name}}</div>
          </div>
        </div>
        <div v-else class="">
          <div v-if="itemStore.itemsSearch.length === 0" class="text-center text-gray-500">No items found</div>
          <div v-else class="flex flex-col text-center">
            <div v-for="item in itemStore.itemsSearch" :key="item.id" @contextmenu="onContextMenuItem($event, item)" class="z-50 space-x-2 hover:bg-gray-200 p-4 border-b duration-300 flex flex-row items-center cursor-pointer">
              <div :class="{
                'bg-blue-500 text-white': itemStore.activeItemId === item.id,
                '': itemStore.activeItemId !== item.id
              }" class="rounded">
                <i
                  v-if="item.type === 'folder'"
                  :class="['pi', 'pi-folder', 'text-2xl']"
                />
                <i
                  v-else
                  :class="['pi', 'pi-file', 'text-2xl']"
                />
              </div>
              <div class="text-sm">{{item.name}}</div>
            </div>
          </div>
      </div>
    </div>
</template>

<style scoped></style>