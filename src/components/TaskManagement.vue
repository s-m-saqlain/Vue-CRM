<template>
  <div class="bg-white rounded-lg shadow-sm border p-6 sm:mt-0 mt-6">
    <div class="flex items-center gap-2 mb-6">
      <svg
        class="w-5 h-5 text-gray-600"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          stroke-linecap="round"
          stroke-linejoin="round"
          stroke-width="2"
          d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01"
        ></path>
      </svg>
      <h2 class="text-lg font-semibold text-gray-800">Task Management</h2>
    </div>

    <div
      v-if="isManagement"
      class="flex flex-col sm:flex-row items-center gap-3 sm:gap-4 mb-4"
    >
      <div class="flex-1 w-full">
        <label class="block text-sm font-medium text-gray-700 mb-2"
          >Assign Task</label
        >
        <input
          :value="taskName"
          @input="$emit('update:taskName', $event.target.value)"
          type="text"
          placeholder="Enter task name"
          class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        />
      </div>
      <button
        @click="$emit('assign-task', taskName)"
        class="w-full sm:w-auto mt-4 sm:mt-6 px-4 py-3 bg-blue-500 text-white rounded-md hover:bg-blue-600 font-medium flex items-center justify-center gap-2"
      >
        <svg
          class="w-4 h-4"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width="2"
            d="M12 4v16m8-8H4"
          ></path>
        </svg>
        Assign Task
      </button>
    </div>

    <div v-else class="flex flex-col sm:grid sm:grid-cols-2 gap-4 mb-4">
      <div class="w-full">
        <label class="block text-sm font-medium text-gray-700 mb-2"
          >Task Name</label
        >
        <div class="relative">
          <button
            @click="showTaskDropdown = !showTaskDropdown"
            class="flex items-center justify-between px-4 py-2 text-gray-600 border border-gray-300 rounded-md hover:bg-gray-50 font-bold w-full text-left"
          >
            <div class="flex items-center gap-2">
              <svg
                class="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
                ></path>
              </svg>
              {{ taskName || "Select a task" }}
            </div>
            <svg
              class="w-4 h-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M19 9l-7 7-7-7"
              ></path>
            </svg>
          </button>
          <div
            v-if="showTaskDropdown"
            class="absolute top-full left-0 mt-1 w-full bg-white border border-gray-200 rounded-md shadow-lg z-10"
          >
            <div class="py-1">
              <button
                @click="selectTask('Dura Shiloh')"
                class="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
              >
                Dura Shiloh
              </button>
              <button
                @click="selectTask('Plaza EDI')"
                class="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
              >
                Plaza EDI
              </button>
              <button
                @click="selectTask('Project Alpha')"
                class="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
              >
                Project Alpha
              </button>
              <button
                @click="selectTask('System Upgrade')"
                class="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
              >
                System Upgrade
              </button>
              <button
                @click="selectTask('Bug Fixing')"
                class="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
              >
                Bug Fixing
              </button>
            </div>
          </div>
        </div>
      </div>
      <div class="w-full">
        <label class="block text-sm font-medium text-gray-700 mb-2"
          >Task Remarks</label
        >
        <input
          :value="taskRemarks"
          @input="$emit('update:taskRemarks', $event.target.value)"
          type="text"
          placeholder="Remarks"
          class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        />
      </div>
    </div>

    <div
      v-if="!isManagement"
      class="flex flex-col sm:flex-row items-center gap-3 sm:gap-4"
    >
      <button
        class="flex w-full sm:w-auto items-center justify-center gap-2 px-4 py-3 text-gray-600 border border-gray-300 rounded-md hover:bg-gray-50"
      >
        <svg
          class="w-4 h-4"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width="2"
            d="M14.828 14.828a4 4 0 01-5.656 0M9 10h1m4 0h1m-6 4h8m2-10v18a2 2 0 01-2 2H6a2 2 0 01-2-2V4a2 2 0 012-2h8l4 4z"
          ></path>
        </svg>
        Task Start
      </button>

      <button
        class="flex w-full sm:w-auto items-center justify-center gap-2 px-4 py-3 text-gray-600 border border-gray-300 rounded-md hover:bg-gray-50"
      >
        <svg
          class="w-4 h-4"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width="2"
            d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
          ></path>
        </svg>
        Task End
      </button>

      <button
        class="flex w-full sm:w-auto items-center justify-center gap-2 px-4 py-3 border border-gray-300 rounded-md"
      >
        <svg
          class="w-4 h-4 text-green-500"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width="2"
            d="M5 13l4 4L19 7"
          ></path>
        </svg>
        Completed
      </button>
    </div>
  </div>
</template>

<script setup>
import { ref } from "vue";

defineProps({
  taskName: String,
  taskRemarks: String,
  isManagement: Boolean,
});

const emit = defineEmits([
  "update:taskName",
  "update:taskRemarks",
  "assign-task",
]);
const showTaskDropdown = ref(false);

const selectTask = (task) => {
  emit("update:taskName", task);
  showTaskDropdown.value = false;
};
</script>

<!-- https://v0.app/chat/ui-conversion-vuejs-iLpx6p6sEJU -->
