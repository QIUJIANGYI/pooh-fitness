<script setup>

import {
  ref,
  computed,
  watch,
  onMounted
} from 'vue'

const editMode = ref(false)

const user = ref({

  fullName:'Alex Johnson',

  email:'alex.johnson@email.com',

  birth:'April 15, 1995',

  gender:'Male',

  height:'175',

  weight:'72',

  joined:'March 12, 2024',

  location:'San Francisco, CA, USA'

})

onMounted(() => {

  const savedUser =
    localStorage.getItem(
      'profileUser'
    )

  if(savedUser){

    user.value =
      JSON.parse(savedUser)

  }

})

watch(
  user,
  () => {

    localStorage.setItem(
      'profileUser',
      JSON.stringify(
        user.value
      )
    )

  },
  {
    deep:true
  }
)

const bmi = computed(() => {

  const height =
    parseFloat(
      user.value.height
    )

  const weight =
    parseFloat(
      user.value.weight
    )

  if(
    !height ||
    !weight
  ){

    return 0

  }

  const heightInMeters =
    height / 100

  return (
    weight /
    (
      heightInMeters *
      heightInMeters
    )
  ).toFixed(1)

})

const weeklyWater = computed(() => {

  const logs =
    JSON.parse(
      localStorage.getItem(
        'waterLogs'
      ) || '[]'
    )

  const now = new Date()

  const currentDay =
    now.getDay()

  const mondayOffset =
    currentDay === 0
      ? -6
      : 1 - currentDay

  const monday =
    new Date(now)

  monday.setDate(
    now.getDate() +
    mondayOffset
  )

  monday.setHours(
    0,
    0,
    0,
    0
  )

  const sunday =
    new Date(monday)

  sunday.setDate(
    monday.getDate() + 6
  )

  sunday.setHours(
    23,
    59,
    59,
    999
  )

  const weeklyLogs =
    logs.filter(item => {

      const itemDate =
        new Date(
          item.year,
          item.month - 1,
          item.day
        )

      return (
        itemDate >= monday &&
        itemDate <= sunday
      )

    })

  const total =
    weeklyLogs.reduce(
      (sum,item)=>
        sum + Number(item.amount),
      0
    )

  return (
    total / 1000
  ).toFixed(1)

})

const weeklyWorkoutCalories = computed(() => {

  const workouts =
    JSON.parse(
      localStorage.getItem(
        'workouts'
      ) || '[]'
    )

  const now = new Date()

  const currentDay =
    now.getDay()

  const mondayOffset =
    currentDay === 0
      ? -6
      : 1 - currentDay

  const monday =
    new Date(now)

  monday.setDate(
    now.getDate() +
    mondayOffset
  )

  monday.setHours(
    0,
    0,
    0,
    0
  )

  const sunday =
    new Date(monday)

  sunday.setDate(
    monday.getDate() + 6
  )

  sunday.setHours(
    23,
    59,
    59,
    999
  )

  const weeklyWorkouts =
    workouts.filter(item => {

      const workoutDate =
        new Date(
          item.year,
          item.month - 1,
          item.day
        )

      return (
        workoutDate >= monday &&
        workoutDate <= sunday
      )

    })

  return weeklyWorkouts.reduce(
    (sum,item)=>
      sum + Number(item.calories),
    0
  )

})

</script>

<template>

  <div class="profile-page">

    <div class="top-bar">

      <div>

        <h1>Profile</h1>

        <p>
          Manage your personal information
          and preferences.
        </p>

      </div>

      <div class="top-right">

        <div class="notification">

          🔔

        </div>

        <div class="profile-user">

          <div class="avatar">

            A

          </div>

          <span>

          Alex

        </span>

        </div>

      </div>

    </div>

    <div class="profile-card">

      <div class="left-profile">

        <div class="profile-image">

          <div class="image-circle">

            👨

          </div>

        </div>

        <div class="profile-info">

          <h2>

            {{ user.fullName }}

          </h2>

          <div class="info-row">

            ✉️ {{ user.email }}

          </div>



          <div class="info-row">

            📍 {{ user.location }}

          </div>

        </div>

      </div>

    </div>

    <div class="content-grid">

      <div class="personal-card">

        <div class="card-header">

          <h2>

            Personal Information

          </h2>

          <button
            class="edit-btn"
            @click="
            editMode = !editMode
          "
          >

            {{ editMode ? 'Save' : 'Edit' }}

          </button>

        </div>

        <div class="info-list">

          <div class="info-item">

          <span>

            Full Name

          </span>

            <input
              v-if="editMode"
              v-model="user.fullName"
            >

            <strong v-else>

              {{ user.fullName }}

            </strong>

          </div>

          <div class="info-item">

          <span>

            Email Address

          </span>

            <input
              v-if="editMode"
              v-model="user.email"
            >

            <strong v-else>

              {{ user.email }}

            </strong>

          </div>

          <div class="info-item">

          <span>

            Date of Birth

          </span>

            <input
              v-if="editMode"
              v-model="user.birth"
            >

            <strong v-else>

              {{ user.birth }}

            </strong>

          </div>

          <div class="info-item">

          <span>

            Gender

          </span>

            <select
              v-if="editMode"
              v-model="user.gender"
              class="select-input"
            >

              <option value="Male">

                Male

              </option>

              <option value="Female">

                Female

              </option>

            </select>

            <strong v-else>

              {{ user.gender }}

            </strong>

          </div>

          <div class="info-item">

          <span>

            Height

          </span>

            <input
              v-if="editMode"
              v-model="user.height"
              type="number"
            >

            <strong v-else>

              {{ user.height }} cm

            </strong>

          </div>

          <div class="info-item">

          <span>

            Weight

          </span>

            <input
              v-if="editMode"
              v-model="user.weight"
              type="number"
            >

            <strong v-else>

              {{ user.weight }} kg

            </strong>

          </div>

        </div>

      </div>

      <div class="health-card">

        <div class="card-header">

          <h2>

            Health Overview

          </h2>

        </div>

        <div class="health-item">

          <div>

            <h3>

              Weight

            </h3>

            <p>

              {{ user.weight }} kg

            </p>

          </div>

          <div class="health-line"></div>

        </div>

        <div class="health-item">

          <div>

            <h3>

              BMI

            </h3>

            <p>

              {{ bmi }}

            </p>

          </div>

          <div class="health-line"></div>

        </div>

      </div>

      <div class="achievement-card">

        <div class="card-header">

          <h2>

            Achievements

          </h2>

        </div>

        <div class="achievement-item">

          <div class="achievement-icon">

            💧

          </div>

          <div class="achievement-content">

            <h3>

              Hydration Hero

            </h3>

            <p>

              Drink
              {{ weeklyWater }}
              liters of water this week

            </p>

          </div>

        </div>

        <div class="achievement-item">

          <div class="achievement-icon">

            🔥

          </div>

          <div class="achievement-content">

            <h3>

              Calorie Crusher

            </h3>

            <p>

              Burn
              {{ weeklyWorkoutCalories }}
              calories this week

            </p>

          </div>

        </div>

      </div>

      <div class="security-card">

        <div class="security-left">

          <div class="shield">

            🛡

          </div>

          <div>

            <h2>

              Account Security

            </h2>

            <p>

              Keep your account secure

            </p>

            <small>

              Last password change:
              April 20, 2024

            </small>

          </div>

        </div>

        <button class="password-btn">

          Change Password

        </button>

      </div>

    </div>

  </div>

</template>

<style scoped>

.profile-page{

  padding:40px;

}

.top-bar{

  display:flex;
  justify-content:space-between;
  align-items:flex-start;

  margin-bottom:30px;

}

.top-bar h1{

  font-size:48px;
  margin-bottom:10px;

}

.top-bar p{

  color:#666;
  font-size:18px;

}

.top-right{

  display:flex;
  align-items:center;
  gap:24px;

}

.notification{

  font-size:28px;

}

.profile-user{

  display:flex;
  align-items:center;
  gap:14px;

}

.avatar{

  width:52px;
  height:52px;

  border-radius:50%;

  border:2px solid black;

  display:flex;
  align-items:center;
  justify-content:center;

  font-weight:bold;

}

.profile-card{

  background:white;

  border:1px solid #ddd;

  border-radius:24px;

  padding:32px;

  margin-bottom:30px;

}

.left-profile{

  display:flex;
  align-items:center;
  gap:28px;

}

.image-circle{

  width:120px;
  height:120px;

  border-radius:50%;

  border:2px solid black;

  display:flex;
  align-items:center;
  justify-content:center;

  font-size:60px;

}

.profile-info h2{

  font-size:42px;

  margin-bottom:20px;

}

.info-row{

  margin-bottom:16px;

  font-size:18px;

}

.content-grid{

  display:grid;

  grid-template-columns:
  1fr 1fr;

  gap:24px;

}

.personal-card,
.health-card,
.achievement-card,
.security-card{

  background:white;

  border:1px solid #ddd;

  border-radius:24px;

  padding:28px;

}

.card-header{

  display:flex;
  justify-content:space-between;
  align-items:center;

  margin-bottom:24px;

}

.info-item{

  display:flex;
  justify-content:space-between;
  align-items:center;

  padding:18px 0;

  border-bottom:1px solid #eee;

}

.info-item input{

  padding:10px 14px;

  border-radius:12px;

  border:1px solid #ddd;

  min-width:220px;

}

.select-input{

  padding:10px 14px;

  border-radius:12px;

  border:1px solid #ddd;

  background:white;

  min-width:220px;

}

.health-item{

  display:flex;
  justify-content:space-between;
  align-items:center;

  padding:20px 0;

  border-bottom:1px solid #eee;

}

.health-line{

  width:120px;
  height:3px;

  background:black;

}

.achievement-item{

  display:flex;
  gap:18px;

  padding:18px 0;

  border-bottom:1px solid #eee;

}

.achievement-icon{

  width:50px;
  height:50px;

  border-radius:50%;

  border:1px solid #ddd;

  display:flex;
  align-items:center;
  justify-content:center;

}

.achievement-content{

  flex:1;

}

.security-card{

  grid-column:1 / 3;

  display:flex;

  justify-content:space-between;
  align-items:center;

}

.security-left{

  display:flex;
  align-items:center;
  gap:20px;

}

.shield{

  width:70px;
  height:70px;

  border-radius:50%;

  border:1px solid #ddd;

  display:flex;
  align-items:center;
  justify-content:center;

  font-size:28px;

}

.password-btn,
.edit-btn{

  background:white;

  border:1px solid #ccc;

  padding:14px 20px;

  border-radius:14px;

  cursor:pointer;

}

@media (max-width:1200px){

  .content-grid{

    grid-template-columns:1fr;

  }

  .security-card{

    grid-column:auto;

  }

}

</style>
