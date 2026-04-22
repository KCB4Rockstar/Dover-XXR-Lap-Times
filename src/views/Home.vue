<template>
  <v-container>
    <v-row>
      <v-col>
        <v-img style="margin: 0 auto;" :src="raceway" alt="Raceway" width="500"/>
      </v-col>
    </v-row>
    <v-row>
      <v-col class="d-flex justify-center">
        <v-card width="500">
          <v-card-text class="d-flex flex-column text-center">
            <span>Hello, welcome to the Dover Radical Time Trial Leaderboard.</span>
            <span>Go in singleplayer and take your best valid time and drop it in.</span>
            <span class="mt-2 font-weight-bold">Rules</span>
            <span>Please put representative times.</span>
            <span>Good luck, have fun!</span>
            <span class="font-italic">-Jayden Harrison</span>
            <span>Any issues or changes to times, report it to Jayden.</span>
          </v-card-text>
        </v-card>
      </v-col>
    </v-row>
    <v-row>
      <v-col class="d-flex justify-center">
        <v-btn color="info" @click="openNewTimeDialog">Add New Time</v-btn>
      </v-col>
    </v-row>
    <v-row>
      <v-col class="d-flex justify-center text-center">
        <v-table>
          <thead>
          <tr>
            <template v-for="(header, h) of headers" :key="h">
              <th @click="sortBy(header.key)" :class="`${header.key==='time'?'text-right':'text-center'} cursor`">
                <span :class="header.class" :style="header.style">{{header.title}}</span>
                <v-icon v-if="currentSort===header.key" :icon="currentOrder?'mdi-arrow-down-thin':'mdi-arrow-up-thin'"/>
              </th>
              <th>Key</th>
            </template>
          </tr>
          </thead>
          <tbody>
            <tr
              v-for="(record, r) in records"
              :key="r"
            >
              <td class="text-center">{{ record.driver }}</td>
              <td class="text-center">{{ record.country }}</td>
              <td class="text-right">{{ record.time }}</td>
              <td>{{ record.id }}</td>
            </tr>
          </tbody>
        </v-table>
      </v-col>
    </v-row>

    <v-dialog v-model="newTimeDialog.isOpen" width="600">
      <v-card>
        <v-card-title>Add New Time</v-card-title>
        <v-card-text>
          <v-text-field v-model="newTimeDialog.data.driver" label="Driver"/>
          <v-autocomplete item-value="country" :items="countries" item-title="country" v-model="newTimeDialog.data.country" label="Country"/>
          <span class="d-flex flex-row justify-space-around">
            <v-text-field persistent-hint hint="0-99" v-model.number="newTimeDialog.data.time.m" label="Minutes" type="number"/>
            <v-text-field persistent-hint hint="0-99" v-model.number="newTimeDialog.data.time.s" label="Seconds" type="number"/>
            <v-text-field persistent-hint hint="0-999" v-model.number="newTimeDialog.data.time.ms" label="Milliseconds" type="number"/>
          </span>
        </v-card-text>
        <v-card-actions class="pl-4">
          <v-btn color="error" @click="closeNewTimeDialog">Cancel</v-btn>
          <v-btn color="success" :disabled="!isValidForm" :loading="newTimeDialog.loading" @click="addNewTime">Add</v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>

  </v-container>
</template>
<style>
.cursor{
  cursor: pointer;
}
td, td{
  width: 250px;
}
</style>
<script>
import { collection, setDoc, doc, updateDoc, onSnapshot, query } from "firebase/firestore"
import "@/assets/global.css"
import {db, auth} from "../plugins/firebase"
import {mapMutations} from "vuex";
import utils from "@/plugins/utils";
import raceway from "@/assets/raceway.jpg"
export default {
  data: () => ({
    utils: utils,
    raceway: raceway,

    headers: [
      {title: "Driver", key: "driver", class: "", style: ""},
      {title: "Country", key: "country", class: "", style: ""},
      {title: "Lap Time", key: "time", class: "", style: ""},
    ],
    records: [],
    users: [],

    countries: [{country:"Afghanistan"},
      {country:"Albania"},
      {country:"Algeria"},
      {country:"American Samoa"},
      {country:"Andorra"},
      {country:"Angola"},
      {country:"Anguilla"},
      {country:"Antarctica"},
      {country:"Antigua and Barbuda"},
      {country:"Argentina"},
      {country:"Armenia"},
      {country:"Aruba"},
      {country:"Australia"},
      {country:"Austria"},
      {country:"Azerbaijan"},
      {country:"Bahamas"},
      {country:"Bahrain"},
      {country:"Bangladesh"},
      {country:"Barbados"},
      {country:"Belarus"},
      {country:"Belgium"},
      {country:"Belize"},
      {country:"Benin"},
      {country:"Bermuda"},
      {country:"Bhutan"},
      {country:"Bolivia"},
      {country:"Bosnia and Herzegovina"},
      {country:"Botswana"},
      {country:"Brazil"},
      {country:"British Indian Ocean Territory"},
      {country:"British Virgin Islands"},
      {country:"Brunei"},
      {country:"Bulgaria"},
      {country:"Burkina Faso"},
      {country:"Burundi"},
      {country:"Cambodia"},
      {country:"Cameroon"},
      {country:"Canada"},
      {country:"Cape Verde"},
      {country:"Cayman Islands"},
      {country:"Central African Republic"},
      {country:"Chad"},
      {country:"Chile"},
      {country:"China"},
      {country:"Christmas Island"},
      {country:"Cocos Islands"},
      {country:"Colombia"},
      {country:"Comoros"},
      {country:"Cook Islands"},
      {country:"Costa Rica"},
      {country:"Croatia"},
      {country:"Cuba"},
      {country:"Curacao"},
      {country:"Cyprus"},
      {country:"Czech Republic"},
      {country:"Democratic Republic of the Congo"},
      {country:"Denmark"},
      {country:"Djibouti"},
      {country:"Dominica"},
      {country:"Dominican Republic"},
      {country:"East Timor"},
      {country:"Ecuador"},
      {country:"Egypt"},
      {country:"El Salvador"},
      {country:"Equatorial Guinea"},
      {country:"Eritrea"},
      {country:"Estonia"},
      {country:"Ethiopia"},
      {country:"Falkland Islands"},
      {country:"Faroe Islands"},
      {country:"Fiji"},
      {country:"Finland"},
      {country:"France"},
      {country:"French Polynesia"},
      {country:"Gabon"},
      {country:"Gambia"},
      {country:"Georgia"},
      {country:"Germany"},
      {country:"Ghana"},
      {country:"Gibraltar"},
      {country:"Greece"},
      {country:"Greenland"},
      {country:"Grenada"},
      {country:"Guam"},
      {country:"Guatemala"},
      {country:"Guernsey"},
      {country:"Guinea"},
      {country:"Guinea-Bissau"},
      {country:"Guyana"},
      {country:"Haiti"},
      {country:"Honduras"},
      {country:"Hong Kong"},
      {country:"Hungary"},
      {country:"Iceland"},
      {country:"India"},
      {country:"Indonesia"},
      {country:"Iran"},
      {country:"Iraq"},
      {country:"Ireland"},
      {country:"Isle of Man"},
      {country:"Israel"},
      {country:"Italy"},
      {country:"Ivory Coast"},
      {country:"Jamaica"},
      {country:"Japan"},
      {country:"Jersey"},
      {country:"Jordan"},
      {country:"Kazakhstan"},
      {country:"Kenya"},
      {country:"Kiribati"},
      {country:"Kosovo"},
      {country:"Kuwait"},
      {country:"Kyrgyzstan"},
      {country:"Laos"},
      {country:"Latvia"},
      {country:"Lebanon"},
      {country:"Lesotho"},
      {country:"Liberia"},
      {country:"Libya"},
      {country:"Liechtenstein"},
      {country:"Lithuania"},
      {country:"Luxembourg"},
      {country:"Macao"},
      {country:"Macedonia"},
      {country:"Madagascar"},
      {country:"Malawi"},
      {country:"Malaysia"},
      {country:"Maldives"},
      {country:"Mali"},
      {country:"Malta"},
      {country:"Marshall Islands"},
      {country:"Mauritania"},
      {country:"Mauritius"},
      {country:"Mayotte"},
      {country:"Mexico"},
      {country:"Micronesia"},
      {country:"Moldova"},
      {country:"Monaco"},
      {country:"Mongolia"},
      {country:"Montenegro"},
      {country:"Montserrat"},
      {country:"Morocco"},
      {country:"Mozambique"},
      {country:"Myanmar"},
      {country:"Namibia"},
      {country:"Nauru"},
      {country:"Nepal"},
      {country:"Netherlands"},
      {country:"Netherlands Antilles"},
      {country:"New Caledonia"},
      {country:"New Zealand"},
      {country:"Nicaragua"},
      {country:"Niger"},
      {country:"Nigeria"},
      {country:"Niue"},
      {country:"North Korea"},
      {country:"Northern Mariana Islands"},
      {country:"Norway"},
      {country:"Oman"},
      {country:"Pakistan"},
      {country:"Palau"},
      {country:"Palestine"},
      {country:"Panama"},
      {country:"Papua New Guinea"},
      {country:"Paraguay"},
      {country:"Peru"},
      {country:"Philippines"},
      {country:"Pitcairn"},
      {country:"Poland"},
      {country:"Portugal"},
      {country:"Puerto Rico"},
      {country:"Qatar"},
      {country:"Republic of the Congo"},
      {country:"Reunion"},
      {country:"Romania"},
      {country:"Russia"},
      {country:"Rwanda"},
      {country:"Saint Barthelemy"},
      {country:"Saint Helena"},
      {country:"Saint Kitts and Nevis"},
      {country:"Saint Lucia"},
      {country:"Saint Martin"},
      {country:"Saint Pierre and Miquelon"},
      {country:"Saint Vincent and the Grenadines"},
      {country:"Samoa"},
      {country:"San Marino"},
      {country:"Sao Tome and Principe"},
      {country:"Saudi Arabia"},
      {country:"Senegal"},
      {country:"Serbia"},
      {country:"Seychelles"},
      {country:"Sierra Leone"},
      {country:"Singapore"},
      {country:"Sint Maarten"},
      {country:"Slovakia"},
      {country:"Slovenia"},
      {country:"Solomon Islands"},
      {country:"Somalia"},
      {country:"South Africa"},
      {country:"South Korea"},
      {country:"South Sudan"},
      {country:"Spain"},
      {country:"Sri Lanka"},
      {country:"Sudan"},
      {country:"Suriname"},
      {country:"Svalbard and Jan Mayen"},
      {country:"Swaziland"},
      {country:"Sweden"},
      {country:"Switzerland"},
      {country:"Syria"},
      {country:"Taiwan"},
      {country:"Tajikistan"},
      {country:"Tanzania"},
      {country:"Thailand"},
      {country:"Togo"},
      {country:"Tokelau"},
      {country:"Tonga"},
      {country:"Trinidad and Tobago"},
      {country:"Tunisia"},
      {country:"Turkey"},
      {country:"Turkmenistan"},
      {country:"Turks and Caicos Islands"},
      {country:"Tuvalu"},
      {country:"U.S. Virgin Islands"},
      {country:"Uganda"},
      {country:"Ukraine"},
      {country:"United Arab Emirates"},
      {country:"United Kingdom"},
      {country:"United States"},
      {country:"Uruguay"},
      {country:"Uzbekistan"},
      {country:"Vanuatu"},
      {country:"Vatican"},
      {country:"Venezuela"},
      {country:"Vietnam"},
      {country:"Wallis and Futuna"},
      {country:"Western Sahara"},
      {country:"Yemen"},
      {country:"Zambia"},
      {country:"Zimbabwe"}],

    usersRef: null,
    usersSub: null,

    recordsRef: null,
    recordsSub: null,

    newTimeDialog: {
      isOpen: false,
      data: {
        time: {}
      },
      loading: false
    },

    currentSort: "time",
    currentOrder: true
  }),
  async created() {
    this.usersRef = collection(db, "users");
    this.recordsRef = collection(db, "records");

    this.usersSub = onSnapshot(query(collection(db, "users")), (snap) => {
      const users = [];
      snap.forEach((doc) => {
        let d = doc.data();
        users.push(d)
      });

      this.users = users;
    });

    this.recordsSub = onSnapshot(query(collection(db, "records")), (snap) => {
      const records = [];
      snap.forEach((doc) => {
        let d = doc.data();
        let u = this.users.find(x => x.id===d.user);
        if(!u) return;
        d.id = doc.id
        d.driver = u.driver;
        d.country = u.country;
        records.push(d)
      });

      this.records = records;

      this.sortBy(this.currentSort, this.currentOrder)
    });
  },
  computed: {
    isValidForm(){
      if(!Number.isInteger(this.newTimeDialog.data.time.m)) return false;
      if(!Number.isInteger(this.newTimeDialog.data.time.s)) return false;
      if(!Number.isInteger(this.newTimeDialog.data.time.ms)) return false;

      if(parseInt(this.newTimeDialog.data.time.m)<0 || parseInt(this.newTimeDialog.data.time.m)>99) return false;
      if(parseInt(this.newTimeDialog.data.time.s)<0 || parseInt(this.newTimeDialog.data.time.s)>99) return false;
      if(parseInt(this.newTimeDialog.data.time.ms)<0 || parseInt(this.newTimeDialog.data.time.ms)>999) return false;

      if(!this.newTimeDialog.data.driver?.trim()) return false;
      if(!this.newTimeDialog.data.country?.trim()) return false;
      console.log(this.newTimeDialog)
      return true;
    },
  },
  methods: {
    ...mapMutations(["snack"]),
    sortBy(field, order=null){
      if(order!==null){
        this.currentOrder = order;
        this.currentSort = field;
      }
      else if(field===this.currentSort){
        this.currentOrder = !this.currentOrder;
      }
      else{
        this.currentSort = field;
        this.currentOrder = true;
      }

      this.records.sort((a,b) => (a[field] > b[field]) ? (this.currentOrder?1:-1) : ((b[field] > a[field]) ? (this.currentOrder?-1:1) : 0))
    },
    openNewTimeDialog(){
      let user = this.users.find(x => x.id===auth.currentUser.uid);
      if(user){
        this.newTimeDialog.data.driver = user.driver;
        this.newTimeDialog.data.country = user.country;
      }

      this.newTimeDialog.isOpen = true;
    },
    closeNewTimeDialog(){
      this.newTimeDialog.isOpen = false;
      this.newTimeDialog.data = {
        time: {}
      }
    },
    async addNewTime(){
      try{
        this.newTimeDialog.loading = true;
        let time = `${this.newTimeDialog.data.time.m.toString().padStart(2, "0")}:${this.newTimeDialog.data.time.s.toString().padStart(2, "0")}:${this.newTimeDialog.data.time.ms.toString().padStart(3, "0")}`

        let user = this.users.find(x => x.id===auth.currentUser.uid);
        if(!user){
          await setDoc(doc(this.usersRef, `${auth.currentUser.uid}`), {
            id: auth.currentUser.uid,
            driver: this.newTimeDialog.data.driver.trim(),
            country: this.newTimeDialog.data.country.trim(),
            createdBy: auth.currentUser.uid,
            createdAt: new Date(),
            updatedAt: new Date(),
          });
        }
        else{
          await updateDoc(doc(this.usersRef, `${auth.currentUser.uid}`), {
            driver: this.newTimeDialog.data.driver.trim(),
            country: this.newTimeDialog.data.country.trim(),
            updatedAt: new Date()
          });
        }

        await setDoc(doc(this.recordsRef), {
          user: auth.currentUser.uid,
          time: time,
          createdBy: auth.currentUser.uid,
          createdAt: new Date(),
        });

        this.closeNewTimeDialog();

        this.snack({text: "Time Added", color: "success"})
      }
      finally {
        this.newTimeDialog.loading = false
      }
    }
  }
};
</script>
