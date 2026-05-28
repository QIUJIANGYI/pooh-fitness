<script setup>

import {
  ref,
  computed,
  onMounted,
  watch
} from 'vue'

const DAILY_GOAL = 2.5

const quickAmount = ref(250)

const waterLogs = ref([])

const today = ref(new Date())

const currentDate = computed(() => {

  return today.value.toLocaleDateString(
    'en-US',
    {
      month:'long',
      day:'numeric',
      year:'numeric'
    }
  )
})

onMounted(() => {

  const saved =
    localStorage.getItem(
      'waterLogs'
    )

  if(saved){

    waterLogs.value =
      JSON.parse(saved)
  }

  setInterval(() => {

    today.value = new Date()

  },1000)
})

watch(
  waterLogs,
  () => {

    localStorage.setItem(
      'waterLogs',
      JSON.stringify(
        waterLogs.value
      )
    )
  },
  {
    deep:true
  }
)

const todayLogs = computed(() => {

  return waterLogs.value.filter(
    item => {

      return (
        item.year === today.value.getFullYear() &&
        item.month === today.value.getMonth() + 1 &&
        item.day === today.value.getDate()
      )
    }
  )
})

const totalWater = computed(() => {

  const total =
    todayLogs.value.reduce(
      (sum,item)=>
        sum + item.amount,
      0
    )

  return total / 1000
})

const progress = computed(() => {

  return Math.min(
    (
      totalWater.value /
      DAILY_GOAL
    ) * 100,
    100
  )
})

const addWater = () => {

  const now = new Date()

  waterLogs.value.push({

    id:Date.now(),

    amount:quickAmount.value,

    time:
      now.toLocaleTimeString(
        'en-US',
        {
          hour:'2-digit',
          minute:'2-digit'
        }
      ),

    year:
      now.getFullYear(),

    month:
      now.getMonth() + 1,

    day:
      now.getDate()

  })
}

const clearToday = () => {

  waterLogs.value =
    waterLogs.value.filter(
      item => {

        return !(
          item.year === today.value.getFullYear() &&
          item.month === today.value.getMonth() + 1 &&
          item.day === today.value.getDate()
        )
      }
    )
}

const monday = computed(() => {

  const now = new Date(today.value)

  const day = now.getDay()

  const diff =
    day === 0
      ? -6
      : 1 - day

  now.setDate(
    now.getDate() + diff
  )

  now.setHours(0,0,0,0)

  return now
})

const weekDays = computed(() => {

  const days = []

  for(let i = 0; i < 7; i++){

    const date =
      new Date(monday.value)

    date.setDate(
      monday.value.getDate() + i
    )

    days.push({

      label:
        date.toLocaleDateString(
          'en-US',
          {
            weekday:'short'
          }
        ),

      date:
        date.getDate()

    })
  }

  return days
})

const weekData = computed(() => {

  const data = [
    0,0,0,0,0,0,0
  ]

  waterLogs.value.forEach(item => {

    const itemDate =
      new Date(
        item.year,
        item.month - 1,
        item.day
      )

    itemDate.setHours(0,0,0,0)

    const diff =
      Math.floor(
        (
          itemDate - monday.value
        ) /
        (
          1000 * 60 * 60 * 24
        )
      )

    if(
      diff >= 0 &&
      diff < 7
    ){

      data[diff] +=
        item.amount / 1000
    }
  })

  return data
})

const averageIntake = computed(() => {

  const total =
    weekData.value.reduce(
      (a,b)=>a+b,
      0
    )

  return (
    total / 7
  ).toFixed(1)
})

const bestDay = computed(() => {

  return Math.max(
    ...weekData.value
  ).toFixed(1)
})

</script>

<template>

  <div class="water-page">

    <div class="top-bar">

      <div>

        <h1>Water Tracker</h1>

        <p>
          Stay hydrated.
          Track your daily water intake.
        </p>

      </div>

      <div class="top-right">

        <div class="date-box">

          {{ currentDate }}

        </div>

        <div class="profile">

          <div class="avatar">
            A
          </div>

          <span>Alex</span>

        </div>

      </div>

    </div>

    <div class="stats-grid">

      <div class="stat-card">

        <div class="icon-circle"></div>

        <div>

          <h4>Water Intake</h4>

          <h1>
            {{ totalWater.toFixed(1) }} L
          </h1>

          <p>Today</p>

          <div class="progress-bar">

            <div
              class="progress-fill"
              :style="{
              width:
              progress + '%'
            }"
            ></div>

          </div>

          <small>
            {{ progress.toFixed(0) }}%
            of 2.5L goal
          </small>

        </div>

      </div>

      <div class="stat-card">

        <div class="icon-circle"></div>

        <div>

          <h4>Daily Goal</h4>

          <h1>2.5 L</h1>

          <p>
            Recommended:
            2.5 - 3.0 L
          </p>

        </div>

      </div>

      <div class="stat-card">

        <div class="icon-circle"></div>

        <div>

          <h4>Average Intake</h4>

          <h1>
            {{ averageIntake }} L
          </h1>

          <p>This Week</p>

        </div>

      </div>

      <div class="stat-card">

        <div class="icon-circle"></div>

        <div>

          <h4>Best Day</h4>

          <h1>
            {{ bestDay }} L
          </h1>

          <p>This Week</p>

        </div>

      </div>

    </div>

    <div class="middle-grid">

      <div class="daily-card">

        <div class="card-header">

          <h2>Daily Progress</h2>

        </div>

        <div class="daily-content">

          <div
            class="circle-progress"
            :style="{
            background:
            `conic-gradient(
              black ${progress}%,
              #eee 0
            )`
          }"
          >

            <div class="circle-inner">

              <h1>
                {{ totalWater.toFixed(1) }} L
              </h1>

              <span>
              {{ progress.toFixed(0) }}%
            </span>

            </div>

          </div>

          <div class="cups">

            <div
              v-for="i in 7"
              :key="i"
              class="cup"
              :class="{
              filled:
              i <=
              Math.floor(
                totalWater / 0.25
              )
            }"
            ></div>

          </div>

        </div>

        <div class="water-actions">

          <button
            class="add-btn"
            @click="addWater"
          >
            Add Water
          </button>

          <select
            v-model="quickAmount"
            class="quick-select"
          >

            <option :value="100">
              100 ml
            </option>

            <option :value="250">
              250 ml
            </option>

            <option :value="500">
              500 ml
            </option>

            <option :value="750">
              750 ml
            </option>

          </select>

          <button
            class="clear-btn"
            @click="clearToday"
          >
            Clear
          </button>

        </div>

        <div class="tip-box">

          Tip:
          Drink a glass of water every hour to stay healthy.

        </div>

      </div>

      <div class="log-card">

        <div class="card-header">

          <h2>Today's Log</h2>

        </div>

        <div
          v-if="todayLogs.length"
          class="log-list"
        >

          <div
            v-for="item in todayLogs"
            :key="item.id"
            class="log-item"
          >

          <span>
            {{ item.time }}
          </span>

            <span>
            {{ item.amount }} ml
          </span>

          </div>

        </div>

        <div
          v-else
          class="empty-log"
        >

          No water records yet.

        </div>

        <div class="total-log">

          Total:
          {{ totalWater.toFixed(1) }} L

        </div>

      </div>

    </div>

    <div class="bottom-grid">

      <div class="weekly-card">

        <div class="card-header">

          <h2>Weekly Overview</h2>

          <div class="week-text">
            This Week
          </div>

        </div>

        <div class="bar-chart">

          <div
            v-for="(item,index)
          in weekData"
            :key="index"
            class="bar-column"
          >

            <div
              class="bar"
              :style="{
              height:
              (item * 80) + 'px'
            }"
            ></div>

            <div class="week-label">

              <strong>
                {{ item.toFixed(1) }}L
              </strong>

              <span>
              {{ weekDays[index].label }}
            </span>

              <small>
                {{ weekDays[index].date }}
              </small>

            </div>

          </div>

        </div>

      </div>

      <div class="insight-card">

        <div class="card-header">

          <h2>
            Hydration Insights
          </h2>

        </div>

        <div class="insight-list">

          <div class="insight-item">

            You completed
            {{ progress.toFixed(0) }}%
            of your goal today.

          </div>

          <div class="insight-item">

            Your weekly average is
            {{ averageIntake }}L.

          </div>

          <div class="insight-item">

            Consistent hydration
            improves focus and recovery.

          </div>

        </div>

      </div>

    </div>

  </div>

</template>

<style scoped>

.water-page{
  padding:40px;
}

.top-bar{
  display:flex;
  justify-content:space-between;
  align-items:flex-start;
}

.top-bar h1{
  font-size:48px;
  margin-bottom:10px;
}

.top-bar p{
  color:#666;
}

.top-right{
  display:flex;
  align-items:center;
  gap:20px;
}

.date-box{
  padding:14px 20px;
  border:1px solid #ddd;
  border-radius:14px;
  background:white;
}

.profile{
  display:flex;
  align-items:center;
  gap:12px;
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
  grid-template-columns:repeat(4,1fr);
  gap:24px;
  margin-top:30px;
}

.stat-card{
  background:white;
  border:1px solid #ddd;
  border-radius:24px;
  padding:28px;
  display:flex;
  gap:20px;
}

.icon-circle{
  width:70px;
  height:70px;
  border-radius:50%;
  border:2px solid black;
}

.progress-bar{
  width:100%;
  height:10px;
  background:#eee;
  border-radius:10px;
  margin:18px 0 10px;
}

.progress-fill{
  height:100%;
  background:black;
  border-radius:10px;
}

.middle-grid{
  display:grid;
  grid-template-columns:2fr 1fr;
  gap:24px;
  margin-top:30px;
}

.daily-card,
.log-card,
.weekly-card,
.insight-card{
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

.daily-content{
  display:flex;
  align-items:center;
  justify-content:space-between;
}

.circle-progress{
  width:220px;
  height:220px;
  border-radius:50%;

  display:flex;
  align-items:center;
  justify-content:center;
}

.circle-inner{
  width:150px;
  height:150px;
  border-radius:50%;
  background:white;

  display:flex;
  flex-direction:column;
  align-items:center;
  justify-content:center;
}

.cups{
  display:flex;
  gap:18px;
}

.cup{
  width:40px;
  height:70px;
  border:2px solid #999;
  border-radius:0 0 10px 10px;
}

.filled{
  background:#ddd;
}

.water-actions{
  display:flex;
  gap:20px;
  margin-top:30px;
}

.add-btn{
  background:black;
  color:white;
  border:none;
  padding:16px 26px;
  border-radius:16px;
  cursor:pointer;
}

.clear-btn{
  background:red;
  color:white;
  border:none;
  padding:16px 26px;
  border-radius:16px;
  cursor:pointer;
}

.quick-select{
  padding:16px;
  border-radius:16px;
  border:1px solid #ddd;
}

.tip-box{
  margin-top:30px;
  padding:20px;
  border:1px solid #eee;
  border-radius:18px;
  background:#fafafa;
}

.log-list{
  display:flex;
  flex-direction:column;
}

.log-item{
  display:flex;
  justify-content:space-between;
  padding:18px 0;
  border-bottom:1px solid #eee;
}

.empty-log{
  padding:30px 0;
  text-align:center;
  color:#888;
}

.total-log{
  margin-top:20px;
  font-weight:bold;
}

.bottom-grid{
  display:grid;
  grid-template-columns:2fr 1fr;
  gap:24px;
  margin-top:24px;
}

.week-text{
  padding:10px 16px;
  border:1px solid #ddd;
  border-radius:12px;
  font-weight:600;
}

.bar-chart{
  height:320px;
  display:flex;
  align-items:flex-end;
  justify-content:space-between;
}

.bar-column{
  display:flex;
  flex-direction:column;
  align-items:center;
  gap:10px;
}

.bar{
  width:60px;
  background:black;
  border-radius:14px 14px 0 0;
}

.week-label{
  display:flex;
  flex-direction:column;
  align-items:center;
  gap:4px;
}

.week-label small{
  color:#666;
  font-size:12px;
}

.insight-list{
  display:flex;
  flex-direction:column;
  gap:20px;
}

.insight-item{
  padding:20px;
  border:1px solid #eee;
  border-radius:18px;
  background:#fafafa;
  line-height:1.6;
}

@media (max-width:1200px){

  .stats-grid{
    grid-template-columns:1fr 1fr;
  }

  .middle-grid,
  .bottom-grid{
    grid-template-columns:1fr;
  }

}

@media (max-width:768px){

  .stats-grid{
    grid-template-columns:1fr;
  }

}

</style>
