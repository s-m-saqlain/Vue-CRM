<template>
  <div class="min-h-screen bg-gray-50 p-6">
    <div
      class="max-w-7xl mx-auto sm:grid sm:grid-cols-1 lg:grid-cols-2 gap-6 items-stretch min-h-[600px]"
    >
      <div class="space-y-6">
        <DayManagement
          :workDuration="workDuration"
          :workProgress="workProgress"
          :dayEntries="dayEntries"
          @select-break="selectBreak"
        />
        <LeaveManagement
          :leaveStats="leaveStats"
          :emergencyLeaves="emergencyLeaves"
          :approvedLeaves="approvedLeaves"
        />
      </div>
      <div class="space-y-6 flex flex-col h-full">
        <TaskManagement
          :taskName="taskName"
          :taskRemarks="taskRemarks"
          :isManagement="false"
          @update:taskName="taskName = $event"
          @update:taskRemarks="taskRemarks = $event"
        />
        <TimeSheet :timeSheetTasks="timeSheetTasks" />
      </div>
    </div>
    <div class="text-center mt-8 text-sm text-gray-500">Made with Dyad</div>
  </div>
</template>

<script setup>
import { ref, onMounted } from "vue";
import DayManagement from "./DayManagement.vue";
import LeaveManagement from "./LeaveManagement.vue";
import TaskManagement from "./TaskManagement.vue";
import TimeSheet from "./TimeSheet.vue";

const showBreakDropdown = ref(false);
const showEmergencyDropdown = ref(false);
const taskName = ref("");
const taskRemarks = ref("");
const workDuration = ref("00:00:02");
const workProgress = ref(15);

const leaveStats = ref({
  available: 12,
  utilized: 3,
  unpaid: 1,
});

const dayEntries = ref([
  { id: 1, time: "09:00 AM", activity: "Check-In", enteredBy: "John Doe" },
  {
    id: 2,
    time: "01:00 PM",
    activity: "Lunch Break Start",
    enteredBy: "John Doe",
  },
  {
    id: 3,
    time: "02:00 PM",
    activity: "Lunch Break End",
    enteredBy: "John Doe",
  },
]);

const timeSheetTasks = ref([
  {
    id: 1,
    startTime: "09:05 AM",
    taskName: "Dura Shiloh",
    endTime: "11:30 AM",
    remarks: "Completed initial setup",
  },
  {
    id: 2,
    startTime: "11:35 AM",
    taskName: "Plaza EDI",
    endTime: "01:00 PM",
    remarks: "Fixed bug in reporting module",
  },
]);

const emergencyLeaves = ref([
  {
    id: 1,
    date: "2024-05-10 at 11:45 AM",
    reason: "Family Emergency",
    enteredBy: "John Doe",
  },
]);

const approvedLeaves = ref([
  {
    id: 1,
    dateRange: "2024-04-15 - 2024-04-16",
    approvedBy: "Jane Smith",
  },
  {
    id: 2,
    dateRange: "2024-01-01",
    approvedBy: "Jane Smith",
  },
]);

const selectBreak = (breakType) => {
  console.log(`Selected break: ${breakType}`);
  showBreakDropdown.value = false;
};

onMounted(() => {
  document.addEventListener("click", (e) => {
    if (!e.target.closest(".relative")) {
      showBreakDropdown.value = false;
      showEmergencyDropdown.value = false;
    }
  });
});
</script>
