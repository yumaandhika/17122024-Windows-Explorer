<script setup lang="ts">
import { ref, computed } from "vue";
import { useItemStore, type Item } from "@/stores/itemStore";
import SideBarItem from "./SideBarItem.vue";

const props = defineProps<{
  item: Item
}>();

const isOpenLocal = ref(false);
const itemStore = useItemStore();

function toggle() {
  itemStore.setActiveItem(props.item.id);
  if (props.item.type === "folder") {
    isOpenLocal.value = !isOpenLocal.value;
  }
}

function hasActiveChild(children: Item[] = []): boolean {
  return children.some(
    child =>
      child.id === itemStore.activeItemId ||
      (child.children && hasActiveChild(child.children))
  );
}

const isOpen = computed(() => {
  if (props.item.type !== "folder") return false;
  return isOpenLocal.value || hasActiveChild(props.item.children);
});
</script>

<template>
  <div class="flex flex-col">
    <!-- Node utama -->
    <div
      class="flex items-center gap-2 p-1 rounded duration-300 cursor-pointer"
      :class="{
        'bg-blue-500 text-white': itemStore.activeItemId === item.id,
        'hover:bg-gray-300': itemStore.activeItemId !== item.id
      }"
      @click="toggle"
    >
      <i
        v-if="item.type === 'folder'"
        :class="['pi', isOpen ? 'pi-angle-down' : 'pi-angle-right', 'text-xl']"
      />
      <i
        v-if="item.type === 'folder'"
        :class="['pi', isOpen ? 'pi-folder-open' : 'pi-folder', 'text-xl']"
      />
      <i v-else class="pi pi-file text-xl" />
      <div class="text-sm">{{ item.name }}</div>
    </div>

    <!-- Rekursif Render -->
    <div v-if="isOpen && item.children && item.children.length" class="ml-4">
      <SideBarItem
        v-for="child in item.children"
        :key="child.id"
        :item="child"
      />
    </div>
  </div>
</template>

<style scoped></style>