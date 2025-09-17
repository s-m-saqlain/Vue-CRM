<template>
  <div class="bg-white rounded-lg shadow-sm border p-6">
    <div class="mb-6">
      <h1 class="text-xl font-bold text-gray-800">
        Welcome back, <span class="text-blue-600">Anan!</span>
      </h1>
      <p class="text-sm text-gray-500">
        Hope you’re having a productive day 🚀
      </p>
    </div>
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
      <h2 class="text-lg font-semibold text-gray-800">Day Management</h2>
    </div>

    <div
      class="flex flex-col sm:flex-row items-start sm:items-center gap-3 sm:gap-4 mb-6"
    >
      <button
        @click="handleCheckIn"
        class="flex items-center justify-center sm:justify-start gap-2 w-full sm:w-auto px-4 py-2 text-gray-600 border border-gray-300 rounded-md hover:bg-gray-50 transition-colors"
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
            d="M11 16l-4-4m0 0l4-4m-4 4h14m-5 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 01-3-3h7a3 3 0 013 3v1"
          ></path>
        </svg>
        Check-In
      </button>

      <button
        @click="handleCheckOut"
        class="flex items-center justify-center sm:justify-start gap-2 w-full sm:w-auto px-4 py-2 bg-red-500 text-white rounded-md hover:bg-red-600 transition-colors"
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
            d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h7a3 3 0 013 3v1"
          ></path>
        </svg>
        Check-Out
      </button>

      <div class="relative w-full sm:w-auto">
        <button
          @click="showBreakDropdown = !showBreakDropdown"
          class="flex items-center justify-center sm:justify-start gap-2 w-full sm:w-auto px-4 py-2 text-gray-600 border border-gray-300 rounded-md hover:bg-gray-50 font-bold transition-colors"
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
              d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"
            ></path>
          </svg>
          {{ selectedBreak || "Break Start" }}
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
          v-if="showBreakDropdown"
          class="absolute top-full left-0 mt-1 w-48 bg-white border border-gray-200 rounded-md shadow-lg z-10"
        >
          <div class="py-1">
            <button
              @click="startBreak('Prayer Break')"
              class="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 transition-colors"
            >
              Prayer Break
            </button>
            <button
              @click="startBreak('Lunch Break')"
              class="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 transition-colors"
            >
              Lunch Break
            </button>
            <button
              @click="startBreak('Personal Break')"
              class="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 transition-colors"
            >
              Personal Break
            </button>
          </div>
        </div>
      </div>

      <button
        @click="endBreak"
        class="w-full sm:w-auto text-sm text-gray-500 px-2 py-2.5 border border-gray-300 rounded-md hover:bg-gray-50 transition-colors"
      >
        Break End
      </button>
    </div>

    <div class="sm:flex gap-4 mb-6">
      <div class="p-2 bg-gray-100 rounded-lg sm:w-1/2">
        <div class="text-sm text-gray-600 mb-1">Work Duration</div>
        <div class="text-2xl font-mono font-bold text-gray-800">
          {{ workDuration }}
        </div>
      </div>
      <div
        v-if="currentBreak"
        class="p-2 bg-yellow-100 rounded-lg sm:w-1/2 sm:mt-0 mt-6 sm:py-0 py-4"
      >
        <div class="flex justify-between mb-2">
          <span class="text-sm text-gray-600">Break Progress</span>
          <span class="text-sm text-gray-600"
            >{{ breakProgress.toFixed(1) }}% ({{ breakDuration }})</span
          >
        </div>
        <div class="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
          <div
            class="bg-gradient-to-r from-yellow-500 to-yellow-600 h-3 rounded-full transition-all duration-300"
            :style="`width: ${breakProgress}%`"
          ></div>
        </div>
      </div>
    </div>

    <div class="mb-6">
      <div class="flex justify-between mb-2">
        <span class="text-sm text-gray-600">Workday Progress</span>
        <span class="text-sm text-gray-600"
          >{{ workProgress.toFixed(1) }}% ({{ workDuration }})</span
        >
      </div>

      <div
        class="relative w-full h-4 bg-gray-200 rounded-full overflow-hidden border"
      >
        <div
          class="absolute top-0 left-0 h-full bg-gradient-to-r from-blue-500 via-blue-400 to-blue-600 transition-all duration-500 ease-out"
          :style="`width: ${workProgress}%`"
        ></div>

        <div class="absolute inset-0 flex">
          <div v-for="segment in 10" :key="segment" class="flex-1 relative">
            <div
              class="absolute top-0 right-0 h-full w-[2px] bg-white/70"
            ></div>
          </div>
        </div>
      </div>
    </div>

    <div class="overflow-y-auto max-h-[150px]">
      <table class="w-full">
        <thead>
          <tr class="border-b border-gray-200">
            <th class="text-left py-3 px-2 text-sm font-medium text-gray-700">
              Day time entry
            </th>
            <th class="text-left py-3 px-2 text-sm font-medium text-gray-700">
              Duration
            </th>
            <th class="text-left py-3 px-2 text-sm font-medium text-gray-700">
              Entered by
            </th>
          </tr>
        </thead>
        <tbody>
          <tr
            v-for="entry in dayEntries"
            :key="entry.id"
            class="border-b border-gray-100"
          >
            <td class="py-3 px-2 text-sm text-gray-800">
              {{ entry.time }} - {{ entry.activity }}
            </td>
            <td class="py-3 px-2 text-sm text-gray-600">
              {{ entry.duration || "-" }}
            </td>
            <td class="py-3 px-2 text-sm text-gray-600">
              {{ entry.enteredBy }}
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from "vue";

const isCheckedIn = ref(false);
const checkInTime = ref(null);
const checkOutTime = ref(null);
const breaks = ref([]);
const currentBreak = ref(null);
const showBreakDropdown = ref(false);
const selectedBreak = ref(null);
const workDuration = ref("00:00:00");
const breakDuration = ref("00:00:00");
const workProgress = ref(0);
const breakProgress = ref(0);
const dayEntries = ref([]);
let timer = null;

const getTime = () =>
  new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });

const formatMs = (ms) => {
  const sec = Math.floor(ms / 1000);
  const h = Math.floor(sec / 3600);
  const m = Math.floor((sec % 3600) / 60);
  const s = sec % 60;
  return `${h}:${m.toString().padStart(2, "0")}:${s
    .toString()
    .padStart(2, "0")}`;
};

const formatMsHumanReadable = (ms) => {
  const sec = Math.floor(ms / 1000);
  const h = Math.floor(sec / 3600);
  const m = Math.floor((sec % 3600) / 60);
  let result = "";
  if (h > 0) result += `${h} hour${h > 1 ? "s" : ""} `;
  if (m > 0) result += `${m} minute${m > 1 ? "s" : ""}`;
  return result.trim() || "0 minutes";
};

const updateDurations = () => {
  if (checkInTime.value) {
    const now = checkOutTime.value || new Date();
    const totalMs = now - checkInTime.value;
    let breakMs = breaks.value.reduce((sum, b) => sum + (b.end - b.start), 0);
    if (currentBreak.value) {
      const currentBreakMs = new Date() - currentBreak.value.start;
      breakMs += currentBreakMs;
      breakDuration.value = formatMs(currentBreakMs);
      const maxBreakMs = 2 * 3600 * 1000;
      breakProgress.value = Math.min((currentBreakMs / maxBreakMs) * 100, 100);
    } else {
      breakProgress.value = 0;
    }
    const workedMs = totalMs - breakMs;
    workDuration.value = formatMs(workedMs);
    const fullDayMs = 8 * 3600 * 1000;
    workProgress.value = Math.min((workedMs / fullDayMs) * 100, 100);
  }
};

const handleCheckIn = () => {
  if (!isCheckedIn.value) {
    isCheckedIn.value = true;
    checkInTime.value = new Date();
    dayEntries.value.push({
      id: Date.now(),
      time: getTime(),
      activity: "Check-in",
      duration: "-",
      enteredBy: "User",
    });
  }
};

const handleCheckOut = () => {
  if (isCheckedIn.value) {
    isCheckedIn.value = false;
    checkOutTime.value = new Date();
    const totalMs = checkOutTime.value - checkInTime.value;
    const breakMs = breaks.value.reduce((sum, b) => sum + (b.end - b.start), 0);
    const workedMs = totalMs - breakMs;
    const workedTime = formatMsHumanReadable(workedMs);
    dayEntries.value.push(
      {
        id: Date.now(),
        time: getTime(),
        activity: "Check-out",
        duration: workedTime,
        enteredBy: "User",
      }
      // {
      //   id: Date.now() + 1,
      //   time: getTime(),
      //   activity: `Total work time (excluding breaks): ${workedTime}`,
      //   enteredBy: "System",
      // }
    );
  }
};

const startBreak = (breakType) => {
  if (!currentBreak.value && isCheckedIn.value) {
    selectedBreak.value = breakType;
    currentBreak.value = { type: breakType, start: new Date(), end: null };
    dayEntries.value.push({
      id: Date.now(),
      time: getTime(),
      activity: `${breakType} started`,
      enteredBy: "User",
      duration: "-",
    });
    showBreakDropdown.value = false;
  }
};

const endBreak = () => {
  if (currentBreak.value) {
    const end = new Date();
    currentBreak.value.end = end;
    const durationMs = end - currentBreak.value.start;
    const duration = formatMsHumanReadable(durationMs);
    breaks.value.push(currentBreak.value);
    dayEntries.value.push({
      id: Date.now(),
      time: getTime(),
      activity: `${currentBreak.value.type} ended`,
      duration: duration,
      enteredBy: "User",
    });
    currentBreak.value = null;
    selectedBreak.value = null;
    breakDuration.value = "00:00:00";
    breakProgress.value = 0;
  }
};

onMounted(() => {
  timer = setInterval(updateDurations, 1000);
});

onUnmounted(() => {
  clearInterval(timer);
});
</script>

<style scoped>
::-webkit-scrollbar {
  width: 8px;
}

::-webkit-scrollbar-track {
  background: #f1f3f4;
  border-radius: 4px;
}

::-webkit-scrollbar-thumb {
  background: #d1d5db;
  border-radius: 4px;
}

::-webkit-scrollbar-thumb:hover {
  background: #9ca3af;
}
</style>
