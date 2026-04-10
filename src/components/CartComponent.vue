<script setup lang="ts">
// import { computed } from 'vue'
import useBasic from '../composables/basic';

const help = useBasic()
const emit = defineEmits([
  "close",
  "increment",
  "decrement",
  "remove",
  "clear",
  "checkout",
]);
</script>
<template>
  <!-- Teleport renders the drawer at <body> level so it sits above everything -->
  <Teleport to="body">
    <!-- Backdrop -->
    <Transition name="fade">
      <div
        class="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm"
        @click="$emit('close')"
      />
    </Transition>

    <!-- Drawer panel -->
    <Transition name="slide">
      <div
        class="fixed top-0 right-0 z-50 h-full w-full max-w-sm bg-gray-950 border-l border-amber-400/20 flex flex-col font-nunito"
      >
        <!-- ── Header ── -->
        <div
          class="flex items-center justify-between px-5 py-4 border-b border-white/7"
        >
          <div class="flex items-center gap-3">
            <svg
              class="w-5 h-5 text-amber-400"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              viewBox="0 0 24 24"
            >
              <path
                d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
              />
            </svg>
            <span class="font-syne font-extrabold text-base">My Cart</span>
            <span
              class="bg-amber-400 text-gray-900 text-xs font-bold font-syne px-2 py-0.5 rounded-full"
            >
              totalItems
            </span>
          </div>
          <button
            @click="help.isCartOpen.value = false"
            @keyup.esc="help.isCartOpen.value = false"
            class="w-8 h-8 rounded-full bg-white/5 border border-white/10 text-gray-400 hover:bg-amber-400/15 hover:text-amber-400 hover:border-amber-400/30 transition-all flex items-center justify-center text-sm"
          >
            ✕
          </button>
        </div>

        <!-- ── Items list ── -->
        <div class="flex-1 overflow-y-auto px-4 py-3 scrollbar-thin">
          <!-- Empty state -->
          <div
            class="flex flex-col items-center justify-center h-64 gap-3 text-center"
          >
            <svg
              class="w-14 h-14 text-gray-700"
              fill="none"
              stroke="currentColor"
              stroke-width="1.5"
              viewBox="0 0 24 24"
            >
              <path
                d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
              />
            </svg>
            <p class="font-syne font-bold text-gray-400">Your cart is empty</p>
            <p class="text-gray-600 text-sm">Add some items from the shop!</p>
            <button
              @click="$emit('close')"
              class="mt-2 bg-amber-400 hover:bg-amber-300 text-gray-900 font-bold font-syne text-sm px-6 py-2.5 rounded-full transition-colors"
            >
              Browse Shop →
            </button>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
@import url("https://fonts.googleapis.com/css2?family=Syne:wght@700;800&family=Nunito:wght@400;500;600&display=swap");

.font-syne {
  font-family: "Syne", sans-serif;
}
.font-nunito {
  font-family: "Nunito", sans-serif;
}

/* Backdrop fade */
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.25s ease;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

/* Drawer slide-in from right */
.slide-enter-active,
.slide-leave-active {
  transition: transform 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}
.slide-enter-from,
.slide-leave-to {
  transform: translateX(100%);
}

/* Cart item add/remove animation */
.item-enter-active {
  transition: all 0.25s ease;
}
.item-leave-active {
  transition: all 0.2s ease;
}
.item-enter-from {
  opacity: 0;
  transform: translateX(20px);
}
.item-leave-to {
  opacity: 0;
  transform: translateX(20px);
}

/* Thin scrollbar for the items list */
.scrollbar-thin::-webkit-scrollbar {
  width: 3px;
}
.scrollbar-thin::-webkit-scrollbar-track {
  background: transparent;
}
.scrollbar-thin::-webkit-scrollbar-thumb {
  background: #374151;
  border-radius: 2px;
}
</style>
