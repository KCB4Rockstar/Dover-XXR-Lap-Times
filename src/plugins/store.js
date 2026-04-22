// Store
import { createStore } from 'vuex'

// Create a new store instance.
const store = createStore({
  state () {
    return {
      darkMode: true,
      defaultTitle: 'Dover Radical Time Trials',
      navTitle: 'Dover Radical Time Trials',

      snack: {
        text: "",
        icon: "",
        color: "primary",
        isOpen: false,
        timeout: 4000
      }
    }
  },
  getters: {
    getTitle(state){
      return state.navTitle
    },
    getDarkMode(state){
      return state.darkMode
    },
    getSnack(state){
      return state.snack
    }
  },
  mutations: {
    setDarkMode(state, data){
      state.darkMode = data;
    },
    toggleDarkMode(state){
      state.darkMode = !state.darkMode;
    },
    snack(state, data){
      if(state.snack.isOpen){
        state.snack.isOpen = false;
        setTimeout(()=>{}, 1000)
      }
      state.snack = {isOpen: true, text: '', color: state.snack.color||'primary', icon: "", timeout: 4000, ...data}
    }
  }
})

export default store;
