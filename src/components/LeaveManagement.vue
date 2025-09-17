<template>
  <div class="lg:col-span-2 bg-white rounded-lg shadow-sm border p-6">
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
          d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
        ></path>
      </svg>
      <h2 class="text-lg font-semibold text-gray-800">Leave Management</h2>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
      <div class="border rounded-lg p-4">
        <div class="flex items-center gap-3">
          <div
            class="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center"
          >
            <svg
              class="w-5 h-5 text-blue-600"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
              ></path>
            </svg>
          </div>
          <div>
            <div class="text-sm text-blue-600 font-medium">Available</div>
            <div class="text-2xl font-bold text-blue-800">
              {{ leaveStats.available }}
            </div>
          </div>
        </div>
      </div>

      <div class="border rounded-lg p-4">
        <div class="flex items-center gap-3">
          <div
            class="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center"
          >
            <svg
              class="w-5 h-5 text-purple-600"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
              ></path>
            </svg>
          </div>
          <div>
            <div class="text-sm text-purple-600 font-medium">Utilized</div>
            <div class="text-2xl font-bold text-purple-800">
              {{ leaveStats.utilized }}
            </div>
          </div>
        </div>
      </div>

      <div class="border rounded-lg p-4">
        <div class="flex items-center gap-3">
          <div
            class="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center"
          >
            <svg
              class="w-5 h-5 text-red-600"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
              ></path>
            </svg>
          </div>
          <div>
            <div class="text-sm text-red-600 font-medium">Unpaid</div>
            <div class="text-2xl font-bold text-red-800">
              {{ leaveStats.unpaid }}
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="flex flex-col sm:flex-row gap-3 sm:gap-4 mb-6">
      <div class="relative w-full sm:w-auto">
        <button
          @click="showEmergencyDropdown = !showEmergencyDropdown"
          class="flex w-full sm:w-auto items-center justify-center sm:justify-start gap-2 px-4 py-3 text-white bg-red-500 rounded-md hover:bg-red-600 font-medium"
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
          Emergency Leave
          <svg
            class="w-4 h-4 ml-auto sm:ml-2"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M19 9l-7 7-7-7"
            />
          </svg>
        </button>

        <div
          v-if="showEmergencyDropdown"
          class="absolute top-full left-0 mt-1 w-48 bg-white border border-gray-200 rounded-md shadow-lg z-10"
        >
          <div class="py-1">
            <button
              @click="selectEmergencyType('Family Emergency')"
              class="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
            >
              Family Emergency
            </button>
            <button
              @click="selectEmergencyType('Medical Emergency')"
              class="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
            >
              Medical Emergency
            </button>
            <button
              @click="selectEmergencyType('Other Emergency')"
              class="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
            >
              Other Emergency
            </button>
          </div>
        </div>
      </div>

      <button
        @click="showRequestModal = true"
        class="flex w-full sm:w-auto justify-center px-4 py-3 bg-gray-800 text-white rounded-md hover:bg-gray-900 font-medium"
      >
        Request for Leave
      </button>

      <EmergencyLeaveModal
        :isOpen="showModal"
        :enteredBy="enteredBy"
        :leaveType="selectedEmergencyType"
        @close="showModal = false"
        @submit="addEmergencyLeave"
      />

      <LeaveApprovalModal
        :isOpen="showRequestModal"
        @close="showRequestModal = false"
        @submit="addRequestLeave"
      />
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <div class="border rounded-md p-4">
        <div class="flex items-center gap-2 mb-4">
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
              d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
            ></path>
          </svg>
          <h3 class="font-medium text-gray-800">Emergency Leave History</h3>
        </div>
        <div class="space-y-3">
          <div
            v-for="leave in emergencyLeaves"
            :key="leave.id"
            class="p-3 rounded-lg"
          >
            <div class="font-medium text-gray-800">{{ leave.date }}</div>
            <div class="text-sm text-gray-400">{{ leave.leaveType }}</div>
            <div class="text-sm text-gray-400">{{ leave.reason }}</div>
            <div class="text-sm text-gray-400">
              Entered by {{ leave.enteredBy }}
            </div>
          </div>
        </div>
      </div>

      <div class="border rounded-md p-3">
        <div class="space-y-3">
          <div class="flex items-center gap-2 mb-4">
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
                d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
              ></path>
            </svg>
            <h3 class="font-medium text-gray-800">Approved Leave</h3>
          </div>
          <div
            v-for="(leave, index) in approvedLeaves"
            :key="leave.id"
            class="px-3"
          >
            <div class="font-medium text-gray-800">{{ leave.dateRange }}</div>
            <div class="text-xs text-gray-500 mt-1">
              Approved by {{ leave.approvedBy }}
            </div>
            <hr
              v-if="index !== approvedLeaves.length - 1"
              class="mt-4 border-gray-200"
            />
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from "vue";
import EmergencyLeaveModal from "./Modal/EmergencyLeaveModal.vue";
import LeaveApprovalModal from "./Modal/LeaveApprovalModal.vue";

defineProps({
  leaveStats: Object,
  emergencyLeaves: Array,
  approvedLeaves: Array,
  enteredBy: String,
});

const showModal = ref(false);
const showEmergencyDropdown = ref(false);
const showRequestModal = ref(false);
const selectedEmergencyType = ref("");

const selectEmergencyType = (type) => {
  selectedEmergencyType.value = type;
  showModal.value = true;
  showEmergencyDropdown.value = false;
};

const addEmergencyLeave = (leaveData) => {
  const newLeave = {
    id: emergencyLeaves.length + 1,
    date: leaveData.date,
    reason: leaveData.reason,
    enteredBy: leaveData.enteredBy,
    leaveType: leaveData.leaveType,
  };
  emergencyLeaves.push(newLeave);
  showModal.value = false;
  selectedEmergencyType.value = "";
};

const addRequestLeave = (leaveData) => {
  showRequestModal.value = false;
};
</script>
