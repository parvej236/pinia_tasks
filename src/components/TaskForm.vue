<script setup>
import { ref } from 'vue';
import { useTaskStore } from '../stores/TaskStore';

const taskStore = useTaskStore();
const newTask = ref('');

const handleSubmit = () => {
    if (newTask.value.trim()) {
        taskStore.addTask({
            title: newTask.value,
            isFav: false,
            id: Math.floor(Math.random() * 10000)
        })
        newTask.value = '';
    }
}


</script>

<template>
    <form @submit.prevent="handleSubmit" class="task-form">
        <input type="text" placeholder="I need to..." v-model="newTask" />
        <button class="add-btn">Add Task</button>
    </form>
</template>

<style scoped>
.task-form {
    display: flex;
    gap: 10px;
    margin-bottom: 20px;
}

.task-form input {
    flex: 1;
    padding: 10px;
    font-size: 16px;
}

.add-btn {
    padding: 10px 20px;
    font-size: 16px;
    background-color: #42b983;
    color: white;
    border: none;
    cursor: pointer;
}

.add-btn:hover {
    background-color: #369870;
}

</style>