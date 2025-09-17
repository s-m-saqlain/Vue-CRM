<template>
  <div class="min-h-screen bg-gray-50 p-6">
    <div class="max-w-7xl mx-auto">
      <div class="relative mb-6">
        <button
          @click="showEmployeeDropdown = !showEmployeeDropdown"
          class="flex items-center gap-2 px-4 py-2 text-gray-600 border border-gray-300 rounded-md hover:bg-gray-50 font-bold"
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
              d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
            ></path>
          </svg>
          {{ selectedEmployee.name || "Select Employee" }}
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
          v-if="showEmployeeDropdown"
          class="absolute top-full left-0 mt-1 w-48 bg-white border border-gray-200 rounded-md shadow-lg z-10"
        >
          <div class="py-1">
            <button
              v-for="emp in employees"
              :key="emp.id"
              @click="selectEmployee(emp)"
              class="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
            >
              {{ emp.name }}
            </button>
          </div>
        </div>
      </div>

      <div
        v-if="errorMessage"
        class="mb-4 p-3 bg-red-100 text-red-700 rounded-md"
      >
        {{ errorMessage }}
      </div>

      <div
        class="sm:grid sm:grid-cols-1 lg:grid-cols-2 gap-6 items-stretch min-h-[600px]"
      >
        <div class="space-y-6">
          <DayManagement
            :workDuration="selectedEmployee.workDuration"
            :workProgress="selectedEmployee.workProgress"
            :dayEntries="selectedEmployee.dayEntries"
            @select-break="selectBreak"
          />
          <LeaveManagement
            :leaveStats="selectedEmployee.leaveStats"
            :emergencyLeaves="selectedEmployee.emergencyLeaves"
            :approvedLeaves="selectedEmployee.approvedLeaves"
          />
        </div>
        <div class="space-y-6 flex flex-col h-full">
          <TaskManagement
            :taskName="selectedEmployee.taskName"
            :isManagement="true"
            @update:taskName="selectedEmployee.taskName = $event"
            @assign-task="assignTask"
          />
          <TimeSheet :timeSheetTasks="selectedEmployee.timeSheetTasks" />
        </div>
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

const employees = ref([
  {
    id: 1,
    name: "John Doe",
    workDuration: "00:00:02",
    workProgress: 15,
    dayEntries: [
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
    ],
    leaveStats: {
      available: 12,
      utilized: 3,
      unpaid: 1,
    },
    emergencyLeaves: [
      {
        id: 1,
        date: "2024-05-10 at 11:45 AM",
        reason: "Family Emergency",
        enteredBy: "John Doe",
      },
    ],
    approvedLeaves: [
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
    ],
    taskName: "",
    timeSheetTasks: [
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
    ],
  },
  {
    id: 2,
    name: "Jane Smith",
    workDuration: "05:30:45",
    workProgress: 65,
    dayEntries: [
      {
        id: 1,
        time: "08:45 AM",
        activity: "Check-In",
        enteredBy: "Jane Smith",
      },
      {
        id: 2,
        time: "12:30 PM",
        activity: "Lunch Break Start",
        enteredBy: "Jane Smith",
      },
      {
        id: 3,
        time: "01:30 PM",
        activity: "Lunch Break End",
        enteredBy: "Jane Smith",
      },
    ],
    leaveStats: {
      available: 10,
      utilized: 5,
      unpaid: 0,
    },
    emergencyLeaves: [
      {
        id: 1,
        date: "2024-06-15 at 10:00 AM",
        reason: "Medical Emergency",
        enteredBy: "Jane Smith",
      },
    ],
    approvedLeaves: [
      {
        id: 1,
        dateRange: "2024-03-20 - 2024-03-22",
        approvedBy: "John Doe",
      },
    ],
    taskName: "",
    timeSheetTasks: [
      {
        id: 1,
        startTime: "09:00 AM",
        taskName: "Project Alpha",
        endTime: "12:00 PM",
        remarks: "Reviewed requirements",
      },
      {
        id: 2,
        startTime: "01:35 PM",
        taskName: "System Upgrade",
        endTime: "05:00 PM",
        remarks: "Implemented updates",
      },
    ],
  },
]);

const selectedEmployee = ref(employees.value[0]);
const showEmployeeDropdown = ref(false);
const errorMessage = ref("");

const selectEmployee = (emp) => {
  selectedEmployee.value = emp;
  showEmployeeDropdown.value = false;
  errorMessage.value = "";
};

const selectBreak = (breakType) => {
  console.log(
    `Selected break for ${selectedEmployee.value.name}: ${breakType}`
  );
};

const assignTask = (taskName) => {
  if (!taskName.trim()) {
    errorMessage.value = "Please enter a task name before assigning.";
    return;
  }
  const newTask = {
    id: selectedEmployee.value.timeSheetTasks.length + 1,
    startTime: new Date().toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    }),
    taskName: taskName,
    endTime: "-",
    remarks: "Assigned by Manager",
  };
  selectedEmployee.value.timeSheetTasks.push(newTask);
  selectedEmployee.value.taskName = "";
  errorMessage.value = "";
  console.log(`Task "${taskName}" assigned to ${selectedEmployee.value.name}`);
};

onMounted(() => {
  document.addEventListener("click", (e) => {
    if (!e.target.closest(".relative")) {
      showEmployeeDropdown.value = false;
    }
  });
});
</script>
