<template>
  <div
    v-if="isOpen"
    class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
  >
    <div
      class="bg-white rounded-lg shadow-xl w-full max-w-md mx-4 max-h-[80vh] overflow-y-auto scrollbar-thin scrollbar-thumb-gray-400 scrollbar-track-gray-100"
    >
      <div class="flex items-center justify-between p-6 pb-4">
        <h2 class="text-lg font-bold text-gray-700">
          {{
            leaveType === "utilized"
              ? "Utilized Leave Details"
              : "Unpaid Leave Details"
          }}
        </h2>
        <button @click="$emit('close')" class="hover:text-gray-600">
          <svg
            class="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M6 18L18 6M6 6l12 12"
            ></path>
          </svg>
        </button>
      </div>
      <div class="px-6 pb-6">
        <div class="font-sans">
          <div
            class="grid grid-cols-4 gap-4 text-sm font-bold text-orange-500 border-b-2 border-orange-400 pb-2 mb-2"
          >
            <span>Date</span>
            <span>Reason</span>
            <span>Status</span>
            <span>By</span>
          </div>
          <div class="space-y-3 text-sm text-gray-700">
            <div
              v-for="leave in leaveData"
              :key="leave.id"
              class="grid grid-cols-4 gap-4 items-center"
            >
              <span>{{ leave.date }}</span>
              <span>{{ leave.reason }}</span>
              <span>{{ leave.status }}</span>
              <span>{{ leave.responsible }}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
defineProps({
  isOpen: Boolean,
  leaveType: String,
  leaveData: Array,
});

defineEmits(["close"]);
</script>

<style>
.scrollbar-thin {
  scrollbar-width: thin;
  scrollbar-color: #9ca3af #f3f4f6;
}
.scrollbar-thin::-webkit-scrollbar {
  width: 6px;
}
.scrollbar-thin::-webkit-scrollbar-track {
  background: #f3f4f6;
  border-radius: 3px;
}
.scrollbar-thin::-webkit-scrollbar-thumb {
  background: #9ca3af;
  border-radius: 3px;
}
.scrollbar-thin::-webkit-scrollbar-thumb:hover {
  background: #6b7280;
}
</style>
