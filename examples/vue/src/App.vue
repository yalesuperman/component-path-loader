<template>
  <div>
    <h1>APP Components</h1>
    <HelloWorld msg="Hello world"/>
    <p>打开f12，可以看到组件上面会自动添加组件的相对路径</p>
    <img src="/WX20250830-095207.png" alt="">
  </div>
</template>

<script>
import HelloWorld from './components/HelloWorld.vue'

export default {
  name: 'App',
  components: {
    HelloWorld
  }
}
</script>

<style>
#app {
  font-family: Avenir, Helvetica, Arial, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  text-align: center;
  color: #2c3e50;
  margin-top: 60px;
}
</style>
