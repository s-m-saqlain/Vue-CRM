<template>
  <div v-if="isLoading" class="flex justify-center items-center h-screen">
    Loading...
  </div>
  <div v-else class="min-h-screen px-6 py-12 md:px-12 md:py-24 font-sans">
    <div class="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8">
      <div class="space-y-8">
        <h2 class="custom-heading flex items-center border-b-2 mb-4">
          <Calendar class="w-5 h-5 mr-2 text-orange-500" /> DAY MANAGEMENT
        </h2>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4 items-center">
          <div class="flex gap-2">
            <button
              @click="dayManagementHandleTimeEntry('Check-in')"
              class="bg-green-500 hover:bg-green-600 text-white font-bold rounded-full shadow-md w-full py-2 transition-colors"
            >
              Check-In
            </button>
            <button
              @click="dayManagementHandleTimeEntry('Check-Out')"
              class="bg-orange-500 hover:bg-orange-600 text-white font-bold rounded-full shadow-md w-full py-2 transition-colors"
            >
              Check-Out
            </button>
          </div>
          <div class="flex gap-2 items-center">
            <select
              v-model="selectedBreakType"
              @change="handleBreakTypeSelect"
              class="border border-gray-300 rounded-full shadow-sm w-1/2 py-2 px-3 text-sm"
            >
              <option value="">Select Break Type</option>
              <option value="Lunch Break">Lunch Break</option>
              <option value="Prayer Break">Prayer Break</option>
              <option value="Personal Break">Personal Break</option>
            </select>
            <button
              v-if="isBreakActive"
              @click="dayManagementHandleTimeEntry(`${selectedBreakType} End`)"
              class="border border-gray-300 rounded-full shadow-sm w-1/2 py-2 transition-colors hover:bg-gray-100 bg-orange-100 text-orange-700 font-semibold"
            >
              {{ selectedBreakType }} End
            </button>
            <div v-else class="w-1/2 py-2 text-center text-gray-500 italic">
              No break active
            </div>
          </div>
          <div
            class="border border-gray-300 shadow-inner rounded-lg p-2 text-center"
          >
            <span class="text-xs font-sans">WORKED HOURS</span>
            <span
              class="text-xl font-bold text-gray-800 ml-2 font-mono tracking-wider"
              >{{ dayManagementWorkedHours }}</span
            >
          </div>
          <div
            class="border border-gray-300 shadow-inner rounded-lg p-2 text-center"
          >
            <span class="text-xs font-sans">TOTAL WEEKLY HOURS</span>
            <div class="w-full bg-gray-200 rounded-full h-2.5 mt-2">
              <div
                class="bg-orange-500 h-2.5 rounded-full transition-all duration-300"
                :style="{
                  width: `${
                    (parseFloat(dayManagementTotalWeeklyHours.split(':')[0]) /
                      40) *
                    100
                  }%`,
                }"
              ></div>
            </div>
          </div>
        </div>

        <div class="border-b-2 mb-4"></div>
        <h3 class="text-sm font-semibold text-gray-600 mb-2">
          Workday Progress
        </h3>
        <div class="w-full flex gap-1 mb-4">
          <div
            v-for="segment in 8"
            :key="segment"
            class="h-2.5 flex-1"
            :class="{
              'bg-orange-500':
                segment <= Math.ceil((workedHoursPercentage / 100) * 8),
              'bg-gray-300':
                segment > Math.ceil((workedHoursPercentage / 100) * 8),
              'border-r border-white': segment < 8,
              'rounded-l-sm': segment === 1,
              'rounded-r-sm': segment === 8,
            }"
          ></div>
        </div>
        <div
          class="max-h-48 overflow-y-auto scrollbar-thin scrollbar-thumb-gray-400 scrollbar-track-gray-100"
        >
          <table class="w-full text-sm text-gray-700 font-sans">
            <thead>
              <tr class="text-xs text-gray-500 font-semibold border-b pb-2">
                <th class="py-2 text-left px-4">Day Time Entry</th>
                <th class="py-2 px-4">Duration</th>
                <th class="py-2 px-4">Entered by</th>
              </tr>
            </thead>
            <tbody>
              <tr
                v-for="entry in workdayProgressSortedEntries"
                :key="entry.id"
                class="border-b border-gray-200 hover:bg-gray-50"
              >
                <td class="py-2 px-4 text-left">
                  {{ formatTime(entry.timestamp) }} - {{ entry.entry_type }}
                </td>
                <td class="py-2 px-4 text-gray-500">
                  {{ entry.duration || "-" }}
                </td>
                <td class="py-2 px-4 font-medium">
                  {{ entry.user_email.split("@")[0] }}
                </td>
              </tr>
            </tbody>
          </table>
          <div
            v-if="workdayProgressSortedEntries.length === 0"
            class="text-center py-8 text-gray-500"
          >
            No time entries yet.
          </div>
        </div>

        <h2 class="custom-heading flex items-center mb-4 mt-8">
          <CalendarDays class="w-5 h-5 mr-2 text-orange-500" /> LEAVE MANAGEMENT
        </h2>
        <div class="flex gap-2 mb-6">
          <button
            @click="openLeaveModal('Regular Leave')"
            class="bg-orange-400 hover:bg-orange-500 text-white font-bold rounded-full shadow-md py-2 px-4"
          >
            LEAVE REQUEST
          </button>
          <button
            @click="openLeaveModal('Emergency')"
            class="bg-orange-400 hover:bg-orange-500 text-white font-bold rounded-full shadow-md py-2 px-4"
          >
            EMERGENCY LEAVE
          </button>
        </div>
        <div class="w-full">
          <div
            class="bg-gray-200 p-4 sm:flex justify-around items-center gap-8"
          >
            <div class="flex items-center space-x-2">
              <CalendarDays class="w-8 h-8 text-orange-500" />
              <div>
                <p class="text-xs text-gray-600">AVAILABLE</p>
                <p class="text-xl font-bold text-gray-600">
                  {{ leaveBalance.available_leave }}
                </p>
              </div>
            </div>
            <div class="border-l-2 h-10 border-orange-300"></div>
            <div class="flex items-center space-x-2">
              <CalendarDays class="w-8 h-8 text-orange-500" />
              <div>
                <p class="text-xs text-gray-600">UTILIZED</p>
                <p
                  class="text-xl font-bold text-gray-600 cursor-pointer hover:text-orange-500"
                  @click="openLeaveDetailsModal('utilized')"
                >
                  {{ leaveBalance.utilized_leave }}
                </p>
              </div>
            </div>
            <div class="border-l-2 h-10 border-orange-300"></div>
            <div class="flex items-center space-x-2">
              <CalendarDays class="w-8 h-8 text-orange-500" />
              <div>
                <p class="text-xs text-gray-600">UNPAID</p>
                <p
                  class="text-xl font-bold text-gray-600 cursor-pointer hover:text-orange-500"
                  @click="openLeaveDetailsModal('unpaid')"
                >
                  {{ leaveBalance.unpaid_leave }}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="space-y-8">
        <h2 class="custom-heading flex items-center border-b-2 mb-4">
          <ClipboardList class="w-5 h-5 mr-2 text-orange-500" /> TASK MANAGEMENT
        </h2>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
          <div>
            <label class="text-sm font-semibold text-gray-600 mb-1 block"
              >Task Name</label
            >
            <input
              v-model="taskManagementTaskName"
              placeholder="Enter new task name"
              class="rounded-full shadow-inner border border-gray-300 p-2 w-full"
            />
          </div>
          <div class="flex items-end gap-2">
            <button
              @click="taskManagementHandleAssignTask"
              :disabled="!taskManagementTaskName.trim()"
              class="bg-blue-500 hover:bg-blue-600 disabled:bg-gray-400 text-white font-bold rounded-full shadow-md py-2 px-4 w-full transition-colors"
            >
              Assign Task
            </button>
          </div>
        </div>

        <h3 class="text-sm text-left font-semibold text-gray-600 mb-2">
          Assigned Tasks
        </h3>
        <div
          class="font-sans max-h-48 overflow-y-auto scrollbar-thin scrollbar-thumb-gray-400 scrollbar-track-gray-100"
        >
          <table class="w-full text-sm text-gray-700">
            <thead>
              <tr
                class="text-xs font-bold text-orange-500 border-b-2 border-orange-400 pb-2"
              >
                <th class="text-left py-2 px-4">Task Name</th>
                <th class="text-left py-2 px-4">Assigned Date</th>
                <th class="text-left py-2 px-4">Status</th>
                <th class="text-left py-2 px-4">Action</th>
              </tr>
            </thead>
            <tbody>
              <tr
                v-for="task in assignedTasks"
                :key="task.id"
                class="border-b border-gray-200 hover:bg-gray-50"
              >
                <td class="py-2 px-4 font-medium">{{ task.name }}</td>
                <td class="py-2 px-4">{{ formatDate(task.start_time) }}</td>
                <td
                  class="py-2 px-4"
                  :class="{
                    'text-green-600 font-semibold': task.status === 'Assigned',
                    'text-blue-600 font-semibold':
                      task.status === 'In Progress',
                    'text-orange-600 font-semibold':
                      task.status === 'Completed',
                  }"
                >
                  {{ task.status }}
                </td>
                <td class="py-2 px-4">
                  <div class="flex gap-1">
                    <button
                      v-if="task.status === 'Assigned'"
                      @click="handleStartTask(task.id)"
                      class="bg-green-500 hover:bg-green-600 text-white text-xs px-2 py-1 rounded-full"
                    >
                      Start
                    </button>
                    <button
                      v-if="task.status === 'In Progress'"
                      @click="handleCompleteTask(task.id)"
                      class="bg-blue-500 hover:bg-blue-600 text-white text-xs px-2 py-1 rounded-full"
                    >
                      Complete
                    </button>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
          <div
            v-if="assignedTasks.length === 0"
            class="text-center py-8 text-gray-500"
          >
            No tasks assigned yet. Create your first task above!
          </div>
        </div>

        <h2 class="custom-heading flex items-center mb-4">
          <Clock class="w-5 h-5 mr-2 text-orange-500" /> TIME SHEET
        </h2>
        <div
          class="font-sans max-h-48 overflow-y-auto scrollbar-thin scrollbar-thumb-gray-400 scrollbar-track-gray-100"
        >
          <div
            class="grid grid-cols-4 gap-4 text-sm font-bold text-orange-500 border-b-2 border-orange-400 pb-2 mb-2"
          >
            <span>Task Name</span>
            <span>Task Start</span>
            <span>Task End</span>
            <span>Remarks</span>
          </div>
          <div class="space-y-3 text-sm text-gray-700">
            <div
              v-for="task in timeSheetCompletedTasks"
              :key="task.id"
              class="grid grid-cols-4 gap-4 items-center bg-gray-50 p-3 rounded-lg"
            >
              <span class="font-medium">{{ task.name }}</span>
              <span>{{
                task.start_time ? formatTime(task.start_time) : "-"
              }}</span>
              <span>{{ task.end_time ? formatTime(task.end_time) : "-" }}</span>
              <span>{{ task.remarks || "-" }}</span>
            </div>
            <div
              v-if="timeSheetCompletedTasks.length === 0"
              class="text-center py-8 text-gray-500"
            >
              No completed tasks yet.
            </div>
          </div>
        </div>
      </div>
    </div>

    <LeaveRequestModal
      :isOpen="isLeaveModalOpen"
      :leaveType="leaveModalType"
      :enteredBy="userEmail"
      @close="closeLeaveModal"
      @submit="handleLeaveSubmit"
    />
    <EmergencyLeaveModal
      :isOpen="isEmergencyModalOpen"
      :leaveType="leaveModalType"
      :enteredBy="userEmail"
      @close="closeLeaveModal"
      @submit="handleLeaveSubmit"
    />
    <LeaveDetailsModal
      :isOpen="isLeaveDetailsModalOpen"
      :leaveType="leaveDetailsType"
      :leaveData="leaveDetailsData"
      @close="closeLeaveDetailsModal"
    />
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted, computed, watch } from "vue";
import { Calendar, CalendarDays, ClipboardList, Clock } from "lucide-vue-next";
import LeaveRequestModal from "@/components/LeaveRequestModal.vue";
import EmergencyLeaveModal from "@/components/EmergencyLeaveModal.vue";
import LeaveDetailsModal from "@/components/LeaveDetailsModal.vue";

const formatTime = (timestamp) => {
  if (!timestamp) return "-";
  const date = new Date(timestamp);
  return date.toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  });
};

const formatDate = (timestamp) => {
  if (!timestamp) return "-";
  const date = new Date(timestamp);
  return date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
};

const TimeEntry = {
  async list() {
    return timeEntries.value;
  },
  async create(entry) {
    console.log("Creating time entry:", entry);
    const newEntry = {
      ...entry,
      id: Math.random(),
      duration: calculateDuration(entry),
    };
    timeEntries.value.push(newEntry);
    return newEntry;
  },
};

const TaskLog = {
  async list() {
    return taskLogs.value;
  },
  async create(task) {
    console.log("Creating task:", task);
    const newTask = { ...task, id: Math.random() };
    taskLogs.value.push(newTask);
    return newTask;
  },
  async update(id, updates) {
    console.log("Updating task:", id, updates);
    const taskIndex = taskLogs.value.findIndex((t) => t.id === id);
    if (taskIndex !== -1) {
      taskLogs.value[taskIndex] = { ...taskLogs.value[taskIndex], ...updates };
    }
    return { id, ...updates };
  },
};

const User = {
  async me() {
    return {
      email: "john@example.com",
      available_leave: 12,
      utilized_leave: 3,
      unpaid_leave: 1,
    };
  },
};

const Leave = {
  async list(type) {
    return [
      {
        id: 1,
        date: "2025-09-10 at 10:00 AM",
        reason: "Medical appointment",
        status: type === "utilized" ? "Approved" : "Not Approved",
        responsible: "Manager A",
      },
      {
        id: 2,
        date: "2025-09-11 at 11:00 AM",
        reason: "Personal emergency",
        status: type === "utilized" ? "Approved" : "Not Approved",
        responsible: "Manager B",
      },
    ];
  },
};

// State
const timeEntries = ref([]);
const taskLogs = ref([
  {
    id: 1,
    name: "Project Alpha",
    start_time: new Date(Date.now() - 3 * 60 * 60 * 1000).toISOString(),
    end_time: new Date(Date.now() - 1 * 60 * 60 * 1000).toISOString(),
    status: "Completed",
    remarks: "Finished early",
    user_email: "john@example.com",
  },
]);
const leaveBalance = ref({
  available_leave: 0,
  utilized_leave: 0,
  unpaid_leave: 0,
});
const isLoading = ref(true);
const userEmail = ref("john@example.com");

const isLeaveModalOpen = ref(false);
const isEmergencyModalOpen = ref(false);
const leaveModalType = ref("");
const isLeaveDetailsModalOpen = ref(false);
const leaveDetailsType = ref("");
const leaveDetailsData = ref([]);

const dayManagementWorkedHours = ref("00:00:00");
const dayManagementTotalWeeklyHours = ref("40:00:00");
const selectedBreakType = ref("");
const isBreakActive = ref(false);
const currentBreakStartTime = ref(null);
const taskManagementTaskName = ref("");
let dayManagementTimer = null;

const workedHoursPercentage = computed(() => {
  const [hours] = dayManagementWorkedHours.value.split(":").map(Number);
  return Math.min((hours / 8) * 100, 100);
});

const workdayProgressSortedEntries = computed(() =>
  [...timeEntries.value].sort(
    (a, b) => new Date(a.timestamp) - new Date(b.timestamp)
  )
);

const assignedTasks = computed(() =>
  [...taskLogs.value]
    .filter((t) => t.status !== "Completed")
    .sort((a, b) => new Date(b.start_time) - new Date(a.start_time))
);

const timeSheetCompletedTasks = computed(() =>
  [...taskLogs.value]
    .filter((t) => t.status === "Completed")
    .sort((a, b) => new Date(b.start_time) - new Date(a.start_time))
);

const calculateDuration = (entry) => {
  if (!entry || !entry.entry_type.includes("End")) return "-";
  const startEntry = timeEntries.value.find(
    (e) => e.entry_type === entry.entry_type.replace(" End", " Start")
  );
  if (!startEntry) return "-";
  const start = new Date(startEntry.timestamp);
  const end = new Date(entry.timestamp);
  const diffMs = end - start;
  const hours = Math.floor(diffMs / 3600000);
  const minutes = Math.floor((diffMs % 3600000) / 60000);
  const seconds = Math.floor((diffMs % 60000) / 1000);
  return `${String(hours).padStart(2, "0")}:${String(minutes).padStart(
    2,
    "0"
  )}:${String(seconds).padStart(2, "0")}`;
};

const dayManagementHandleTimeEntry = async (type) => {
  const user = await User.me();
  const newEntry = {
    entry_type: type,
    timestamp: new Date().toISOString(),
    user_email: user.email,
  };
  await TimeEntry.create(newEntry);
  timeEntries.value = await TimeEntry.list();
  if (type === "Check-in") {
    startWorkedHoursTimer();
  } else if (type.includes("End")) {
    isBreakActive.value = false;
    selectedBreakType.value = "";
    currentBreakStartTime.value = null;
  }
};

const handleBreakTypeSelect = async () => {
  if (selectedBreakType.value && !isBreakActive.value) {
    const user = await User.me();
    const newEntry = {
      entry_type: `${selectedBreakType.value} Start`,
      timestamp: new Date().toISOString(),
      user_email: user.email,
    };
    await TimeEntry.create(newEntry);
    timeEntries.value = await TimeEntry.list();
    isBreakActive.value = true;
    currentBreakStartTime.value = new Date().toISOString();
    console.log(`Break started: ${selectedBreakType.value}`);
  } else if (!selectedBreakType.value) {
    isBreakActive.value = false;
    currentBreakStartTime.value = null;
  }
};

watch(selectedBreakType, (newValue) => {
  if (newValue && !isBreakActive.value) {
    handleBreakTypeSelect();
  }
});

const taskManagementHandleAssignTask = async () => {
  if (!taskManagementTaskName.value.trim()) return;
  const user = await User.me();
  const newTask = {
    name: taskManagementTaskName.value,
    start_time: new Date().toISOString(),
    status: "Assigned",
    remarks: "",
    user_email: user.email,
  };
  await TaskLog.create(newTask);
  taskLogs.value = await TaskLog.list();
  taskManagementTaskName.value = "";
};

const handleStartTask = async (taskId) => {
  await TaskLog.update(taskId, {
    status: "In Progress",
    start_time: new Date().toISOString(),
  });
  taskLogs.value = await TaskLog.list();
};

const handleCompleteTask = async (taskId) => {
  await TaskLog.update(taskId, {
    status: "Completed",
    end_time: new Date().toISOString(),
  });
  taskLogs.value = await TaskLog.list();
};

const startWorkedHoursTimer = () => {
  if (dayManagementTimer) clearInterval(dayManagementTimer);
  dayManagementTimer = setInterval(() => {
    const parts = dayManagementWorkedHours.value.split(":").map(Number);
    parts[2]++;
    if (parts[2] >= 60) {
      parts[2] = 0;
      parts[1]++;
    }
    if (parts[1] >= 60) {
      parts[1] = 0;
      parts[0]++;
    }
    dayManagementWorkedHours.value = parts
      .map((p) => String(p).padStart(2, "0"))
      .join(":");
  }, 1000);
};

const openLeaveModal = (type) => {
  leaveModalType.value = type;
  if (type === "Emergency") {
    isEmergencyModalOpen.value = true;
  } else {
    isLeaveModalOpen.value = true;
  }
};

const closeLeaveModal = () => {
  isLeaveModalOpen.value = false;
  isEmergencyModalOpen.value = false;
};

const handleLeaveSubmit = (leaveData) => {
  console.log("Leave submitted:", leaveData);
  closeLeaveModal();
};

const openLeaveDetailsModal = async (type) => {
  leaveDetailsType.value = type;
  leaveDetailsData.value = await Leave.list(type);
  isLeaveDetailsModalOpen.value = true;
};

const closeLeaveDetailsModal = () => {
  isLeaveDetailsModalOpen.value = false;
  leaveDetailsData.value = [];
};

onMounted(async () => {
  isLoading.value = true;
  try {
    const user = await User.me();
    if (user) {
      leaveBalance.value = {
        available_leave: user.available_leave || 12,
        utilized_leave: user.utilized_leave || 3,
        unpaid_leave: user.unpaid_leave || 1,
      };
      userEmail.value = user.email;
    }
    timeEntries.value = await TimeEntry.list();
    taskLogs.value = await TaskLog.list();
  } catch (error) {
    console.error("Error fetching data:", error);
  } finally {
    isLoading.value = false;
  }
});

onUnmounted(() => {
  if (dayManagementTimer) clearInterval(dayManagementTimer);
});
</script>

<style>
@import url("https://fonts.googleapis.com/css2?family=PT+Serif:wght@700&display=swap");
.custom-heading {
  font-family: "PT Serif", serif;
  font-weight: 700;
  font-size: 1.125rem;
  letter-spacing: 0.05em;
}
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
select:focus {
  outline: none;
  ring: 2px solid #f97316;
}
</style>
