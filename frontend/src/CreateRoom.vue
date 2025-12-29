<script setup lang="ts">
import { ref, computed } from "vue";
import { useRouter, useRoute } from "vue-router";
import { validateUserName } from './validateUserName';

const router = useRouter();
const route = useRoute();
const name = ref("");
const roomIdFromQuery = route.query.roomId as string || '';

const isNameValid = computed(() => validateUserName(name.value));

const createOrJoinRoom = () => {
    if (isNameValid.value) {
        const query: any = { name: name.value };
        if (roomIdFromQuery) {
            query.roomId = roomIdFromQuery;
        }
        router.push({ path: '/chat-room', query });
    }
};
</script>

<template>
    <div
        class="min-h-screen bg-linear-to-br from-blue-50 via-indigo-50 to-purple-50 flex items-center justify-center p-4">
        <div class="max-w-2xl w-full">
            <!-- Back Button -->
            <div class="mb-6">
                <router-link to="/"
                    class="inline-flex items-center gap-2 text-gray-600 hover:text-indigo-600 transition-colors">
                    <v-icon name="io-arrow-back" scale="1.2"></v-icon>
                    <span class="font-medium">Back to Home</span>
                </router-link>
            </div>

            <!-- Main Card -->
            <div class="bg-white rounded-2xl shadow-xl p-8 md:p-12 border border-gray-100 animate-fade-in">
                <!-- Icon Header -->
                <div class="flex justify-center mb-6">
                    <div class="bg-linear-to-r from-indigo-500 to-indigo-600 rounded-full p-6">
                        <v-icon :name="roomIdFromQuery ? 'io-enter' : 'io-add-circle'" scale="3" fill="white"></v-icon>
                    </div>
                </div>

                <!-- Title -->
                <h1 class="text-4xl font-bold text-gray-800 mb-3 text-center">
                    {{ roomIdFromQuery ? 'Join Room' : 'Create a Room' }}
                </h1>

                <p class="text-gray-600 mb-8 text-center">
                    {{ roomIdFromQuery ? 'Enter your name to join the conversation' : 'Choose a name and start chatting'
                    }}
                </p>

                <!-- Room ID Display (if joining) -->
                <div v-if="roomIdFromQuery" class="mb-6 p-4 bg-purple-50 rounded-xl border border-purple-200">
                    <div class="flex items-center justify-between">
                        <div>
                            <span class="text-xs text-purple-600 font-semibold uppercase">Joining Room</span>
                            <code class="block text-sm font-mono text-gray-700 mt-1">{{ roomIdFromQuery }}</code>
                        </div>
                        <v-icon name="io-checkmark-circle" scale="2" fill="#9333ea"></v-icon>
                    </div>
                </div>

                <!-- Form -->
                <div class="space-y-6">
                    <div>
                        <label for="name" class="block text-sm font-semibold text-gray-700 mb-2">
                            Your Name
                        </label>
                        <input v-model="name" id="name" name="name" placeholder="Enter your name (3-20 characters)"
                            class="w-full border-2 border-gray-200 px-4 py-3 rounded-xl focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 transition-all"
                            @keypress.enter="createOrJoinRoom" autofocus />
                        <p v-if="name && !isNameValid" class="mt-2 text-sm text-red-600 flex items-center gap-1">
                            <v-icon name="io-alert-circle" scale="0.9"></v-icon>
                            Name must be 3-20 characters and cannot contain "/"
                        </p>
                        <p v-else-if="name && isNameValid" class="mt-2 text-sm text-green-600 flex items-center gap-1">
                            <v-icon name="io-checkmark-circle" scale="0.9"></v-icon>
                            Looks good!
                        </p>
                    </div>

                    <button @click="createOrJoinRoom" :disabled="!isNameValid"
                        class="w-full bg-linear-to-r from-indigo-500 to-indigo-600 text-white px-6 py-4 rounded-xl font-semibold hover:from-indigo-600 hover:to-indigo-700 disabled:from-gray-300 disabled:to-gray-400 disabled:cursor-not-allowed transition-all shadow-md hover:shadow-lg transform hover:scale-105 active:scale-95 flex items-center justify-center gap-2">
                        <v-icon :name="roomIdFromQuery ? 'io-log-in' : 'io-create'"></v-icon>
                        {{ roomIdFromQuery ? 'Join Room' : 'Create Room' }}
                    </button>
                </div>

                <!-- Info Box -->
                <div class="mt-8 p-4 bg-indigo-50 rounded-xl border border-indigo-100">
                    <div class="flex gap-3">
                        <div class="shrink-0">
                            <v-icon name="io-information-circle" scale="1.5" fill="#6366f1"></v-icon>
                        </div>
                        <div class="text-sm text-gray-700">
                            <p class="font-semibold mb-1">Quick Tips:</p>
                            <ul class="space-y-1 text-gray-600">
                                <li>• Your name will be visible to others in the room</li>
                                <li>• Room conversations are real-time and temporary</li>
                                <li v-if="!roomIdFromQuery">• Share the room ID with others to invite them</li>
                            </ul>
                        </div>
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