<template>
  <div class="bg-white rounded-lg shadow-sm border p-6 flex flex-col h-full">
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
          d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
        ></path>
      </svg>
      <h2 class="text-lg font-semibold text-gray-800">Time Sheet</h2>
    </div>

    <div class="overflow-x-auto flex-1">
      <table class="w-full">
        <thead>
          <tr class="border-b border-gray-200">
            <th class="text-left py-3 px-2 text-sm font-medium text-gray-700">
              Task start TS
            </th>
            <th class="text-left py-3 px-2 text-sm font-medium text-gray-700">
              Task
            </th>
            <th class="text-left py-3 px-2 text-sm font-medium text-gray-700">
              Task end TS
            </th>
            <th class="text-left py-3 px-2 text-sm font-medium text-gray-700">
              Remarks
            </th>
          </tr>
        </thead>
        <tbody>
          <tr
            v-for="task in timeSheetTasks"
            :key="task.id"
            class="border-b border-gray-100"
          >
            <td class="py-3 px-2 text-sm text-gray-600">
              {{ task.startTime }}
            </td>
            <td class="py-3 px-2 text-sm text-gray-800">
              {{ task.taskName }}
            </td>
            <td class="py-3 px-2 text-sm text-gray-600">
              {{ task.endTime }}
            </td>
            <td class="py-3 px-2 text-sm text-gray-600">
              {{ task.remarks }}
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script setup>
defineProps({
  timeSheetTasks: Array,
});
</script>
