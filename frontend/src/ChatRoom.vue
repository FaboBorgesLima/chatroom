<script setup lang="ts">
import { ref, onMounted, onUnmounted, nextTick } from 'vue';
import { useRoute, useRouter } from 'vue-router';

const route = useRoute();
const router = useRouter();
const name = ref((route.query.name as string) || '');
const roomId = ref((route.query.roomId as string) || '');

interface Message {
    user: string;
    message: string;
    type: 'CHAT_MESSAGE' | 'JOIN_ROOM' | 'LEAVE_ROOM';
    timestamp: Date;
}

const messages = ref<Message[]>([]);
const newMessage = ref('');
const ws = ref<WebSocket | null>(null);
const isConnected = ref(false);
const messagesContainer = ref<HTMLElement | null>(null);

const scrollToBottom = () => {
    nextTick(() => {
        if (messagesContainer.value) {
            messagesContainer.value.scrollTop = messagesContainer.value.scrollHeight;
        }
    });
};

onMounted(() => {
    if (!name.value || name.value.length < 3) {
        router.push('/');
        return;
    }
    console.log(`Connecting to WebSocket server ${import.meta.env.VITE_BACKEND_URL}...`);
    const wsUrl = `${import.meta.env.VITE_BACKEND_URL}?userName=${encodeURIComponent(name.value)}${roomId.value ? `&roomId=${roomId.value}` : ''}`;
    ws.value = new WebSocket(wsUrl);

    ws.value.addEventListener('open', () => {
        isConnected.value = true;
        console.log('Connected to WebSocket server');
    });

    ws.value.addEventListener('message', async (event: MessageEvent) => {

        if (event.data instanceof Blob) {
            const rawData: Blob = event.data;
            const text = await rawData.text();
            const data = JSON.parse(text);

            messages.value.push({
                user: data.user,
                message: data.message,
                type: data.type,
                timestamp: new Date()
            });
            scrollToBottom();
            return;
        }

        const data = JSON.parse(event.data);
        roomId.value = data.roomId;
        window.history.replaceState(null, '', `/chat-room?roomId=${roomId.value}&name=${encodeURIComponent(name.value)}`);
    });

    ws.value.onclose = () => {
        isConnected.value = false;
        console.log('Disconnected from WebSocket server');
    };

    ws.value.onerror = (error) => {
        console.error('WebSocket error:', error);
    };
});

onUnmounted(() => {
    if (ws.value) {
        ws.value.close();
    }
});

const sendMessage = () => {
    if (newMessage.value.trim() && ws.value && isConnected.value) {
        ws.value.send(newMessage.value);
        newMessage.value = '';
    }
};

const handleKeyPress = (event: KeyboardEvent) => {
    if (event.key === 'Enter' && !event.shiftKey) {
        event.preventDefault();
        sendMessage();
    }
};

const getInviteLink = (roomId: string) => {
    if (roomId) {
        const baseUrl = window.location.origin + "/create-room";
        return `${baseUrl}?roomId=${roomId}`;
    }
    return '';
}
const copyInviteLink = (roomId: string) => {
    const inviteLink = getInviteLink(roomId);
    if (inviteLink) {
        try {
            navigator.clipboard.writeText(inviteLink);
        } catch (err) {
            console.error('Failed to copy invite link:', err);
        }
    }
};
</script>

<template>
    <div class="flex flex-col h-screen bg-linear-to-br from-blue-50 to-indigo-100">
        <!-- Header -->
        <div class="bg-white shadow-md px-6 py-4 border-b border-gray-200">
            <div class="max-w-6xl mx-auto flex justify-between items-center">
                <router-link to="/" class="mb-2 md:mb-0">
                    <h1 class="text-2xl font-bold text-gray-800"><v-icon name="io-chatbubbles"></v-icon> Chat Room</h1>
                    <div class="flex items-center gap-4 mt-1">
                        <p class="text-sm text-indigo-600">
                            <v-icon name="io-person"></v-icon>
                            <span class="font-semibold ">
                                {{ name }}
                            </span>
                        </p>
                        <div class="flex items-center gap-2">
                            <div :class="isConnected ? 'bg-green-500' : 'bg-red-500'"
                                class="w-2 h-2 rounded-full animate-pulse"></div>
                            <span :class="isConnected ? 'text-green-600' : 'text-red-600'"
                                class="text-sm hidden sm:block font-medium">
                                {{ isConnected ? 'Connected' : 'Disconnected' }}
                            </span>
                        </div>


                    </div>
                </router-link>
                <div class="flex flex-col md:flex-row items-center gap-4">

                    <button v-if="roomId" @click="copyInviteLink(roomId)"
                        class="cursor-pointer flex items-center flex-row bg-gray-50 px-3 py-2 gap-2 rounded-lg">
                        <span class="text-xs text-gray-500">
                            Copy Invite Link
                        </span>
                        <v-icon name="io-copy" class="text-gray-400"></v-icon>
                    </button>

                </div>
            </div>
        </div>

        <!-- Messages Container -->
        <div class="flex-1 overflow-hidden max-w-6xl w-full mx-auto px-6 py-4">
            <div ref="messagesContainer" class="h-full overflow-y-auto bg-white rounded-lg shadow-lg p-6 space-y-4">
                <div v-if="messages.length === 0" class="h-full flex items-center justify-center">
                    <div class="text-center">
                        <div class="text-6xl mb-4">💭</div>
                        <p class="text-gray-400 text-lg">No messages yet</p>
                        <p class="text-gray-300 text-sm">Start the conversation!</p>
                    </div>
                </div>

                <div v-for="(msg, index) in messages" :key="index">
                    <!-- System Messages (Join/Leave) -->
                    <div v-if="msg.type === 'JOIN_ROOM' || msg.type === 'LEAVE_ROOM'" class="flex justify-center my-3">
                        <div class="bg-gray-100 text-gray-600 text-sm px-4 py-2 rounded-full flex items-center gap-2">
                            <span v-if="msg.type === 'JOIN_ROOM'">👋</span>
                            <span v-else>👋</span>
                            <span>{{ msg.message }}</span>
                        </div>
                    </div>

                    <!-- Chat Messages -->
                    <div v-else :class="msg.user === name ? 'flex justify-end' : 'flex justify-start'">
                        <div :class="msg.user === name ? 'items-end' : 'items-start'" class="flex flex-col max-w-md">
                            <span class="text-xs font-medium mb-1 px-2"
                                :class="msg.user === name ? 'text-indigo-600' : 'text-gray-600'">
                                {{ msg.user }}
                            </span>
                            <div :class="msg.user === name
                                ? 'bg-linear-to-r from-indigo-500 to-indigo-600 text-white rounded-t-2xl rounded-bl-2xl'
                                : 'bg-gray-100 text-gray-800 rounded-t-2xl rounded-br-2xl'"
                                class="px-4 py-3 shadow-md wrap-break-word">
                                <p class="text-sm leading-relaxed">{{ msg.message }}</p>
                            </div>
                            <span class="text-xs text-gray-400 mt-1 px-2">
                                {{ msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) }}
                            </span>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        <!-- Input Container -->
        <div class="bg-white border-t border-gray-200 px-6 py-4 shadow-lg">
            <div class="max-w-6xl mx-auto">
                <div class="flex gap-3 items-end">
                    <div class="flex-1 relative">
                        <input v-model="newMessage" @keypress="handleKeyPress" type="text"
                            placeholder="Type your message..."
                            class="w-full border-2 border-gray-200 px-4 py-3 rounded-xl focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 transition-all disabled:bg-gray-50 disabled:cursor-not-allowed"
                            :disabled="!isConnected" />
                    </div>
                    <button @click="sendMessage"
                        class="bg-linear-to-r from-indigo-500 to-indigo-600 text-white px-8 py-3 rounded-xl font-medium hover:from-indigo-600 hover:to-indigo-700 disabled:from-gray-300 disabled:to-gray-400 disabled:cursor-not-allowed transition-all shadow-md hover:shadow-lg transform hover:scale-105 active:scale-95"
                        :disabled="!isConnected || !newMessage.trim()">
                        <v-icon name="io-send"></v-icon>
                    </button>
                </div>
            </div>
        </div>
    </div>
</template>