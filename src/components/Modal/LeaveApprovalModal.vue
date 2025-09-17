<template>
  <!-- Modal Overlay -->
  <div
    v-if="localIsOpen"
    class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
  >
    <!-- Modal Container with reduced height and scrollbar -->
    <div
      class="bg-white rounded-lg shadow-xl w-full max-w-md mx-4 h-[85vh] overflow-y-auto scrollbar-thin scrollbar-thumb-gray-400 scrollbar-track-gray-100"
    >
      <!-- Modal Header -->
      <div class="flex items-center justify-between p-6 pb-4">
        <h2 class="text-lg font-semibold text-gray-700">
          Leave Request Approval
        </h2>
        <button @click="handleClose" class="hover:text-gray-600">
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

      <!-- Modal Content -->
      <div class="px-6 pb-6">
        <!-- Date Section -->
        <div class="mb-6">
          <label class="block text-sm font-bold text-gray-700 mb-3"
            >Date</label
          >

          <!-- Calendar -->
          <div class="border border-gray-200 rounded-lg p-4">
            <!-- Calendar Header -->
            <div class="flex items-center justify-between mb-4">
              <button
                @click="previousMonth"
                class="p-1 hover:bg-gray-100 rounded"
              >
                <svg
                  class="w-4 h-4 text-gray-600"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M15 19l-7-7 7-7"
                  ></path>
                </svg>
              </button>
              <h3 class="text-sm font-medium text-gray-900">
                {{ currentMonthYear }}
              </h3>
              <button @click="nextMonth" class="p-1 hover:bg-gray-100 rounded">
                <svg
                  class="w-4 h-4 text-gray-600"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M9 5l7 7-7 7"
                  ></path>
                </svg>
              </button>
            </div>

            <!-- Calendar Grid -->
            <div class="grid grid-cols-7 gap-1 text-center">
              <!-- Day Headers -->
              <div
                v-for="day in dayHeaders"
                :key="day"
                class="text-xs font-medium text-gray-500 py-2"
              >
                {{ day }}
              </div>

              <!-- Calendar Days -->
              <button
                v-for="date in calendarDays"
                :key="date.key"
                @click="selectDate(date)"
                :disabled="!date.isCurrentMonth"
                :class="[
                  'h-8 w-8 text-sm rounded flex items-center justify-center transition-colors',
                  !date.isCurrentMonth
                    ? 'text-gray-300 cursor-not-allowed'
                    : date.isSelected
                    ? 'bg-gray-900 text-white hover:bg-gray-800 cursor-pointer'
                    : 'text-gray-900 hover:bg-gray-100 cursor-pointer',
                ]"
              >
                {{ date.day }}
              </button>
            </div>
          </div>
        </div>

        <!-- Reason Section -->
        <div class="mb-6">
          <label class="block text-sm font-bold text-gray-700 mb-2"
            >Reason</label
          >
          <textarea
            v-model="reason"
            placeholder="Write your reason for leave..."
            rows="4"
            class="w-full px-3 py-2 border border-gray-300 rounded-md text-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
          ></textarea>
        </div>

        <!-- Action Buttons -->
        <div class="flex justify-end space-x-3">
          <button
            @click="handleClose"
            class="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-md transition-colors"
          >
            Cancel
          </button>
          <button
            @click="submitLeave"
            :disabled="!reason.trim()"
            class="px-4 py-2 text-sm font-medium text-white bg-gray-900 hover:bg-gray-800 rounded-md transition-colors disabled:bg-gray-500 disabled:cursor-not-allowed"
          >
            Submit
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, watch } from "vue";

const props = defineProps({
  isOpen: {
    type: Boolean,
    default: false,
  },
});

const emit = defineEmits(["close", "submit"]);

const localIsOpen = ref(false);
const enteredBy = ref("Current User"); // You can pass as prop if needed
const leaveType = ref("Regular Leave"); // Default for regular request

const reason = ref("");
const selectedDate = ref(new Date().getDate());
const currentMonth = ref(new Date().getMonth());
const currentYear = ref(new Date().getFullYear());

const dayHeaders = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];

const currentMonthYear = computed(() => {
  const monthNames = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];
  return `${monthNames[currentMonth.value]} ${currentYear.value}`;
});

const calendarDays = computed(() => {
  const year = currentYear.value;
  const month = currentMonth.value;

  const firstDay = new Date(year, month, 1);
  const lastDay = new Date(year, month + 1, 0);

  const startDate = new Date(firstDay);
  startDate.setDate(startDate.getDate() - firstDay.getDay());

  const days = [];
  const currentDate = new Date(startDate);

  for (let i = 0; i < 42; i++) {
    const day = currentDate.getDate();
    const isCurrentMonth = currentDate.getMonth() === month;
    const isSelected = isCurrentMonth && day === selectedDate.value;

    days.push({
      day,
      isCurrentMonth,
      isSelected,
      key: `${currentDate.getFullYear()}-${currentDate.getMonth()}-${day}-${i}`,
    });

    currentDate.setDate(currentDate.getDate() + 1);
  }

  return days;
});

const selectDate = (date) => {
  if (date.isCurrentMonth) {
    selectedDate.value = date.day;
  }
};

const previousMonth = () => {
  if (currentMonth.value === 0) {
    currentMonth.value = 11;
    currentYear.value--;
  } else {
    currentMonth.value--;
  }
};

const nextMonth = () => {
  if (currentMonth.value === 11) {
    currentMonth.value = 0;
    currentYear.value++;
  } else {
    currentMonth.value++;
  }
};

// Watch props.isOpen to sync local state
watch(
  () => props.isOpen,
  (newVal) => {
    localIsOpen.value = newVal;
    if (newVal) {
      // Reset form when opening
      reason.value = "";
      selectedDate.value = new Date().getDate();
      currentMonth.value = new Date().getMonth();
      currentYear.value = new Date().getFullYear();
    }
  }
);

const handleClose = () => {
  localIsOpen.value = false;
  emit("close");
  reason.value = ""; // Reset reason
};

const submitLeave = () => {
  if (reason.value.trim()) {
    const leaveData = {
      date: `${currentYear.value}-${String(currentMonth.value + 1).padStart(
        2,
        "0"
      )}-${String(selectedDate.value).padStart(
        2,
        "0"
      )} at ${new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      })}`,
      reason: reason.value,
      enteredBy: enteredBy.value,
      leaveType: leaveType.value,
    };
    emit("submit", leaveData);
  }
};
</script>

<style>
/* Custom scrollbar styles */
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
