<script setup lang="ts">
  import { useItemStore } from '@/stores/itemStore'
  import { onMounted } from 'vue'
  import SidebarItem from './SideBarItem.vue'
  const itemStore = useItemStore()
  onMounted(() => {
    itemStore.fetchItems()
  })
</script>

<template>
  <div class="flex flex-col w-1/4 bg-gray-200 border border-b-0 border-t-0 p-4">
    <SidebarItem
      v-for="item in itemStore.items"
      :key="item.id"
      :item="item"
    />
  </div>
</template>
