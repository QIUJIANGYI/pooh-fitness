<template>

  <div class="sidebar">

    <!-- LOGO -->

    <div class="logo">

      POOH

    </div>

    <!-- NAVIGATION -->

    <nav class="nav-links">

      <router-link
        to="/"
        class="nav-item"
        active-class="active"
      >

        Dashboard

      </router-link>

      <router-link
        to="/workouts"
        class="nav-item"
        active-class="active"
      >

        Workouts

      </router-link>

      <router-link
        to="/meals"
        class="nav-item"
        active-class="active"
      >

        Meals

      </router-link>

      <router-link
        to="/statistics"
        class="nav-item"
        active-class="active"
      >

        Statistics

      </router-link>

      <router-link
        to="/water-tracker"
        class="nav-item"
        active-class="active"
      >

        Water Tracker

      </router-link>

      <router-link
        to="/profile"
        class="nav-item"
        active-class="active"
      >

        Profile

      </router-link>



    </nav>

    <!-- LOGOUT -->

    <div class="logout">

      Logout

    </div>

  </div>

</template>

<style scoped>

.sidebar{

  width:240px;

  min-height:100vh;

  background:white;

  border-right:1px solid #ddd;

  padding:24px;

  display:flex;

  flex-direction:column;

  justify-content:space-between;

  position:sticky;

  top:0;

}

/* =========================
   LOGO
========================= */

.logo{

  width:72px;
  height:72px;

  border-radius:50%;

  background:black;

  color:white;

  display:flex;

  align-items:center;

  justify-content:center;

  font-size:18px;

  font-weight:700;

  margin-bottom:40px;

}

/* =========================
   NAVIGATION
========================= */

.nav-links{

  display:flex;

  flex-direction:column;

  gap:14px;

  flex:1;

}

.nav-item{

  text-decoration:none;

  color:black;

  font-size:18px;

  font-weight:600;

  padding:16px 18px;

  border-radius:16px;

  transition:0.2s;

}

.nav-item:hover{

  background:#f3f3f3;

}

.active{

  background:#f1f1f1;

}

/* =========================
   LOGOUT
========================= */

.logout{

  margin-top:40px;

  color:red;

  font-size:18px;

  font-weight:700;

  cursor:pointer;

}

</style>
