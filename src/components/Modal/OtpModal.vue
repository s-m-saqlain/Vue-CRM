<template>
  <div
    class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50"
  >
    <div
      class="rounded-lg max-w-md w-full p-8 text-gray-800 max-h-[95vh] overflow-y-auto scrollbar-thin relative"
      style="background: linear-gradient(135deg, #f39c12, #e67e22, #d35400)"
    >
      <!-- Close Button -->
      <button
        id="closemodalauth"
        @click="$emit('close')"
        class="absolute top-4 right-4 text-white hover:text-gray-200 transition-colors"
      >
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

      <!-- Title -->
      <div class="text-center mb-8">
        <h2 class="text-white text-lg font-medium leading-relaxed">
          Please enter the 6-digits code generated<br />by authentication app
        </h2>
      </div>

      <!-- OTP Input Fields -->
      <div class="flex justify-center items-center gap-3 mb-8">
        <input
          v-for="(digit, index) in otpDigits"
          :key="index"
          :ref="(el) => (otpInputs[index] = el)"
          v-model="otpDigits[index]"
          @input="handleInput(index, $event)"
          @keydown="handleKeydown(index, $event)"
          @paste="handlePaste($event)"
          type="text"
          maxlength="1"
          class="w-12 h-12 bg-white border-2 border-gray-300 rounded text-center text-lg font-semibold text-gray-800 focus:border-blue-500 focus:outline-none transition-colors"
        />
      </div>

      <!-- Validate Button -->
      <div class="text-center mb-6">
        <button
          @click="validateOtp"
          :disabled="!isComplete"
          class="bg-white hover:bg-gray-300 disabled:bg-gray-600 disabled:opacity-50 disabled:font-normal disabled:text-white font-semibold text-orange-600 py-3 px-8 rounded-lg transition-colors"
        >
          Validate
        </button>
      </div>

      <!-- Support Contact -->
      <div class="text-center">
        <p class="text-white text-sm leading-relaxed">
          You can't have access to your authentication app?<br />
          Please contact:
          <a
            href="mailto:ecomsupport_prism@ecomsvc.com"
            class="text-black hover:text-gray-800 transition-colors"
          >
            ecomsupport_prism@ecomsvc.com
          </a>
        </p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, nextTick, onMounted } from "vue";
import * as OTPAuth from "otpauth";
import Swal from "sweetalert2";

// Mock UpdateUserTFA function (replace with your actual API call)
const UpdateUserTFA = async (payload) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({ status: 200 });
    }, 500);
  });
};

const email =
  localStorage.getItem("Pemail")?.toLowerCase() || "user@example.com";
const secretKey = ref("JBSWY3DPEHPK3PXP"); // Use stored secret from 2FA setup
const totp = new OTPAuth.TOTP({
  issuer: "Prism",
  label: `Prism:${email}`,
  algorithm: "SHA1",
  digits: 6,
  period: 30,
  secret: OTPAuth.Secret.fromBase32(secretKey.value),
});

const otpDigits = ref(["", "", "", "", "", ""]);
const otpInputs = ref([]);

const isComplete = computed(() => {
  return otpDigits.value.every((digit) => digit !== "");
});

const handleInput = async (index, event) => {
  const value = event.target.value;
  if (!/^\d*$/.test(value)) {
    otpDigits.value[index] = "";
    return;
  }
  otpDigits.value[index] = value;
  if (value && index < 5) {
    await nextTick();
    otpInputs.value[index + 1]?.focus();
  }
};

const handleKeydown = (index, event) => {
  if (event.key === "Backspace" && !otpDigits.value[index] && index > 0) {
    otpInputs.value[index - 1]?.focus();
  }
  if (event.key === "ArrowLeft" && index > 0) {
    otpInputs.value[index - 1]?.focus();
  }
  if (event.key === "ArrowRight" && index < 5) {
    otpInputs.value[index + 1]?.focus();
  }
};

const handlePaste = (event) => {
  event.preventDefault();
  const pastedData = event.clipboardData.getData("text");
  const digits = pastedData.replace(/\D/g, "").slice(0, 6).split("");
  digits.forEach((digit, index) => {
    if (index < 6) {
      otpDigits.value[index] = digit;
    }
  });
  const nextEmptyIndex = otpDigits.value.findIndex((digit) => digit === "");
  const focusIndex = nextEmptyIndex === -1 ? 5 : nextEmptyIndex;
  nextTick(() => {
    otpInputs.value[focusIndex]?.focus();
  });
};

const validateOtp = async () => {
  if (isComplete.value) {
    try {
      const otpCode = otpDigits.value.join("");
      const isValid = totp.validate({ token: otpCode, window: 1 });
      console.log("Verifying OTP:", otpCode, "Valid:", isValid);
      if (isValid !== null && isValid !== -1) {
        const payload = {
          "2FA": false,
          secret_key: secretKey.value,
          email: email,
        };
        try {
          const response = await UpdateUserTFA(payload);
          if (response.status === 200) {
            console.log("OTP validated successfully!");
            await Swal.fire({
              title: "Success",
              icon: "success",
              text: "OTP validated successfully!",
            });
            $emit("close");
          }
        } catch (err) {
          console.error("Error validating OTP:", err);
          await Swal.fire({
            icon: "error",
            title: "Error!",
            text: err.message || "Failed to validate OTP.",
          });
        }
      } else {
        console.log("Invalid OTP");
        otpDigits.value = ["", "", "", "", "", ""];
        otpInputs.value[0]?.focus();
        await Swal.fire({
          icon: "error",
          title: "Error!",
          text: "Invalid OTP. Please check the OTP and try again.",
        });
      }
    } catch (error) {
      console.error("Verification error:", error);
      await Swal.fire({
        icon: "error",
        title: "Error!",
        text: "An error occurred during verification.",
      });
    }
  }
};

onMounted(() => {
  const currentCode = totp.generate();
  console.log("Current TOTP Code for testing:", currentCode);
});
</script>

<style scoped>
.scrollbar-thin {
  scrollbar-width: thin;
  scrollbar-color: rgba(255, 255, 255, 0.3) rgba(255, 255, 255, 0.1);
}

.scrollbar-thin::-webkit-scrollbar {
  width: 4px;
}

.scrollbar-thin::-webkit-scrollbar-track {
  background: rgba(255, 255, 255, 0.1);
  border-radius: 2px;
}

.scrollbar-thin::-webkit-scrollbar-thumb {
  background: rgba(255, 255, 255, 0.3);
  border-radius: 2px;
}

.scrollbar-thin::-webkit-scrollbar-thumb:hover {
  background: rgba(255, 255, 255, 0.5);
}
</style>
