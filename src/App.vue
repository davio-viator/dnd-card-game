<script setup lang="ts">
import { ref, reactive } from 'vue';
import { RouterView } from 'vue-router';
import Footer from './components/Footer.vue';
import Header from './components/Header.vue';
</script>

<script type="module" lang="ts">

  export default {
    data() {
      return {
        links:[
          {name:'Cards',url:'/',routeName:'cards'}, 
          {name:'card creator',url:'/create-card',routeName:'card creator'},
          {name:'Characters',url:'/characters',routeName:'characters list'},
        ],
        DefaultUser: ref('https://yt3.ggpht.com/LKb6MttczQ8Re0LVZihlN3137nXj8Pb7KmEtEp7pD1pABfr3MPNs7_WmnUgXQXNxkxgZ79GOS5I=s88-c-k-c0x00ffffff-no-rj'),

      }
    },

    computed: {
      linksArray() {
        for (let i = 0; i < this.links.length; i++) {
            if(this.links[i]?.name === 'Logout'){
              this.links.splice(i,1)
              i--
            }            
          }

          this.links.push(
            {name:'Login',url:'/login',routeName:'login-view'},
            {name:'Registration',url:'/registration',routeName:'registration-view'},
          )
          return this.links
      }
    }
  }


</script>
<template>
  <!-- <h1>You did it!</h1>
  <p>
    Visit <a href="https://vuejs.org/" target="_blank" rel="noopener">vuejs.org</a> to read the
    documentation
  </p> -->
  <Header
    firstname="david" 
    lastname="victor" 
    username="chainsaw" 
    :iconSrc="DefaultUser"
    :urls=linksArray>
  </Header>
  
  <RouterView/>

  <Footer/>
</template>

<style scoped></style>
