<script setup>

import { ref, computed, onMounted } from 'vue'

const workouts = ref([])

const showModal = ref(false)

const editingId = ref(null)

const workoutName = ref('')

const selectedCategory = ref('Strength')

const duration = ref('')

const calories = ref('')

const selectedYear = ref(
  new Date().getFullYear()
)

const selectedMonth = ref(
  new Date().getMonth() + 1
)

const selectedDay = ref(
  new Date().getDate()
)

const search = ref('')

const filterCategory = ref('All')

const categories = [
  'Strength',
  'Cardio',
  'Flexibility',
  'HIIT'
]

const currentYear =
  new Date().getFullYear()

const years = [
  currentYear - 1,
  currentYear,
  currentYear + 1
]

const months = Array.from(
  { length: 12 },
  (_, i) => i + 1
)

const days = Array.from(
  { length: 31 },
  (_, i) => i + 1
)

onMounted(() => {

  const saved =
    localStorage.getItem('workouts')

  if (saved) {

    workouts.value =
      JSON.parse(saved)
  }
})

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

const sunday = new Date(monday)

sunday.setDate(
  monday.getDate() + 6
)

const isThisWeek = (workout) => {

  const workoutDate =
    new Date(
      `${workout.year}-${workout.month}-${workout.day}`
    )

  return (
    workoutDate >= monday &&
    workoutDate <= sunday
  )
}

const weeklyWorkouts = computed(() => {

  return workouts.value.filter(item =>
    isThisWeek(item)
  )
})

const filteredWorkouts = computed(() => {

  return weeklyWorkouts.value.filter(item => {

    const matchSearch =
      item.name
        .toLowerCase()
        .includes(
          search.value.toLowerCase()
        )

    const matchCategory =
      filterCategory.value === 'All'
      ||
      item.category ===
      filterCategory.value

    return (
      matchSearch &&
      matchCategory
    )
  })
})

const totalCalories = computed(() => {

  return weeklyWorkouts.value.reduce(
    (sum, item) =>
      sum + Number(item.calories),
    0
  )
})

const totalDuration = computed(() => {

  return weeklyWorkouts.value.reduce(
    (sum, item) =>
      sum + Number(item.duration),
    0
  )
})

const openModal = () => {

  resetForm()

  showModal.value = true
}

const closeModal = () => {

  showModal.value = false
}

const resetForm = () => {

  editingId.value = null

  workoutName.value = ''

  selectedCategory.value =
    'Strength'

  duration.value = ''

  calories.value = ''

  selectedYear.value =
    currentYear

  selectedMonth.value =
    new Date().getMonth() + 1

  selectedDay.value =
    new Date().getDate()
}

const addWorkout = () => {

  if (
    !workoutName.value ||
    !duration.value ||
    !calories.value
  ) {
    return
  }

  const newWorkout = {

    id: editingId.value || Date.now(),

    name: workoutName.value,

    category:
    selectedCategory.value,

    duration:
      Number(duration.value),

    calories:
      Number(calories.value),

    year:
      Number(selectedYear.value),

    month:
      Number(selectedMonth.value),

    day:
      Number(selectedDay.value)

  }

  if (editingId.value) {

    const index =
      workouts.value.findIndex(
        item =>
          item.id ===
          editingId.value
      )

    workouts.value[index] =
      newWorkout

  } else {

    workouts.value.push(
      newWorkout
    )
  }

  localStorage.setItem(
    'workouts',
    JSON.stringify(
      workouts.value
    )
  )

  closeModal()
}

const editWorkout = (workout) => {

  editingId.value = workout.id

  workoutName.value =
    workout.name

  selectedCategory.value =
    workout.category

  duration.value =
    workout.duration

  calories.value =
    workout.calories

  selectedYear.value =
    workout.year

  selectedMonth.value =
    workout.month

  selectedDay.value =
    workout.day

  showModal.value = true
}

const deleteWorkout = (id) => {

  workouts.value =
    workouts.value.filter(
      item => item.id !== id
    )

  localStorage.setItem(
    'workouts',
    JSON.stringify(
      workouts.value
    )
  )
}

</script>

<template>

  <div class="workouts-page">

    <div class="top-bar">

      <div>
        <h1>Workouts</h1>

        <p>
          Track and manage your workouts.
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
          <h4>Total Workouts</h4>

          <h1>
            {{ weeklyWorkouts.length }}
          </h1>

          <p>This Week</p>
        </div>

      </div>

      <div class="stat-card">

        <div class="icon-circle"></div>

        <div>
          <h4>Total Duration</h4>

          <h1>
            {{ totalDuration }} min
          </h1>

          <p>This Week</p>
        </div>

      </div>

      <div class="stat-card">

        <div class="icon-circle"></div>

        <div>
          <h4>Total Calories</h4>

          <h1>
            {{ totalCalories }}
          </h1>

          <p>This Week</p>
        </div>

      </div>

    </div>

    <div class="table-card">

      <div class="table-top">

        <input
          v-model="search"
          type="text"
          placeholder="Search workouts..."
          class="search"
        />

        <div class="table-actions">

          <select
            v-model="filterCategory"
            class="filter"
          >

            <option value="All">
              All
            </option>

            <option
              v-for="item in categories"
              :key="item"
              :value="item"
            >
              {{ item }}
            </option>

          </select>

          <button
            class="add-btn"
            @click="openModal"
          >
            + Add Workout
          </button>

        </div>

      </div>

      <table>

        <thead>

        <tr>

          <th>#</th>

          <th>
            Workout Name
          </th>

          <th>Category</th>

          <th>Duration</th>

          <th>Calories</th>

          <th>Date</th>

          <th>Actions</th>

        </tr>

        </thead>

        <tbody>

        <tr
          v-for="(workout,index)
          in filteredWorkouts"
          :key="workout.id"
        >

          <td>
            {{ index + 1 }}
          </td>

          <td>

            <div class="workout-name">

              <div
                class="mini-circle"
              ></div>

              <div>

                <strong>
                  {{ workout.name }}
                </strong>

                <p>
                  Workout Activity
                </p>

              </div>

            </div>

          </td>

          <td>

            <span class="badge">
              {{ workout.category }}
            </span>

          </td>

          <td>
            {{ workout.duration }} min
          </td>

          <td>
            {{ workout.calories }} kcal
          </td>

          <td>

            {{ workout.year }}/{{ workout.month }}/{{ workout.day }}

          </td>

          <td>

            <div class="actions">

              <button
                class="view-btn"
              >
                View
              </button>

              <button
                class="edit-btn"
                @click="
                  editWorkout(workout)
                "
              >
                Edit
              </button>

              <button
                class="delete-btn"
                @click="
                  deleteWorkout(
                    workout.id
                  )
                "
              >
                Delete
              </button>

            </div>

          </td>

        </tr>

        </tbody>

      </table>

    </div>

    <div
      v-if="showModal"
      class="modal-overlay"
    >

      <div class="modal">

        <h2>Add Workout</h2>

        <input
          v-model="workoutName"
          type="text"
          placeholder="Workout Name"
        />

        <select
          v-model="selectedCategory"
        >

          <option
            v-for="item in categories"
            :key="item"
            :value="item"
          >
            {{ item }}
          </option>

        </select>

        <input
          v-model="duration"
          type="number"
          placeholder="Duration"
        />

        <input
          v-model="calories"
          type="number"
          placeholder="Calories"
        />

        <div class="date-row">

          <select
            v-model="selectedYear"
          >

            <option
              v-for="year in years"
              :key="year"
              :value="year"
            >
              {{ year }}
            </option>

          </select>

          <select
            v-model="selectedMonth"
          >

            <option
              v-for="month in months"
              :key="month"
              :value="month"
            >
              {{ month }}
            </option>

          </select>

          <select
            v-model="selectedDay"
          >

            <option
              v-for="day in days"
              :key="day"
              :value="day"
            >
              {{ day }}
            </option>

          </select>

        </div>

        <div class="modal-actions">

          <button
            class="cancel-btn"
            @click="closeModal"
          >
            Cancel
          </button>

          <button
            class="save-btn"
            @click="addWorkout"
          >
            Save Workout
          </button>

        </div>

      </div>

    </div>

  </div>

</template>

<style scoped>

.workouts-page{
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
  grid-template-columns:repeat(3,1fr);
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

.table-card{
  margin-top:30px;

  background:white;

  border:1px solid #ddd;

  border-radius:24px;

  padding:24px;
}

.table-top{
  display:flex;
  justify-content:space-between;
  margin-bottom:20px;
}

.search{
  width:320px;
  padding:14px;
  border:1px solid #ddd;
  border-radius:14px;
}

.table-actions{
  display:flex;
  gap:14px;
}

.filter{
  padding:14px;
  border-radius:14px;
  border:1px solid #ddd;
}

.add-btn{
  background:black;
  color:white;
  border:none;
  padding:14px 22px;
  border-radius:14px;
  cursor:pointer;
}

table{
  width:100%;
  border-collapse:collapse;
}

th,td{
  padding:18px;
  border-bottom:1px solid #eee;
  text-align:left;
}

.workout-name{
  display:flex;
  align-items:center;
  gap:14px;
}

.mini-circle{
  width:40px;
  height:40px;
  border-radius:50%;
  border:2px solid black;
}

.badge{
  padding:8px 12px;
  border-radius:12px;
  background:#f4f4f4;
}

.actions{
  display:flex;
  gap:10px;
}

.view-btn,
.edit-btn,
.delete-btn{
  border:none;
  padding:10px 14px;
  border-radius:10px;
  cursor:pointer;
}

.view-btn{
  background:#eee;
}

.edit-btn{
  background:#ddd;
}

.delete-btn{
  background:red;
  color:white;
}

.modal-overlay{
  position:fixed;
  inset:0;
  background:rgba(0,0,0,0.4);

  display:flex;
  align-items:center;
  justify-content:center;
}

.modal{
  width:560px;
  background:white;
  border-radius:28px;
  padding:40px;

  display:flex;
  flex-direction:column;
  gap:20px;
}

.modal input,
.modal select{
  padding:18px;
  border:1px solid #ddd;
  border-radius:16px;
}

.date-row{
  display:grid;
  grid-template-columns:1fr 1fr 1fr;
  gap:14px;
}

.modal-actions{
  display:flex;
  justify-content:flex-end;
  gap:14px;
}

.cancel-btn{
  background:#eee;
  border:none;
  padding:14px 22px;
  border-radius:14px;
}

.save-btn{
  background:black;
  color:white;
  border:none;
  padding:14px 22px;
  border-radius:14px;
}

@media (max-width:1100px){

  .stats-grid{
    grid-template-columns:1fr;
  }

}

</style>
