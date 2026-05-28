<script setup>

import {
  computed
} from 'vue'

import {
  Line
} from 'vue-chartjs'

import {

  Chart as ChartJS,

  Title,
  Tooltip,
  Legend,

  LineElement,
  PointElement,

  CategoryScale,
  LinearScale

} from 'chart.js'

ChartJS.register(

  Title,
  Tooltip,
  Legend,

  LineElement,
  PointElement,

  CategoryScale,
  LinearScale

)

/* =========================
   WEEK DATES
========================= */

const weekLabels = [

  'Mon',
  'Tue',
  'Wed',
  'Thu',
  'Fri',
  'Sat',
  'Sun'

]

function getCurrentWeekDates(){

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

  return Array.from(
    { length:7 },
    (_,index)=>{

      const date =
        new Date(monday)

      date.setDate(
        monday.getDate() + index
      )

      return {

        year:
          date.getFullYear(),

        month:
          date.getMonth() + 1,

        day:
          date.getDate()

      }

    }
  )

}

/* =========================
   WEEKLY CALORIES
========================= */

const weeklyCalories = computed(() => {

  const workouts =
    JSON.parse(
      localStorage.getItem(
        'workouts'
      ) || '[]'
    )

  const weekDates =
    getCurrentWeekDates()

  let total = 0

  weekDates.forEach(date => {

    const dailyWorkouts =
      workouts.filter(item =>

        item.year === date.year &&
        item.month === date.month &&
        item.day === date.day

      )

    total += dailyWorkouts.reduce(
      (sum,item)=>
        sum +
        Number(item.calories),
      0
    )

  })

  return total

})

/* =========================
   WEEKLY WORKOUT TIME
========================= */

const weeklyWorkoutTime = computed(() => {

  const workouts =
    JSON.parse(
      localStorage.getItem(
        'workouts'
      ) || '[]'
    )

  const weekDates =
    getCurrentWeekDates()

  let totalMinutes = 0

  weekDates.forEach(date => {

    const dailyWorkouts =
      workouts.filter(item =>

        item.year === date.year &&
        item.month === date.month &&
        item.day === date.day

      )

    totalMinutes += dailyWorkouts.reduce(
      (sum,item)=>
        sum +
        Number(item.duration),
      0
    )

  })

  const hours =
    Math.floor(
      totalMinutes / 60
    )

  const minutes =
    totalMinutes % 60

  if(hours <= 0){

    return `${minutes}m`

  }

  return `${hours}h ${minutes}m`

})

/* =========================
   TODAY WATER
========================= */

const todayWaterIntake = computed(() => {

  const logs =
    JSON.parse(
      localStorage.getItem(
        'waterLogs'
      ) || '[]'
    )

  const now = new Date()

  const todayLogs =
    logs.filter(item =>

      item.year === now.getFullYear() &&
      item.month === now.getMonth() + 1 &&
      item.day === now.getDate()

    )

  const total =
    todayLogs.reduce(
      (sum,item)=>
        sum +
        Number(item.amount),
      0
    )

  return (
    total / 1000
  ).toFixed(1)

})

/* =========================
   WEEKLY MEALS
========================= */

const weeklyMeals = computed(() => {

  const meals =
    JSON.parse(
      localStorage.getItem(
        'meals'
      ) || '[]'
    )

  const weekDates =
    getCurrentWeekDates()

  let total = 0

  weekDates.forEach(date => {

    const dailyMeals =
      meals.filter(item =>

        item.year === date.year &&
        item.month === date.month &&
        item.day === date.day

      )

    total += dailyMeals.length

  })

  return total

})

/* =========================
   CHART DATA
========================= */

const weeklyChartData = computed(() => {

  const workouts =
    JSON.parse(
      localStorage.getItem(
        'workouts'
      ) || '[]'
    )

  const meals =
    JSON.parse(
      localStorage.getItem(
        'meals'
      ) || '[]'
    )

  const weekDates =
    getCurrentWeekDates()

  const caloriesData = []
  const workoutData = []
  const mealsData = []

  weekDates.forEach(date => {

    const dailyWorkouts =
      workouts.filter(item =>

        item.year === date.year &&
        item.month === date.month &&
        item.day === date.day

      )

    const dailyMeals =
      meals.filter(item =>

        item.year === date.year &&
        item.month === date.month &&
        item.day === date.day

      )

    const calories =
      dailyWorkouts.reduce(
        (sum,item)=>
          sum +
          Number(item.calories),
        0
      )

    const duration =
      dailyWorkouts.reduce(
        (sum,item)=>
          sum +
          Number(item.duration),
        0
      )

    caloriesData.push(calories)

    workoutData.push(duration)

    mealsData.push(dailyMeals.length)

  })

  return {

    labels:weekLabels,

    datasets:[

      {

        label:'Calories (kcal)',

        data:caloriesData,

        borderColor:'black',

        backgroundColor:'transparent',

        tension:0.4,

        pointRadius:5,

        pointBackgroundColor:'white',

        pointBorderColor:'black'

      },

      {

        label:'Workout (min)',

        data:workoutData,

        borderColor:'#666',

        backgroundColor:'transparent',

        tension:0.4,

        pointRadius:5,

        pointBackgroundColor:'white',

        pointBorderColor:'#666'

      },

      {

        label:'Meals',

        data:mealsData,

        borderColor:'#aaa',

        backgroundColor:'transparent',

        tension:0.4,

        pointRadius:5,

        pointBackgroundColor:'white',

        pointBorderColor:'#aaa'

      }

    ]

  }

})

/* =========================
   CHART OPTIONS
========================= */

const chartOptions = {

  responsive:true,

  maintainAspectRatio:false,

  plugins:{

    legend:{

      display:true,

      position:'top',

      align:'start'

    }

  },

  scales:{

    y:{

      beginAtZero:true

    }

  }

}

</script>

<template>

  <div class="dashboard-page">

    <!-- HEADER -->

    <div class="dashboard-header">

      <div>

        <h1>

          Good Morning, Alex! 👋🏻

        </h1>

        <p>

          Here's what's happening
          with your health today.

        </p>

      </div>

      <div class="header-right">

        <div class="avatar">

          A

        </div>

      </div>

    </div>

    <!-- TOP CARDS -->

    <div class="stats-grid">

      <!-- CALORIES -->

      <div class="stat-card">

        <div class="stat-icon"></div>

        <div>

          <h3>

            Total Calories

          </h3>

          <h1>

            {{
              weeklyCalories.toLocaleString()
            }}

          </h1>

          <p>

            kcal

          </p>

        </div>

      </div>

      <!-- WORKOUT -->

      <div class="stat-card">

        <div class="stat-icon"></div>

        <div>

          <h3>

            Workout Time

          </h3>

          <h1>

            {{ weeklyWorkoutTime }}

          </h1>

          <p>

            This Week

          </p>

        </div>

      </div>

      <!-- MEALS -->

      <div class="stat-card">

        <div class="stat-icon"></div>

        <div>

          <h3>

            Meals Logged

          </h3>

          <h1>

            {{ weeklyMeals }}

          </h1>

          <p>

            This Week

          </p>

        </div>

      </div>

      <!-- WATER -->

      <div class="stat-card">

        <div class="stat-icon"></div>

        <div>

          <h3>

            Water Intake

          </h3>

          <h1>

            {{ todayWaterIntake }} L

          </h1>

          <p>

            Today

          </p>

        </div>

      </div>

    </div>

    <!-- WEEKLY OVERVIEW -->

    <div class="overview-card">

      <div class="overview-header">

        <h2>

          Weekly Overview

        </h2>

        <button class="week-btn">

          This Week

        </button>

      </div>

      <div class="chart-wrapper">

        <Line
          :data="weeklyChartData"
          :options="chartOptions"
        />

      </div>

    </div>

  </div>

</template>

<style scoped>

.dashboard-page{

  padding:40px;

}

.dashboard-header{

  display:flex;

  justify-content:space-between;

  align-items:center;

  margin-bottom:40px;

}

.dashboard-header h1{

  font-size:52px;

  margin-bottom:10px;

}

.dashboard-header p{

  color:#777;

  font-size:18px;

}

.header-right{

  display:flex;

  align-items:center;

  gap:20px;

}

.avatar{

  width:50px;

  height:50px;

  border-radius:50%;

  background:black;

  color:white;

  display:flex;

  align-items:center;

  justify-content:center;

  font-weight:bold;

}

.stats-grid{

  display:grid;

  grid-template-columns:
  repeat(4,1fr);

  gap:24px;

}

.stat-card{

  background:white;

  border:1px solid #ddd;

  border-radius:24px;

  padding:30px;

  display:flex;

  align-items:flex-start;

  gap:24px;

}

.stat-icon{

  width:80px;

  height:80px;

  border-radius:50%;

  border:3px solid black;

}

.stat-card h3{

  margin-bottom:12px;

  font-size:22px;

}

.stat-card h1{

  font-size:58px;

  margin-bottom:8px;

}

.stat-card p{

  color:#666;

  font-size:20px;

}

.overview-card{

  margin-top:40px;

  background:white;

  border:1px solid #ddd;

  border-radius:24px;

  padding:30px;

}

.overview-header{

  display:flex;

  justify-content:space-between;

  align-items:center;

  margin-bottom:30px;

}

.overview-header h2{

  font-size:34px;

}

.week-btn{

  padding:12px 18px;

  border-radius:14px;

  border:1px solid #ddd;

  background:white;

  cursor:pointer;

}

.chart-wrapper{

  height:420px;

}

@media (max-width:1400px){

  .stats-grid{

    grid-template-columns:
    repeat(2,1fr);

  }

}

@media (max-width:900px){

  .stats-grid{

    grid-template-columns:1fr;

  }

}

</style>
