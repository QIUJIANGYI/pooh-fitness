<script setup>

import { computed } from 'vue'

const currentDate = new Date()

const currentDay = currentDate.getDay()

const mondayOffset =
  currentDay === 0
    ? -6
    : 1 - currentDay

const monday = new Date(currentDate)

monday.setDate(
  currentDate.getDate() + mondayOffset
)

const getCurrentWeek = () => {

  const week = []

  for (let i = 0; i < 7; i++) {

    const date = new Date(monday)

    date.setDate(monday.getDate() + i)

    const month = date.toLocaleString(
      'en-US',
      {
        month: 'short'
      }
    )

    const day = date.getDate()

    week.push(`${month} ${day}`)
  }

  return week
}

const labels = getCurrentWeek()

const workouts =
  JSON.parse(
    localStorage.getItem('workouts')
  ) || []

const meals =
  JSON.parse(
    localStorage.getItem('meals')
  ) || []

const isThisWeek = (item) => {

  const itemDate = new Date(
    `${item.year}-${item.month}-${item.day}`
  )

  const sunday = new Date(monday)

  sunday.setDate(monday.getDate() + 6)

  return (
    itemDate >= monday &&
    itemDate <= sunday
  )
}

const weeklyWorkouts = computed(() => {

  return workouts.filter(item =>
    isThisWeek(item)
  )
})

const weeklyMeals = computed(() => {

  return meals.filter(item =>
    isThisWeek(item)
  )
})

const totalCalories = computed(() => {

  return weeklyMeals.value.reduce(
    (sum, item) =>
      sum + Number(item.calories),
    0
  )
})

const totalWorkoutTime = computed(() => {

  return weeklyWorkouts.value.reduce(
    (sum, item) =>
      sum + Number(item.duration),
    0
  )
})

const totalMeals = computed(() => {

  return weeklyMeals.value.length
})

const totalWorkouts = computed(() => {

  return weeklyWorkouts.value.length
})

const caloriesData = computed(() => {

  const result = [0,0,0,0,0,0,0]

  weeklyMeals.value.forEach(item => {

    const itemDate = new Date(
      `${item.year}-${item.month}-${item.day}`
    )

    const diff =
      Math.floor(
        (itemDate - monday) /
        (1000 * 60 * 60 * 24)
      )

    if (diff >= 0 && diff < 7) {

      result[diff] += Number(item.calories)
    }
  })

  return result
})

const workoutData = computed(() => {

  const result = [0,0,0,0,0,0,0]

  weeklyWorkouts.value.forEach(item => {

    const itemDate = new Date(
      `${item.year}-${item.month}-${item.day}`
    )

    const diff =
      Math.floor(
        (itemDate - monday) /
        (1000 * 60 * 60 * 24)
      )

    if (diff >= 0 && diff < 7) {

      result[diff] += Number(item.duration)
    }
  })

  return result
})

</script>

<template>

  <div class="statistics-page">

    <div class="top-bar">

      <div>
        <h1>Statistics</h1>

        <p>
          Analyze your progress and track your performance.
        </p>
      </div>

      <div class="profile">

        <div class="avatar">
          A
        </div>

        <span>Alex</span>

      </div>

    </div>

    <div class="stats-grid">

      <div class="stat-card">

        <div class="icon-circle"></div>

        <div>
          <h4>Total Calories</h4>

          <h1>{{ totalCalories }} kcal</h1>

          <p>This Week</p>
        </div>

      </div>

      <div class="stat-card">

        <div class="icon-circle"></div>

        <div>
          <h4>Total Workouts</h4>

          <h1>{{ totalWorkouts }}</h1>

          <p>This Week</p>
        </div>

      </div>

      <div class="stat-card">

        <div class="icon-circle"></div>

        <div>
          <h4>Total Workout Time</h4>

          <h1>{{ totalWorkoutTime }} min</h1>

          <p>This Week</p>
        </div>

      </div>

      <div class="stat-card">

        <div class="icon-circle"></div>

        <div>
          <h4>Total Meals</h4>

          <h1>{{ totalMeals }}</h1>

          <p>This Week</p>
        </div>

      </div>

    </div>

    <div class="charts-grid">

      <div class="chart-card large">

        <div class="card-header">

          <h2>Calories Overview</h2>

          <div class="week-text">
            This Week
          </div>

        </div>

        <div class="line-chart">

          <div
            v-for="(item,index) in caloriesData"
            :key="index"
            class="line-column"
          >

            <div
              class="line-bar"
              :style="{
              height: item / 10 + 'px'
            }"
            ></div>

            <span>
            {{ labels[index] }}
          </span>

          </div>

        </div>

      </div>

      <div class="chart-card medium">

        <div class="card-header">

          <h2>Macronutrient Distribution</h2>

          <div class="week-text">
            This Week
          </div>

        </div>

        <div class="macro-content">

          <div class="donut-chart">

            <div class="donut-inner">

              {{ totalCalories }}

              <span>kcal</span>

            </div>

          </div>

          <div class="macro-list">

            <div class="macro-item">
              <span>Carbohydrates</span>
              <strong>45%</strong>
            </div>

            <div class="macro-item">
              <span>Protein</span>
              <strong>25%</strong>
            </div>

            <div class="macro-item">
              <span>Fat</span>
              <strong>25%</strong>
            </div>

            <div class="macro-item">
              <span>Fiber</span>
              <strong>5%</strong>
            </div>

          </div>

        </div>

      </div>

    </div>

    <div class="bottom-grid">

      <div class="chart-card">

        <div class="card-header">

          <h2>Workout Time</h2>

          <div class="week-text">
            This Week
          </div>

        </div>

        <div class="bar-chart">

          <div
            v-for="(item,index) in workoutData"
            :key="index"
            class="bar-column"
          >

            <div
              class="bar"
              :style="{
              height: item * 2 + 'px'
            }"
            ></div>

            <span>
            {{ labels[index] }}
          </span>

          </div>

        </div>

      </div>

      <div class="chart-card">

        <div class="card-header">

          <h2>Progress Insights</h2>

        </div>

        <div class="insight-list">

          <div class="insight-item">
            Great job! Your weekly calories are improving.
          </div>

          <div class="insight-item">
            Your workout duration increased this week.
          </div>

          <div class="insight-item">
            Meal consistency is getting better.
          </div>

        </div>

      </div>

    </div>

  </div>

</template>

<style scoped>

.statistics-page{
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
  align-items:center;
}

.icon-circle{
  width:70px;
  height:70px;
  border:2px solid black;
  border-radius:50%;
}

.stat-card h1{
  margin:10px 0;
}

.charts-grid{
  display:grid;
  grid-template-columns:2fr 1.4fr;
  gap:24px;
  margin-top:30px;
}

.bottom-grid{
  display:grid;
  grid-template-columns:1fr 1fr;
  gap:24px;
  margin-top:24px;
}

.chart-card{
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

.week-text{

  padding:10px 16px;

  border:1px solid #ddd;

  border-radius:12px;

  font-weight:600;

  background:white;
}

.line-chart{
  height:320px;

  display:flex;
  align-items:flex-end;
  justify-content:space-between;
  gap:14px;
}

.line-column{
  flex:1;

  display:flex;
  flex-direction:column;
  align-items:center;
  justify-content:flex-end;
}

.line-bar{
  width:100%;
  border-radius:16px 16px 0 0;
  background:black;
}

.line-column span{
  margin-top:12px;
  font-size:14px;
}

.bar-chart{
  height:280px;

  display:flex;
  align-items:flex-end;
  justify-content:space-between;
  gap:14px;
}

.bar-column{
  flex:1;

  display:flex;
  flex-direction:column;
  align-items:center;
}

.bar{
  width:70%;
  background:black;
  border-radius:14px 14px 0 0;
}

.bar-column span{
  margin-top:12px;
  font-size:13px;
}

.macro-content{
  display:flex;
  align-items:center;
  justify-content:space-between;
  gap:30px;
}

.donut-chart{
  width:220px;
  height:220px;

  border-radius:50%;

  background:
    conic-gradient(
      black 0% 45%,
      #777 45% 70%,
      #bbb 70% 95%,
      #eee 95% 100%
    );

  display:flex;
  align-items:center;
  justify-content:center;
}

.donut-inner{
  width:130px;
  height:130px;

  border-radius:50%;

  background:white;

  display:flex;
  flex-direction:column;
  align-items:center;
  justify-content:center;

  font-size:28px;
  font-weight:bold;
}

.donut-inner span{
  font-size:14px;
  color:#666;
}

.macro-list{
  flex:1;
}

.macro-item{
  display:flex;
  justify-content:space-between;
  padding:14px 0;
  border-bottom:1px solid #eee;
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

  .charts-grid{
    grid-template-columns:1fr;
  }

  .bottom-grid{
    grid-template-columns:1fr;
  }

}

@media (max-width:768px){

  .stats-grid{
    grid-template-columns:1fr;
  }

  .top-bar{
    flex-direction:column;
    gap:20px;
  }

}

</style>
