# live-chat

This template should help get you started developing with Vue 3 in Vite.


### vue3项目创建
需要node.js环境，然后执行下面sh代码，即可创建
```sh
npm create vue@latest
```

### 项目结构
一个 Vue 3 项目通常包含以下文件和文件夹：
```
my-vue-app/
├── node_modules/       # 项目依赖的第三方库
├── public/             # 静态资源文件夹
├── src/                # 项目源代码
│   ├── assets/         # 静态资源（如图片、字体等）
│   ├── components/     # 可复用的 Vue 组件
|   ├── router/         # 路由配置
│   ├── views/          # 页面级组件
│   ├── App.vue         # 根组件
│   ├── main.js         # 项目入口文件
│   └── ...             # 其他配置和资源
├── index.html          # 应用的 HTML 模板
├── package.json        # 项目配置和依赖管理
├── package-lock.json   # 依赖的精确版本锁定文件
├── vite.config.js      # Vite 配置文件
└── README.md           # 项目说明文档

```

### 核心文件解析
#### index.html 
index.html是Vue应用的HTML模板文件。
Vue 会将应用挂载到第10行
``` HTML
1 <!DOCTYPE html>
2 <html lang="en">
3   <head>
4     <meta charset="UTF-8" />
5     <link rel="icon" href="/favicon.ico" />
6     <meta name="viewport" content="width=device-width, initial-scale=1.0" />
7     <title>Vite App</title>
8   </head>
9   <body>
10     <div id="app"></div>
11     <script type="module" src="/src/main.js"></script>
12   </body>
13 </html>
```

#### src/main.js
src/main.js 是 Vue 应用的入口文件。

src/main.js 负责创建 Vue 应用实例，并将根组件（通常是 App.vue）挂载到 index.html 中的 div#app 中。
``` js
import { createApp } from 'vue'
import App from './App.vue'
import router from './router'

import './assets/main.css'

const app = createApp(App)

app.use(router)

app.mount('#app')
```

#### src/App.vue
src/App.vue 是 Vue 应用的根组件。
src/App.vue 通常包含应用的主要布局和路由视图。
``` html
<script setup>
import { RouterLink, RouterView } from 'vue-router'
import HelloWorld from './components/HelloWorld.vue'
</script>

<template>
  <header>
    <img alt="Vue logo" class="logo" src="@/assets/logo.svg" width="125" height="125" />

    <div class="wrapper">
      <HelloWorld msg="You did it!" />
      <nav>
        <RouterLink to="/">Home</RouterLink>
        <RouterLink to="/about">About</RouterLink>
      </nav>
    </div>
  </header>

  <RouterView />
</template>
```
#### src/router/index.js
src/router/index.js 是 Vue Router 的配置文件，用于定义路由。
``` js
import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView
    },
    {
      path: '/about',
      name: 'about',
      component: () => import('../views/AboutView.vue')
    }
  ]
})
export default router
```

### Vue 组件的基本结构
**Vue 组件是 Vue 应用的核心构建块。
一个组件通常包含以下部分：
单文件组件（.vue 文件）
一个 .vue 文件包含三个部分：**
``` js
<template>、<script> 和 <style>。
```
1. 模板（template）
使用 HTML 和 Vue 模板语法定义组件的 UI。支持插值（{{ }}）、指令（如 v-if、v-for）和事件绑定（如 @click）。

2. 脚本（script）
定义组件的逻辑，包括数据、方法、生命周期钩子等。使用 export default 导出组件选项。

3. 样式（style）
定义组件的样式。使用 scoped 属性可以将样式限制在当前组件内。