<!-- <template>
  <div class="min-h-screen sm:flex">
    <div class="flex-1 flex items-center justify-center bg-white px-8 min-h-screen sm:min-h-0">
      <div class="w-full max-w-md">
        <h2 class="text-3xl font-bold text-gray-900 text-left mb-2">Sign In</h2>
        <p class="text-gray-600 text-left mb-8">
          Enter your email and password to sign in
        </p>

        <form @submit.prevent="handleSignIn" class="space-y-6">
          <div>
            <input
              v-model="email"
              type="email"
              placeholder="Email"
              class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent outline-none transition-all"
              required
            />
          </div>

          <div class="relative">
            <input
              v-model="password"
              :type="showPassword ? 'text' : 'password'"
              placeholder="Password"
              class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent outline-none transition-all pr-12"
              required
            />
            <button
              type="button"
              @click="showPassword = !showPassword"
              class="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-gray-700"
            >
              <svg
                v-if="!showPassword"
                class="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                ></path>
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                ></path>
              </svg>
              <svg
                v-else
                class="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.878 9.878L3 3m6.878 6.878L21 21"
                ></path>
              </svg>
            </button>
          </div>

          <div class="text-left">
            <a
              href="#"
              class="text-teal-500 hover:text-teal-600 text-sm font-medium"
            >
              Forgot password?
            </a>
          </div>

          <div class="flex items-center">
            <button
              type="button"
              @click="rememberMe = !rememberMe"
              :class="[
                'relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-teal-500 focus:ring-offset-2',
                rememberMe ? 'bg-teal-500' : 'bg-gray-200',
              ]"
            >
              <span
                :class="[
                  'inline-block h-4 w-4 transform rounded-full bg-white transition-transform',
                  rememberMe ? 'translate-x-6' : 'translate-x-1',
                ]"
              />
            </button>
            <span class="ml-3 text-sm text-gray-700">Remember me</span>
          </div>

          <button
            type="submit"
            class="w-full bg-teal-500 hover:bg-teal-600 text-white font-medium py-3 px-4 rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-teal-500 focus:ring-offset-2"
          >
            Sign In
          </button>
        </form>
      </div>
    </div>

    <div
      class="hidden sm:flex flex-1 bg-gradient-to-br from-teal-200 via-green-200 to-teal-300 relative overflow-hidden"
    >
      <div class="absolute inset-0">
        <svg class="w-full h-full" viewBox="0 0 800 600" fill="none">
          <polygon points="0,0 200,100 0,200" fill="rgba(255,255,255,0.1)" />
          <polygon
            points="800,0 600,150 800,300"
            fill="rgba(255,255,255,0.1)"
          />
          <polygon
            points="400,600 600,450 800,600"
            fill="rgba(255,255,255,0.1)"
          />
          <polygon points="0,400 150,300 0,600" fill="rgba(255,255,255,0.1)" />

          <polygon
            points="100,50 250,120 150,250"
            fill="rgba(255,255,255,0.05)"
          />
          <polygon
            points="650,100 750,200 550,300"
            fill="rgba(255,255,255,0.05)"
          />
          <polygon
            points="300,400 450,350 400,550"
            fill="rgba(255,255,255,0.05)"
          />

          <circle cx="150" cy="150" r="30" fill="rgba(255,255,255,0.1)" />
          <circle cx="650" cy="450" r="40" fill="rgba(255,255,255,0.1)" />
          <polygon
            points="700,50 750,100 650,100"
            fill="rgba(255,255,255,0.08)"
          />
        </svg>
      </div>

      <div class="absolute inset-0 flex items-center justify-center">
        <div class="relative">
          <div class="relative transform rotate-12">
            <div
              class="w-80 h-6 bg-gray-800 rounded-lg shadow-2xl transform perspective-1000 rotateX-60"
            ></div>

            <div
              class="w-80 h-52 bg-gray-900 rounded-t-lg shadow-2xl transform -translate-y-2 perspective-1000 rotateX-15"
            >
              <div
                class="w-full h-full bg-white rounded-t-lg p-4 overflow-hidden"
              >
                <div class="flex items-center space-x-2 mb-4">
                  <div class="w-3 h-3 bg-red-400 rounded-full"></div>
                  <div class="w-3 h-3 bg-yellow-400 rounded-full"></div>
                  <div class="w-3 h-3 bg-green-400 rounded-full"></div>
                  <div class="flex-1 bg-gray-100 h-6 rounded ml-4"></div>
                </div>

                <div class="space-y-3">
                  <div class="flex space-x-4">
                    <div
                      class="w-16 h-16 bg-teal-100 rounded-lg flex items-center justify-center"
                    >
                      <div class="w-8 h-8 bg-teal-500 rounded"></div>
                    </div>
                    <div class="flex-1 space-y-2">
                      <div class="h-3 bg-gray-200 rounded w-3/4"></div>
                      <div class="h-2 bg-gray-100 rounded w-1/2"></div>
                    </div>
                  </div>

                  <div
                    class="h-20 bg-gradient-to-r from-teal-50 to-green-50 rounded-lg p-2"
                  >
                    <svg class="w-full h-full" viewBox="0 0 200 60">
                      <polyline
                        points="10,50 30,40 50,30 70,35 90,25 110,20 130,25 150,15 170,20 190,10"
                        fill="none"
                        stroke="#14b8a6"
                        stroke-width="2"
                      />
                    </svg>
                  </div>

                  <div class="flex space-x-2">
                    <div class="w-4 h-4 bg-teal-400 rounded-full"></div>
                    <div class="w-4 h-4 bg-green-400 rounded-full"></div>
                    <div class="w-4 h-4 bg-blue-400 rounded-full"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div class="absolute -right-20 top-8 transform scale-75">
            <div class="w-12 h-12 bg-amber-200 rounded-full mb-2"></div>
            <div class="w-16 h-20 bg-gray-700 rounded-lg"></div>
            <div
              class="absolute top-14 -left-2 w-6 h-12 bg-gray-700 rounded-lg transform -rotate-12"
            ></div>
            <div
              class="absolute top-14 -right-2 w-6 h-12 bg-gray-700 rounded-lg transform rotate-45"
            ></div>
            <div
              class="absolute top-32 left-2 w-6 h-16 bg-gray-800 rounded-lg"
            ></div>
            <div
              class="absolute top-32 right-2 w-6 h-16 bg-gray-800 rounded-lg"
            ></div>
          </div>

          <div
            class="absolute -top-10 -left-10 w-8 h-8 bg-white bg-opacity-20 rounded-full animate-bounce"
          ></div>
          <div
            class="absolute -bottom-5 -right-15 w-6 h-6 bg-white bg-opacity-30 rounded-full animate-pulse"
          ></div>

          <div class="absolute bottom-0 right-0 transform rotate-45">
            <div class="w-16 h-16 border-4 border-teal-600 rounded-full"></div>
            <div
              class="w-6 h-2 bg-teal-600 absolute -bottom-1 right-2 transform rotate-45"
            ></div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from "vue";

const email = ref("");
const password = ref("");
const showPassword = ref(false);
const rememberMe = ref(false);

const handleSignIn = () => {
  console.log("Sign in attempted with:", {
    email: email.value,
    rememberMe: rememberMe.value,
  });
};
</script>

<style scoped>
.perspective-1000 {
  perspective: 1000px;
}

.rotateX-60 {
  transform: rotateX(60deg);
}

.rotateX-15 {
  transform: rotateX(15deg);
}
</style> -->

<template>
  <div class="min-h-screen sm:flex">
    <!-- Left Side - Sign In Form -->
    <div class="flex-1 bg-gray-50 flex items-center justify-center px-8 min-h-screen sm:min-h-0">
      <div class="w-full max-w-md">
        <div class="flex justify-center mb-8">
          <img class="w-32" :src="UserLogo" />
        </div>

        <div class="text-center mb-8">
          <h1 class="text-2xl text-left text-gray-600 mb-2">Sign in</h1>
          <p class="text-gray-600 text-left">
            Enter your email and password to sign in
          </p>
        </div>

        <form @submit.prevent="handleSignIn" class="space-y-4">
          <div>
            <input
              v-model="email"
              id="email"
              type="email"
              placeholder="Email"
              class="w-full px-4 py-3 bg-orange-50 border border-gray-400 border-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent"
              required
              @input="updateEmail"
            />
          </div>

          <div>
            <input
              v-model="password"
              id="password"
              type="password"
              placeholder="Password"
              class="w-full px-4 py-3 bg-orange-50 border border-gray-400 border-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent"
              required
            />
          </div>

          <div class="sm:flex items-center justify-between py-2">
            <div class="flex items-center">
              <div class="relative">
                <input
                  v-model="rememberMe"
                  type="checkbox"
                  id="remember"
                  class="sr-only"
                />
                <div
                  @click="rememberMe = !rememberMe"
                  :class="[
                    'w-12 h-6 rounded-full cursor-pointer transition-colors duration-200',
                    rememberMe ? 'bg-orange-500' : 'bg-gray-300',
                  ]"
                >
                  <div
                    :class="[
                      'w-5 h-5 bg-white rounded-full shadow-md transform transition-transform duration-200 mt-0.5',
                      rememberMe ? 'translate-x-6 ml-0.5' : 'translate-x-0.5',
                    ]"
                  ></div>
                </div>
              </div>
              <label for="remember" class="ml-3 text-gray-700 cursor-pointer">
                Remember me
              </label>
            </div>
          </div>

          <button
            type="submit"
            class="w-full bg-gradient-to-r from-[#f39c12] via-[#e67e22] to-[#d35400] hover:bg-gradient-to-r hover:from-[#e67e22] hover:via-[#d35400] hover:to-[#f39c12] text-white font-medium py-3 px-4 rounded-lg transition-colors duration-200 mt-6"
          >
            Sign in
          </button>

        </form>

        <!-- <div class="text-center mt-6">
          <span class="text-gray-600">Don't have an account? </span>
          <a href="#" class="text-orange-500 hover:text-orange-600 font-medium">
            Sign up
          </a>
        </div> -->
      </div>
    </div>

    <div
      class="hidden sm:flex flex-1 items-center justify-center relative overflow-hidden"
      style="background: linear-gradient(135deg, #f39c12, #e67e22, #d35400)"
    >
      <img class="w-96" :src="BgLogin" />
    </div>

    <!-- Modals -->
    <TwoFactorAuthModal v-if="show2FAModal" @close="close2FAModal" />
    <OtpModal v-if="showOtpModal" @close="closeOtpModal" />
  </div>
</template>

<script setup>
import { ref } from "vue";
import TwoFactorAuthModal from "@/components/Modal/TwoFactorAuthModal.vue";
import OtpModal from "@/components/Modal/OtpModal.vue";
import UserLogo from "@/assets/images/user-logo.png";
import BgLogin from "@/assets/images/bg-login.png";

const email = ref("");
const password = ref("");
const rememberMe = ref(false);
const show2FAModal = ref(false);
const showOtpModal = ref(false);

const updateEmail = () => {
  localStorage.setItem('Pemail', email.value);
};

const handleSignIn = () => {
  console.log("Sign in attempted with:", {
    email: email.value,
    password: password.value,
    rememberMe: rememberMe.value,
  });
  localStorage.setItem('Pemail', email.value);

  // Check if user has signed in with this email before
  const signedInEmails = JSON.parse(localStorage.getItem('signedInEmails') || '[]');
  const hasSignedInWithEmail = signedInEmails.includes(email.value.toLowerCase());

  if (!hasSignedInWithEmail) {
    // First sign-in with this email: show TwoFactorAuthModal
    show2FAModal.value = true;
    signedInEmails.push(email.value.toLowerCase());
    localStorage.setItem('signedInEmails', JSON.stringify(signedInEmails));
  } else {
    // Subsequent sign-ins with this email: show OtpModal
    showOtpModal.value = true;
  }
};

const close2FAModal = () => {
  show2FAModal.value = false;
};

const closeOtpModal = () => {
  showOtpModal.value = false;
};
</script>