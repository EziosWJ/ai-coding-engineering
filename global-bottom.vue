<script setup lang="ts">
import {onMounted,onBeforeUnmount} from 'vue'
import {useNav} from '@slidev/client'
const nav=useNav()
function handle(e:KeyboardEvent){
 if(e.ctrlKey||e.altKey||e.metaKey||e.repeat||/INPUT|TEXTAREA/.test((e.target as HTMLElement)?.tagName))return
 const key=e.key.toLowerCase()
 const n=nav.currentSlideNo.value
 if(key==='r')nav.go(n,0)
 if(key==='h')window.open('./guide.html','lecture-guide')
 if(key==='p'&&!nav.isPresenter.value)window.open(location.href.replace(/#\/\d+/,'#/presenter/'+n),'lecture-presenter')
}
onMounted(()=>window.addEventListener('keydown',handle))
onBeforeUnmount(()=>window.removeEventListener('keydown',handle))
</script>
<template><span hidden></span></template>
