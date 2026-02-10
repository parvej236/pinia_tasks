<script setup>
import { ref } from 'vue';
import { useTaskStore } from './stores/TaskStore';
import TaskDetails from './components/TaskDetails.vue';
import TaskForm from './components/TaskForm.vue';
import { storeToRefs } from 'pinia';

const taskStore = useTaskStore();
const { name, tasks, isLoading, totalCount, favCount } = storeToRefs(taskStore);
taskStore.getTasks();

const filter = ref('all');
</script>

<template>
    <!-- header -->
    <header>
        <img src="./assets/logo.svg" alt="Logo">
        <h1>{{ name }}</h1>
    </header>

    <main>
        <!-- new task form -->
        <div class="new-task-form">
            <TaskForm />
        </div>

        <!-- filter nav -->
        <nav class="filter">
            <button @click="filter = 'all'">All Tasks</button>
            <button @click="filter = 'favs'">Fav Tasks</button>
        </nav>

        <!-- loading indicator -->
        <div v-if="isLoading" class="loading">
            <p>Loading tasks...</p>
        </div>

        <!-- task list -->
        <div class="task-list" v-if="filter === 'all'">
            <p>You have {{ totalCount }} tasks left to do</p>
            <div v-for="task in tasks">
                <TaskDetails :task="task" />
            </div>
        </div>
        <div class="task-list" v-if="filter === 'favs'">
            <p>You have {{ favCount }} favorite tasks left to do</p>
            <div v-for="task in taskStore.favs">
                <TaskDetails :task="task" />
            </div>
        </div>

        <button @click="taskStore.$reset" class="reset">Reset Tasks</button>
    </main>

</template>

<style scoped>
main {
    max-width: 640px;
    margin: 20px auto;
    padding: 0 20px;
}

.filter {
    display: flex;
    gap: 10px;
    margin-bottom: 20px;
}

.filter button {
    padding: 10px 20px;
    font-size: 16px;
    background-color: #fafd33;
    color: #333;
    border: 1px solid #3c3e3d;
    cursor: pointer;
}

.filter button:hover {
    background-color: #cfca39;
}

.loading {
    text-align: center;
    font-size: 18px;
    color: #888;
}

.reset {
    margin-top: 20px;
    padding: 10px 20px;
    font-size: 16px;
    background-color: #e74c3c;
    color: white;
    border: none;
    cursor: pointer;
}
</style>
