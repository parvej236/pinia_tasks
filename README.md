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

# Pinia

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



