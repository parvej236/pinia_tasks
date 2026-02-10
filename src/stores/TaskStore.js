import { defineStore } from "pinia";

export const useTaskStore = defineStore("taskStore", {
  state: () => ({
    tasks: [],
    name: "Pinia Tasks",
    isLoading: false,
  }),
  getters: {
    favs() {
      return this.tasks.filter((t) => t.isFav);
    },
    favCount() {
      return this.favs.reduce((p, c) => p + (c.isFav ? 1 : 0), 0);
    },
    totalCount: (state) => {
      return state.tasks.length;
    },
  },
  actions: {
    async getTasks() {
      this.isLoading = true;
      const res = await fetch("http://localhost:3000/tasks");
      const data = await res.json();
      this.tasks = data;
      this.isLoading = false;
    },
    async addTask(task) {
      this.tasks.push(task);

      const res = await fetch("http://localhost:3000/tasks", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(task),
      });

      if (res.error) {
        console.log("Error adding task:", res.error);
      }
    },
    async deleteTask(id) {
      this.tasks = this.tasks.filter((t) => t.id !== id);

      const res = await fetch(`http://localhost:3000/tasks/${id}`, {
        method: "DELETE",
      });

      if (res.error) {
        console.log("Error deleting task:", res.error);
      }
    },
    async toggleFav(id) {
      const task = this.tasks.find((t) => t.id === id);
      task.isFav = !task.isFav;

      const res = await fetch(`http://localhost:3000/tasks/${id}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ isFav: task.isFav }),
      });

      if (res.error) {
        console.log("Error updating task:", res.error);
      }
    },
  },
});
