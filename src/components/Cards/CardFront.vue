<script lang="ts">

  import type { MonsterStats } from '@/Types';  
  import type { PropType } from 'vue';

  export default {
    
    props:{
      name:String,
      rank:String,
      imgSrc:String,
      keywords:{
        type:Array<String>,
        default:[]
      },
      monsterStats:{
        type: Object as PropType<MonsterStats>,
      }
    },

    data(){
      return{

      }
    },

    methods:{

    },

    computed:{
      imageUrl(){
        // return this.imgSrc?this.imgSrc:"https://www.aidedd.org/dnd/images/goblin.jpg"
        return this.imgSrc?this.imgSrc:"https://abrakadabra.fun/uploads/posts/2022-03/1646799081_4-abrakadabra-fun-p-gigantskii-pauk-dnd-7.jpg"
        // return this.imgSrc?this.imgSrc:"https://cdn.discordapp.com/attachments/321941760911736833/1024787851688288316/telecharge_4.gif"
      },
    },

    mounted(){
      // console.log(this.keywords)
    }


  }

</script>

<template>
  <div class="container">
    <div class="header">
      <span class="card-text">{{name || "Card's name"}}</span>
      <span class="card-text">{{rank || "Card's rank"}}</span>
    </div>
    <div class="statsLine">
      <div class="statElem">
        <div class="statTitle">AC</div>
        <div>{{ monsterStats?.ac || 10}}</div>
      </div>
      <div class="statElem">
        <div class="statTitle">Health</div>
        <div>{{ monsterStats?.hp || '10 (2d10)' }}</div>
      </div>
      <div class="statElem">
        <div class="statTitle">To Hit</div>
        <div>{{ monsterStats?.to_hit || '+2' }}</div>
      </div>
      <div class="statElem">
        <div class="statTitle">DMG</div>
        <div> {{ monsterStats?.dmg || '1d6' }}</div>
      </div>
      <div class="statElem">
        <div class="statTitle">Reach</div>
        <div> {{ monsterStats?.reach || '5ft' }}</div>
      </div>
    </div>
    <!--<div class="content">-->
      <img class="card-image" :src=imageUrl alt="card's image">
    <!--</div>-->
    <div class="bubble">
      <div>toughness: <span></span></div>
    </div>
    <div class="footer">
      <ul class="footer-ul">
        <li class="card-text footer-text" v-if="(keywords.length>=1 && keywords[0]!=='')" v-for="keyword in keywords">{{keyword}}</li>
        <li v-else class="card-text footer-text">Card's attribute</li>
      </ul>
    </div>
  </div>
</template>

<style scoped>
  .container{
    min-width: 15rem;
    max-width: 25rem;
    display: flex;
    flex-direction: column !important;
  }
  .header{
    text-transform: capitalize;
    min-width: 15rem;
    max-width: 25rem;
    height: 2.5rem;
    background-color: black;
    border-radius: 5px 5px 0 0;
    display: grid;
    gap: 5px;
    grid-template-columns: 10fr 1fr;
    justify-content:space-between;
    padding: 4px 15px;
    font-size: 28px;
  }

  .statsLine {
    display: grid;
    grid-template-columns: 2fr 4fr 2fr 2fr 2fr;
    height: 3rem;
    background-color: white;
    border: 5px solid black;
    border-width: 5px 5px 2px 5px;
    border-radius: 0 0 0 0;
  }

  .statElem {
    text-align: center;
    font-size: 20px;
    border: 1px solid black;
    border-width: 1px 1px 2px 1px;
  }

  .statElem:first-child {
    border: 1px solid black;
    border-width: 1px 1px 2px 0px;
  }

  .statElem:last-child {
    border: 1px solid black;
    border-width: 1px 0px 2px 0px;
  }

  .statTitle {
    /* text-align: center; */
    font-weight: bold;
  }

  .card-text{
    color:white;
    margin-top: auto;
    margin-bottom: auto;
  }

  .content{
    min-width: 15rem;
    max-width: 25rem;
  }
  .card-image{
    object-fit: fill;
    width: calc(25rem - 10px);
    height:25.5rem;
    border-style: solid;
    border-width: 0px 5px;
    border-color: black;
  }

  .bubble{
    display: none;
  }
  .footer{
    min-width: 15rem;
    max-width: 25rem;
    height: 4.5rem;
    border-radius: 0 0 5px 5px;
    background-color: black;
    display: flex;
    justify-content:space-evenly;
    padding: 5px;
    overflow-x: hidden;
    overflow-y: auto;
    text-align: center;
  }
  .footer-ul{
    list-style: none;
    padding-inline-start: 0px;
    margin: 0;
  }
  .footer-text{
    /* text-transform: capitalize; */
    display: inline-block;
    font-size: 25px;
    margin: 5px 8px;
  }
  .footer::-webkit-scrollbar {
  width: 3px;
  }
  .footer::-webkit-scrollbar-track{
    background-color: maroon;
    background-color: black;
  }
  .footer::-webkit-scrollbar-thumb {
  background-color: white;    /* color of the scroll thumb */
  border-radius: 0.375rem;       /* roundness of the scroll thumb */
  border: 3px solid rgba(223, 174, 85, 0.425);  /* creates padding around scroll thumb */
}
</style>