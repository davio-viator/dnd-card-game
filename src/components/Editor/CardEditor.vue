<script setup lang="ts">

</script>

<script type="module" lang="ts">

  export default {
    
    emits:['imgSrc','name','rank','keywords','ecology','strength','weakness','monsterAc','monsterHP','monsterToHit','monsterDMG','monsterReach',],

    props:{
      base:String
    },

    data(){
      return{
        fileName:''
      }
    },

    methods:{
      uploadImage(e:any){
        if(e.target.value.includes('http')) this.$emit('imgSrc',e.target.value)
        else if(e.target.files){
          this.fileName = e.target.files[0].name
          let reader = new FileReader();
          reader.onload = (event:any)=>{
            this.$emit('imgSrc',event.target.result)
          }
          reader.readAsDataURL(e.target.files[0]) 
        }
      },
      handleInputChange(e:any){
        let inputName = e.target.name;
        let inputValue = e.target.value;
        if(inputName === 'monsterAc') {
          inputValue = parseInt(inputValue)
        }
        this.$emit(inputName,inputValue);
      },
      createOptions(){
        let size = 30
        let crArray: string[] = [' ', '0', '1/4', '1/2']
        let count = 1
        while(count <= 30) {
          crArray.push(count.toString())
          count++
        }
        console.log(crArray)
        return crArray;
      }
    },

    computed:{

    },

    mounted(){

    }


  }

</script>

<template>
  <div class="container">
    <label for="name">Monster's name</label>
    <input @keyup="handleInputChange" type="text" placeholder="Giant Wolf Spider" name="name" id="">

    <label for="rank">Monster's rank</label>
    <select @keyup="handleInputChange" @change="handleInputChange" name="rank" id="rank">
      <option v-for="cr in createOptions()" :key="cr" :value="cr">
        {{ cr }}
      </option>
    </select>

    <label for="monsterAc">Monster's AC</label>
    <input @keyup="handleInputChange" type="text" placeholder="10" name="monsterAc" id="">

    <label for="monsterHP">Monster's HP</label>
    <input @keyup="handleInputChange" type="text" placeholder="10 (2d10)" name="monsterHP" id="">

    <label for="monsterToHit">Monster's to hit</label>
    <input @keyup="handleInputChange" type="text" placeholder="+2" name="monsterToHit" id="">

    <label for="monsterDMG">Monster's Damage</label>
    <input @keyup="handleInputChange" type="text" placeholder="1d6" name="monsterDMG" id="">

    <label for="monsterReach">Monster's Reach </label>
    <input @keyup="handleInputChange" type="text" placeholder="5ft" name="monsterReach" id="">

    <label for="keyword">Monster's keywords</label>
    <input @keyup="handleInputChange" type="text" placeholder="Undead,Magic user,Humanoid" name="keywords" id="">

    <!-- <label for="ecology">Monster's history/description</label>
    <textarea @keyup="handleInputChange" type="text" placeholder="This monster resign in a abandonned tower guarded by her a dragon and her followers." name="ecology" id=""></textarea>

    <label for="strength">Monster's strength</label>
    <textarea @keyup="handleInputChange" type="text" name="strength" id="" placeholder="Owner of the run of death, Lunar magic"></textarea>

    <label for="weakness">Monster's weakness</label>
    <textarea @keyup="handleInputChange" type="text" name="weakness" id="" placeholder="Holy magic, other stuff"></textarea> -->

    <label for="link">Image's link</label>
    <input @touch.passive="uploadImage" @keyup="uploadImage" type="text" name="link" id="" placeholder="http://image.com">

    
      <label>Upload your own image</label>
      <label @change="uploadImage"  for="file">
        <span class="button">Upload image</span>
        <span class="upload-text">{{fileName || "No file chosen"}}</span>
        <input type="file" accept=".png,;apng,.jpeg,.jpg,.webp,.gif" multiple=false class="file-upload" name="file" id="file">
      </label>
  </div>
</template>

<style scoped>
  .container{
    display: flex;
    flex-direction: column !important;
    width: 25rem;
  }
  label{
    font-size: 26px;
    font-weight:500;
    margin-top: 0.5rem;
  }
  input{
    height: 2rem;
    font-size: 26px;
  }
  select{
    height: 2rem;
    font-size: 26px;
  }
  option{
    height: 2rem;
    font-size: 20px;
  }
  .file-upload{
    display: none;
  }
  .button {
    height: 1rem;
    display: inline-block;
    display: inline;
    width: 4.5rem;
    padding: 12px 18px;
    cursor: pointer;
    border: 1px solid #000;
    border-width: 1px 0 1px 1px;
    border-radius: 0.375rem 0 0 0.375rem;
    background-color: #b8b8b8;
    font-size: 14px;
    font-weight: bold;
    color: #fff;
  }
  .upload-text{
    height: calc(1rem - 1px) ;
    display: inline-block;
    padding: 12px 0;
    font-size: 14px;
    width: calc(100% - 8.6rem);
    color: black;
    border: 1px solid #000;
    border-width: 1px 1px 1px 0;
    padding-left: 5px;
    background-color: white;
    border-radius: 0 0.375rem 0.375rem 0;
  }
</style>