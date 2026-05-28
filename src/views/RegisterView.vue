
<script setup>

import { ref } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()
const form = ref({
  fullname: '',
  email: '',
  password: '',
  confirmPassword: ''
})

const handleRegister = () => {
  if (
    !form.value.fullname ||
    !form.value.email ||
    !form.value.password ||
    !form.value.confirmPassword
  ) {
    alert('Please fill in all fields')
    return
  }

  if (form.value.password !== form.value.confirmPassword) {
    alert('Passwords do not match')
    return
  }

  router.push('/dashboard')
}
</script>

<template>
  <div class="register-page">
    <div class="left-panel">
      <h1>Workout & Meal Logger System</h1>

      <p>
        Track your workouts. Log your meals. Achieve your goals.
      </p>
    </div>

    <div class="right-panel">
      <div class="register-card">
        <h2>Create Your Account</h2>

        <p class="subtitle">
          Join us today and start your journey
        </p>

        <div class="form-group">
          <label>Full Name</label>

          <input
            v-model="form.fullname"
            type="text"
            placeholder="Enter your full name"
          />
        </div>

        <div class="form-group">
          <label>Email Address</label>

          <input
            v-model="form.email"
            type="email"
            placeholder="Enter your email"
          />
        </div>

        <div class="form-group">
          <label>Password</label>

          <input
            v-model="form.password"
            type="password"
            placeholder="Enter your password"
          />
        </div>

        <div class="form-group">
          <label>Confirm Password</label>

          <input
            v-model="form.confirmPassword"
            type="password"
            placeholder="Confirm your password"
          />
        </div>

        <div class="checkbox-group">
          <input type="checkbox" />

          <span>
            I agree to the Terms of Service and Privacy Policy
          </span>
        </div>

        <button @click="handleRegister">
          Sign Up
        </button>

        <div class="login-link">
          Already have an account?
          <a href="#">Log in</a>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.register-page {
  display: flex;
  min-height: 100vh;
  font-family: Arial, sans-serif;
}

.left-panel {
  flex: 1;
  border-right: 1px solid #ccc;

  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;

  padding: 40px;
  text-align: center;
}

.left-panel h1 {
  font-size: 60px;
  max-width: 500px;
  margin-bottom: 20px;
}

.left-panel p {
  font-size: 20px;
  color: #555;
}

.right-panel {
  flex: 1;

  display: flex;
  justify-content: center;
  align-items: center;

  padding: 40px;
}

.register-card {
  width: 100%;
  max-width: 550px;

  border: 1px solid #000;
  border-radius: 20px;

  padding: 50px;
}

.register-card h2 {
  text-align: center;
  font-size: 48px;
  margin-bottom: 10px;
}

.subtitle {
  text-align: center;
  margin-bottom: 40px;
  color: #666;
  font-size: 20px;
}

.form-group {
  margin-bottom: 25px;
}

.form-group label {
  display: block;
  margin-bottom: 10px;
  font-weight: bold;
  font-size: 18px;
}

.form-group input {
  width: 100%;
  padding: 18px;
  border-radius: 12px;
  border: 1px solid #000;
  font-size: 18px;
  box-sizing: border-box;
}

.checkbox-group {
  display: flex;
  align-items: center;
  gap: 10px;

  margin-bottom: 30px;
}

button {
  width: 100%;
  padding: 18px;

  border: none;
  border-radius: 12px;

  background: black;
  color: white;

  font-size: 22px;
  cursor: pointer;
}

.login-link {
  text-align: center;
  margin-top: 30px;
}

.login-link a {
  color: black;
  font-weight: bold;
}

@media (max-width: 900px) {
  .register-page {
    flex-direction: column;
  }

  .left-panel {
    border-right: none;
    border-bottom: 1px solid #ccc;
  }

  .left-panel h1 {
    font-size: 40px;
  }

  .register-card {
    padding: 30px;
  }

  .register-card h2 {
    font-size: 36px;
  }
}
</style>

