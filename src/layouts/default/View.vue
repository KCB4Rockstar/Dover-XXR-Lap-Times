<template>
  <v-main>
    <v-app-bar density="compact" v-if="utils.isMobile()" class="d-flex justify-end" :elevation="1">
      <span>
        <v-app-bar-title style="cursor: pointer" @click="$router.push('/')" class="py-5 pl-5">{{getTitle}}</v-app-bar-title>
      </span>
      <template v-slot:append>
        <v-btn color="primary" @click="toggleDarkMode" class="mr-2" icon="mdi-brightness-4"/>
      </template>
    </v-app-bar>
    <v-app-bar v-else class="d-flex justify-end" :elevation="1">
      <span>
        <v-app-bar-title style="cursor: pointer" @click="$router.push('/')" class="py-5 pl-5">{{getTitle}}</v-app-bar-title>
      </span>
      <template v-slot:append>
        <v-btn v-if="shown" @click="installPWA" variant="tonal" class="mr-2">Install</v-btn>
        <v-icon class="mr-2">mdi-brightness-4</v-icon>
        <v-switch class="mr-5 pt-5" v-model="$store.state.darkMode" color="primary" />
      </template>
    </v-app-bar>

    <router-view style="padding-bottom: 50px;" />

    <v-footer @click="fellaDialog.isOpen=true" style="cursor: pointer; max-height: 50px; position: fixed; bottom: 0; width: 100%;" class="bg-indigo-lighten-1">
      <v-row justify="center" no-gutters>
        <v-col class="d-flex flex-row justify-space-between text-center" cols="12">
          <span><strong>Made by fella_guy</strong></span>
          <span>Click here for more information</span>
        </v-col>
      </v-row>
    </v-footer>

    <v-dialog v-model="fellaDialog.isOpen" width="800">
      <v-card>
        <v-card-title class="text-center">Check out my stuff!</v-card-title>
        <v-card-text class="d-flex flex-column justify-space-around align-center">
          <v-card-text @click="openLink('https://discordapp.com/users/175571180328189952')" class="elevation-5 my-2 d-flex flex-row justify-space-between align-center" :style="`${utils.isMobile()?'width: 75%;':'width: 30%;'} cursor: pointer;`">
            <span>
              <v-img :width="50" :src="discord"/>
            </span>
            <v-chip color="info">@fella_guy</v-chip>
          </v-card-text>
          <v-card-text @click="openLink('https://youtube.com/fellaguy')" class="elevation-5 my-2 d-flex flex-row justify-space-between align-center" :style="`${utils.isMobile()?'width: 75%;':'width: 30%;'} cursor: pointer;`">
            <span>
              <v-img :width="50" :src="youtube"/>
            </span>
            <v-chip color="info">fella_guy</v-chip>
          </v-card-text>
          <v-card-text @click="openLink('https://steamcommunity.com/id/fellaguy/')" class="elevation-5 my-2 d-flex flex-row justify-space-between align-center" :style="`${utils.isMobile()?'width: 75%;':'width: 30%;'} cursor: pointer;`">
            <span>
              <v-img :width="50" :src="steam"/>
            </span>
            <v-chip color="info">fella_guy</v-chip>
          </v-card-text>
          <v-card-text @click="openLink('https://www.twitch.tv/fella_guy')" class="elevation-5 my-2 d-flex flex-row justify-space-between align-center" :style="`${utils.isMobile()?'width: 75%;':'width: 30%;'} cursor: pointer;`">
            <span>
              <v-img :width="50" :src="twitch"/>
            </span>
            <v-chip color="info">fella_guy</v-chip>
          </v-card-text>
          <v-card-text class="elevation-5 my-2 d-flex flex-row justify-space-between align-center" :style="`${utils.isMobile()?'width: 75%;':'width: 30%;'}`">
            <span>
              <v-img :width="50" :src="epic"/>
            </span>
            <v-chip color="info">fella_guyYT</v-chip>
          </v-card-text>
        </v-card-text>
      </v-card>
    </v-dialog>

    <v-snackbar style="position: absolute;" :timeout="getSnack.timeout" :color="getSnack.color" v-model="getSnack.isOpen">
      <span :style="getSnack.textColor?`color: ${getSnack.textColor}`:''"><v-icon class="pl-2 pr-5" v-if="getSnack.icon" :icon="getSnack.icon"/></span><span :style="getSnack.textColor?`color: ${getSnack.textColor}`:''">{{getSnack.text}}</span>
      <template v-slot:actions>
        <v-btn
          :style="getSnack.textColor?`color: ${getSnack.textColor}`:''"
          variant="text"
          @click="snack({isOpen: false})"
          icon="mdi-close"
        />
      </template>
    </v-snackbar>
  </v-main>
</template>

<script>

import {mapGetters, mapMutations} from "vuex";
import utils from "@/plugins/utils";
import yt from "@/assets/youtube.png";
import discord from "@/assets/discord.png";
import epic from "@/assets/epic.png";
import steam from "@/assets/steam.png";
import twitch from "@/assets/twitch.png";

export default {
  data() {
    return {
      youtube: yt,
      discord: discord,
      epic: epic,
      steam: steam,
      twitch: twitch,

      shown: false,
      installEvent: null,

      fellaDialog: {
        isOpen: false
      }
    }
  },
  beforeMount() {
    window.addEventListener('beforeinstallprompt', (e) => {
      e.preventDefault()
      this.installEvent = e
      this.shown = true
    })
  },
  computed: {
    utils() {
      return utils
    },
    ...mapGetters(["getTitle", "getSnack"])
  },
  methods: {
    ...mapMutations(["toggleDarkMode", "snack"]),
    installPWA() {
      this.installEvent.prompt()
      this.installEvent.userChoice.then((choice) => {
        if (choice.outcome === 'accepted') {
          this.snack({text: "Thank you for installing!"})
        }
      })
    },
    dismissPrompt() {
      this.shown = false
    },
    openLink(url){
      window.open(url, '_blank');
    }
  }
}
</script>
