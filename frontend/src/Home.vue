<script setup lang="ts">
import { useRouter } from 'vue-router';

const router = useRouter();

const createRoom = () => {
  router.push('/create-room');
};

</script>

<template>
  <div
    class="min-h-screen bg-linear-to-br from-blue-50 via-indigo-50 to-purple-50 flex items-center justify-center p-4">
    <div class="max-w-4xl w-full">
      <!-- Hero Section -->
      <div class="text-center mb-12 animate-fade-in">
        <div class="mb-6 flex justify-center">
          <div class="bg-linear-to-r from-indigo-500 to-purple-600 rounded-full p-6">
            <v-icon name="io-chatbubbles" scale="4" fill="white"></v-icon>
          </div>
        </div>
        <h1 class="text-5xl md:text-6xl font-bold text-gray-800 mb-4">
          Welcome to <span
            class="text-transparent bg-clip-text bg-linear-to-r from-indigo-600 to-purple-600">ChatRoom</span>
        </h1>
        <p class="text-xl text-gray-600 mb-2">Connect instantly with anyone, anywhere</p>
        <p class="text-gray-500">Start a conversation in seconds. No signup required.</p>
      </div>

      <!-- Action Cards -->
      <div class="grid md:grid-cols-2 gap-6 mb-8">
        <!-- Create Room Card -->
        <div
          class="bg-white rounded-2xl shadow-xl p-8 hover:shadow-2xl transition-all transform hover:-translate-y-1 border border-gray-100">
          <div
            class="flex items-center justify-center w-16 h-16 bg-linear-to-r from-indigo-500 to-indigo-600 rounded-xl mb-6 mx-auto">
            <v-icon name="io-add-circle" scale="2" fill="white"></v-icon>
          </div>
          <h2 class="text-2xl font-bold text-gray-800 mb-3 text-center">Create a Room</h2>
          <p class="text-gray-600 mb-6 text-center">Start a new conversation and invite others to join</p>
          <button @click="createRoom"
            class="w-full bg-linear-to-r from-indigo-500 to-indigo-600 text-white px-6 py-4 rounded-xl font-semibold hover:from-indigo-600 hover:to-indigo-700 transition-all shadow-md hover:shadow-lg transform hover:scale-105 active:scale-95 flex items-center justify-center gap-2">
            <v-icon name="io-create"></v-icon>
            Create New Room
          </button>
        </div>
      </div>

      <!-- Features Section -->
      <div class="bg-white/50 backdrop-blur rounded-2xl p-8 border border-gray-200">
        <h3 class="text-xl font-bold text-gray-800 mb-6 text-center">Why Choose ChatRoom?</h3>
        <div class="grid md:grid-cols-3 gap-6">
          <div class="text-center">
            <div class="flex justify-center mb-3">
              <v-icon name="io-flash" scale="2.5" fill="#6366f1"></v-icon>
            </div>
            <h4 class="font-semibold text-gray-800 mb-2">Lightning Fast</h4>
            <p class="text-sm text-gray-600">Real-time messaging with WebSocket technology</p>
          </div>
          <div class="text-center">
            <div class="flex justify-center mb-3">
              <v-icon name="io-lock-closed" scale="2.5" fill="#6366f1"></v-icon>
            </div>
            <h4 class="font-semibold text-gray-800 mb-2">Private & Secure</h4>
            <p class="text-sm text-gray-600">Your conversations are temporary and private</p>
          </div>
          <div class="text-center">
            <div class="flex justify-center mb-3">
              <v-icon name="io-star" scale="2.5" fill="#6366f1"></v-icon>
            </div>
            <h4 class="font-semibold text-gray-800 mb-2">Simple & Easy</h4>
            <p class="text-sm text-gray-600">No registration, just create and start chatting</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
@keyframes fade-in {
  from {
    opacity: 0;
    transform: translateY(-20px);
  }

  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.animate-fade-in {
  animation: fade-in 0.6s ease-out;
}
</style>
