# pinia-tasks
A project of task management to learn pinia with vue.js
1. Add task
2. Show all tasks
3. Delete task
4. Add forite
5. Show favourite tasks
6. Reset State of Pinia Store

### Run Project
```sh
npm install
npm run dev
```

## Run Backend (json server)
```
json-server -w /data/db.json
```

## Screenshots

![Project Screenshot](src/assets/project_sc.png)

## What I Learned from This Repository

From this project, I gained practical experience using **Pinia** for state management in a Vue.js application. I learned how to create and structure Pinia stores, manage global state, and share data across multiple components efficiently.

I implemented core store concepts such as **state**, **actions**, and **getters (computed values)** while handling real-world features like adding, deleting, and favoriting tasks. This project also helped me understand how to **reset store state**, keep the UI reactive, and synchronize frontend state with a backend using **JSON Server**.

Overall, this repository strengthened my understanding of **scalable state management**, clean project structure, and best practices for using Pinia with **Vue 3 and the Composition API**.


# What is Pinia?

**Pinia** is the official state management library for **Vue.js**.  
It is used to manage and share application state between multiple components in a simple and efficient way.

Pinia provides a **central store** where data, actions, and computed values are stored and can be accessed globally.  
It is the recommended replacement for **Vuex** and works seamlessly with **Vue 3** and the **Composition API**.

## Key Features

- Centralized state management  
- Reactive and predictable data flow  
- Simple and clean API  
- Modular store structure  
- DevTools and TypeScript support  

## Need of Pinia

Pinia is needed when an application grows large and components need to share data without complex prop passing or duplicated logic.



