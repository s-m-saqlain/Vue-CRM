<template>
  <div
    class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50"
  >
    <div
      class="rounded-lg shadow-xl max-w-md w-full text-gray-800 max-h-[95vh] overflow-y-auto scrollbar-thin"
      style="background: linear-gradient(135deg, #f39c12, #e67e22, #d35400)"
    >
      <div class="flex items-center justify-between px-6 pt-4">
        <div class="flex items-center gap-2">
          <svg
            class="w-5 h-5 text-white"
            fill="currentColor"
            viewBox="0 0 20 20"
          >
            <path
              fill-rule="evenodd"
              d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z"
              clip-rule="evenodd"
            />
          </svg>
          <h2 class="text-lg font-semibold text-white">
            Enable two-factor authentication (2FA)
          </h2>
        </div>
        <button
          id="closemodalauth"
          @click="$emit('close')"
          class="text-white hover:text-gray-200"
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
            />
          </svg>
        </button>
      </div>

      <div class="border-b border-white mb-2"></div>

      <div class="mb-6 px-6 pt-2">
        <p class="text-sm text-white mb-4">
          <span class="font-medium">1. Using an authenticator app like</span>
          <span class="text-black"> Authenticator 7,</span>
          <span class="text-black"> Authy,</span>
          <span class="text-black"> Google Authenticator,</span>
          <span class="text-black"> LastPass Authenticator,</span>
          <span class="text-black"> Microsoft Authenticator,</span> etc. Scan
          this QR code. It will generate a 6 digits code for you to enter below.
        </p>

        <div class="flex justify-center mb-6">
          <div class="bg-white p-4 rounded-lg">
            <canvas ref="qrCanvas" class="w-48 h-48"></canvas>
          </div>
        </div>
      </div>

      <div class="mb-6 px-6">
        <p class="text-sm text-white mb-4">
          <span class="font-medium"
            >2. Enter 6 digits code shown in the app.</span
          >
        </p>

        <div class="flex justify-center mb-4">
          <VOtpInput
            ref="otpInput"
            input-type="number"
            :num-inputs="6"
            :should-auto-focus="true"
            :disabled="false"
            input-classes="w-12 h-12 text-center text-lg font-mono bg-white text-black rounded border-2 border-gray-300 focus:border-blue-500 focus:outline-none"
            separator="-"
            @on-complete="handleOnComplete"
          />
        </div>
      </div>

      <div class="bg-gray-100 rounded-lg p-4 mx-6 mb-4">
        <p class="text-sm text-gray-700 mb-3">
          Scan not working? Copy this secret key and enter it manually in your
          authentication app (don't include spaces).
        </p>
        <div class="flex items-center gap-2 mb-3">
          <code class="text-blue-800 font-mono text-sm flex-1">{{
            secretKey
          }}</code>
          <button
            @click="copySecretKey"
            class="p-2 text-gray-600 hover:text-gray-900"
            title="Copy to clipboard"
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
                d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"
              />
            </svg>
          </button>
        </div>
        <div class="flex items-start gap-2">
          <svg
            class="w-4 h-4 text-red-600 mt-0.5 flex-shrink-0"
            fill="currentColor"
            viewBox="0 0 20 20"
          >
            <path
              fill-rule="evenodd"
              d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z"
              clip-rule="evenodd"
            />
          </svg>
          <p class="text-xs text-red-600">
            <span class="font-medium">Note:</span> Save this secret key in case
            you lose your phone or it gets damaged.
          </p>
        </div>
      </div>

      <div class="flex gap-3 justify-end p-6">
        <button
          @click="$emit('close')"
          class="px-6 py-2 bg-gray-600 hover:bg-gray-700 text-white rounded-lg font-medium transition-colors"
        >
          Cancel
        </button>
        <button
          @click="verify"
          :disabled="!isCodeComplete"
          class="px-6 py-2 bg-white hover:bg-gray-300 disabled:bg-gray-600 disabled:opacity-50 disabled:font-normal disabled:text-white font-semibold text-orange-600 rounded-lg font-medium transition-colors"
        >
          Verify
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from "vue";
import VOtpInput from "vue3-otp-input";
import QRCode from "qrcode";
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
const secretKey = ref("JBSWY3DPEHPK3PXP"); // Fixed secret for testing
const totp = new OTPAuth.TOTP({
  issuer: "Prism",
  label: `Prism:${email}`,
  algorithm: "SHA1",
  digits: 6,
  period: 30,
  secret: OTPAuth.Secret.fromBase32(secretKey.value),
});

const qrCanvas = ref(null);
const otpInput = ref(null);
const enteredCode = ref("");

const isCodeComplete = computed(() => enteredCode.value.length === 6);

const handleOnComplete = (value) => {
  enteredCode.value = value;
};

const generateQR = async () => {
  if (!qrCanvas.value) {
    console.error("QR canvas not found");
    return;
  }
  try {
    const uri = `otpauth://totp/Prism:${email}?secret=${secretKey.value}&issuer=Prism`;
    await QRCode.toCanvas(qrCanvas.value, uri, { width: 192, margin: 1 });
    console.log("QR code generated successfully");
  } catch (err) {
    console.error("Error generating QR code:", err);
  }
};

const copySecretKey = async () => {
  try {
    await navigator.clipboard.writeText(secretKey.value.replace(/\s/g, ""));
    console.log("Secret key copied to clipboard");
    await Swal.fire({
      title: "Success",
      icon: "success",
      text: "Secret key copied to clipboard!",
    });
  } catch (err) {
    console.error("Failed to copy secret key:", err);
    await Swal.fire({
      icon: "error",
      title: "Error!",
      text: "Failed to copy secret key.",
    });
  }
};

const verify = async () => {
  if (isCodeComplete.value) {
    try {
      const token = enteredCode.value;
      const isValid = totp.validate({ token, window: 1 });
      console.log("Verifying code:", token, "Valid:", isValid);
      if (isValid !== null && isValid !== -1) {
        const payload = {
          "2FA": false,
          secret_key: secretKey.value,
          email: email,
        };
        try {
          const response = await UpdateUserTFA(payload);
          if (response.status === 200) {
            console.log("2FA enabled successfully!");
            await Swal.fire({
              title: "Success",
              icon: "success",
              text: "2FA enabled successfully!",
            });
            $emit("close");
          }
        } catch (err) {
          console.error("Error updating 2FA:", err);
          await Swal.fire({
            icon: "error",
            title: "Error!",
            text: err.message || "Failed to enable 2FA.",
          });
        }
      } else {
        console.log("Invalid code");
        otpInput.value?.clearInput();
        enteredCode.value = "";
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
  generateQR();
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
