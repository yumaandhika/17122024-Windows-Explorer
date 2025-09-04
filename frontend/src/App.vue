<script setup lang="ts">
  import { ref, watch } from 'vue';
  import MainContent from './components/MainContent.vue';
  import SideBar from './components/SideBar.vue';
  import { useItemStore } from './stores/itemStore';
  const itemsStore = useItemStore()
  const search = ref("")
  watch(search, (newVal) => {
    itemsStore.setSearch(newVal)
  })
</script>

<template>
  <div class="app w-screen">
    <div class="bg-gray-200 p-1 flex justify-between border-t border-x gap-8">
      <div class="flex gap-8">
        <i class="pi pi-bars p-2 hover:bg-blue-500 hover:text-white duration-300"/>
        <i class="pi pi-home p-2 hover:bg-blue-500 hover:text-white duration-300"/>
      </div>
      <div class="flex gap-8 items-center">
        <span class="">Windows Explorer</span>
      </div>
      <div class="flex gap-8 items-center">
        <i class="pi pi-expand p-2 hover:bg-blue-500 hover:text-white duration-300"/>
        <i class="pi pi-minus p-2 hover:bg-blue-500 hover:text-white duration-300"/>
        <i class="pi pi-times p-2 bg-red-500 text-white duration-300"/>
      </div>
    </div>
    <div class="bg-gray-200 p-4 flex items-center border gap-8">
      <div class="flex gap-8">
        <i class="pi pi-arrow-left p-2 hover:bg-blue-500 hover:text-white duration-300"/>
        <i class="pi pi-arrow-right p-2 hover:bg-blue-500 hover:text-white duration-300"/>
        <i class="pi pi-sync p-2 hover:bg-blue-500 hover:text-white duration-300"/>
      </div>
      <!-- BreadCrumbs -->
      <div class="w-full flex items-center bg-white p-2 rounded border gap-4">
        <i class="pi pi-folder-open bg-white"/>
        <span class="">Home /</span>
      </div>
      <div class="w-1/3 flex items-center bg-white p-2 rounded border gap-4">
        <i class="pi pi-search hover:bg-blue-500 bg-white hover:text-white duration-300"/>
        <input type="text" v-model="search" class="w-full bg-white focus:outline-none" placeholder="Search or type a command"/>
      </div>
    </div>
    <div class="flex h-[85vh]">
      <!-- SIDEBAR -->
       <SideBar/>
      <!-- MAIN -->
       <MainContent/>
    </div>
    <div class="bg-gray-200 p-1 flex justify-center border gap-8">
      <div class="flex gap-8 items-center">
        <span class="">Footer Explorer</span>
      </div>
    </div>
  </div>

</template>

<style scoped></style>
