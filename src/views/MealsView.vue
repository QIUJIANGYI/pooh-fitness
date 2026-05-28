<script setup>

import { ref, computed, onMounted } from 'vue'

const meals = ref([])

const showModal = ref(false)

const editingId = ref(null)

const selectedMealType = ref('Breakfast')

const foodName = ref('')

const calories = ref('')

const protein = ref('')

const carbs = ref('')

const fat = ref('')

const selectedHour = ref('08')

const selectedMinute = ref('00')

const selectedYear = ref(
  new Date().getFullYear()
)

const selectedMonth = ref(
  new Date().getMonth() + 1
)

const selectedDay = ref(
  new Date().getDate()
)

const mealTypes = [
  'Breakfast',
  'Lunch',
  'Dinner',
  'Snack'
]

const hours = Array.from(
  { length: 24 },
  (_, i) =>
    String(i).padStart(2, '0')
)

const minutes = Array.from(
  { length: 60 },
  (_, i) =>
    String(i).padStart(2, '0')
)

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
    localStorage.getItem('meals')

  if (saved) {

    meals.value =
      JSON.parse(saved)
  }
})

const today = new Date()

const isToday = (meal) => {

  const mealDate =
    new Date(
      `${meal.year}-${meal.month}-${meal.day}`
    )

  return (
    mealDate.getFullYear() ===
    today.getFullYear()
    &&
    mealDate.getMonth() ===
    today.getMonth()
    &&
    mealDate.getDate() ===
    today.getDate()
  )
}

const todayMeals = computed(() => {

  return meals.value.filter(item =>
    isToday(item)
  )
})

const totalCalories = computed(() => {

  return todayMeals.value.reduce(
    (sum, item) =>
      sum + Number(item.calories),
    0
  )
})

const totalProtein = computed(() => {

  return todayMeals.value.reduce(
    (sum, item) =>
      sum + Number(item.protein),
    0
  )
})

const totalMeals = computed(() => {

  return todayMeals.value.length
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

  selectedMealType.value =
    'Breakfast'

  foodName.value = ''

  calories.value = ''

  protein.value = ''

  carbs.value = ''

  fat.value = ''

  selectedHour.value = '08'

  selectedMinute.value = '00'
}

const addMeal = () => {

  if (
    !foodName.value ||
    !calories.value
  ) {
    return
  }

  const newMeal = {

    id: editingId.value || Date.now(),

    type:
    selectedMealType.value,

    food:
    foodName.value,

    calories:
      Number(calories.value),

    protein:
      Number(protein.value),

    carbs:
      Number(carbs.value),

    fat:
      Number(fat.value),

    hour:
    selectedHour.value,

    minute:
    selectedMinute.value,

    year:
      Number(selectedYear.value),

    month:
      Number(selectedMonth.value),

    day:
      Number(selectedDay.value)

  }

  if (editingId.value) {

    const index =
      meals.value.findIndex(
        item =>
          item.id ===
          editingId.value
      )

    meals.value[index] =
      newMeal

  } else {

    meals.value.push(newMeal)
  }

  localStorage.setItem(
    'meals',
    JSON.stringify(
      meals.value
    )
  )

  closeModal()
}

const editMeal = (meal) => {

  editingId.value = meal.id

  selectedMealType.value =
    meal.type

  foodName.value =
    meal.food

  calories.value =
    meal.calories

  protein.value =
    meal.protein

  carbs.value =
    meal.carbs

  fat.value =
    meal.fat

  selectedHour.value =
    meal.hour

  selectedMinute.value =
    meal.minute

  selectedYear.value =
    meal.year

  selectedMonth.value =
    meal.month

  selectedDay.value =
    meal.day

  showModal.value = true
}

const deleteMeal = (id) => {

  meals.value =
    meals.value.filter(
      item => item.id !== id
    )

  localStorage.setItem(
    'meals',
    JSON.stringify(
      meals.value
    )
  )
}

</script>

<template>

  <div class="meals-page">

    <div class="top-bar">

      <div>

        <h1>Meals</h1>

        <p>
          Track and manage your daily meals and nutrition.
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

        <div>
          <h4>Total Calories</h4>

          <h1>
            {{ totalCalories }}
            kcal
          </h1>

          <p>Today</p>
        </div>

      </div>

      <div class="stat-card">

        <div>
          <h4>Meals Logged</h4>

          <h1>
            {{ totalMeals }}
          </h1>

          <p>Today</p>
        </div>

      </div>

      <div class="stat-card">

        <div>
          <h4>Daily Goal</h4>

          <h1>2800 kcal</h1>

          <p>
            {{
              Math.max(
                2800 - totalCalories,
                0
              )
            }}
            kcal remaining
          </p>
        </div>

      </div>

      <div class="stat-card">

        <div>
          <h4>Protein Intake</h4>

          <h1>
            {{ totalProtein }} g
          </h1>

          <p>Today</p>
        </div>

      </div>

    </div>

    <div class="table-card">

      <div class="table-top">

        <button
          class="add-btn"
          @click="openModal"
        >
          + Add Meal
        </button>

      </div>

      <table>

        <thead>

        <tr>

          <th>Meal</th>

          <th>Foods</th>

          <th>Calories</th>

          <th>Protein</th>

          <th>Carbs</th>

          <th>Fat</th>

          <th>Time</th>

          <th>Actions</th>

        </tr>

        </thead>

        <tbody>

        <tr
          v-for="meal in todayMeals"
          :key="meal.id"
        >

          <td>
            {{ meal.type }}
          </td>

          <td>
            {{ meal.food }}
          </td>

          <td>
            {{ meal.calories }} kcal
          </td>

          <td>
            {{ meal.protein }} g
          </td>

          <td>
            {{ meal.carbs }} g
          </td>

          <td>
            {{ meal.fat }} g
          </td>

          <td>

            {{ meal.hour }}:{{ meal.minute }}

          </td>

          <td>

            <div class="actions">

              <button
                class="edit-btn"
                @click="
                  editMeal(meal)
                "
              >
                Edit
              </button>

              <button
                class="delete-btn"
                @click="
                  deleteMeal(meal.id)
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

        <h2>Add Meal</h2>

        <select
          v-model="selectedMealType"
        >

          <option
            v-for="item in mealTypes"
            :key="item"
            :value="item"
          >
            {{ item }}
          </option>

        </select>

        <input
          v-model="foodName"
          type="text"
          placeholder="Food Name"
        />

        <input
          v-model="calories"
          type="number"
          placeholder="Calories"
        />

        <input
          v-model="protein"
          type="number"
          placeholder="Protein"
        />

        <input
          v-model="carbs"
          type="number"
          placeholder="Carbs"
        />

        <input
          v-model="fat"
          type="number"
          placeholder="Fat"
        />

        <div class="time-row">

          <select
            v-model="selectedHour"
          >

            <option
              v-for="hour in hours"
              :key="hour"
              :value="hour"
            >
              {{ hour }}
            </option>

          </select>

          <select
            v-model="selectedMinute"
          >

            <option
              v-for="minute in minutes"
              :key="minute"
              :value="minute"
            >
              {{ minute }}
            </option>

          </select>

        </div>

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
            @click="addMeal"
          >
            Save Meal
          </button>

        </div>

      </div>

    </div>

  </div>

</template>

<style scoped>

.meals-page{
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
  justify-content:flex-end;
  margin-bottom:20px;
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

.actions{
  display:flex;
  gap:10px;
}

.edit-btn,
.delete-btn{
  border:none;
  padding:10px 14px;
  border-radius:10px;
  cursor:pointer;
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

.time-row,
.date-row{
  display:grid;
  grid-template-columns:1fr 1fr;
  gap:14px;
}

.date-row{
  grid-template-columns:1fr 1fr 1fr;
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
