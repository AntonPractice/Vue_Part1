<template>
  <v-row justify="center">
    <v-col cols="12" sm="8" md="6" lg="4">
      <v-card>
        <v-card-title class="text-h5">Вход</v-card-title>
        <v-card-text>
          <v-form @submit.prevent="handleLogin">
            <v-text-field
              v-model="email"
              label="Эл. почта"
              type="email"
              required
            ></v-text-field>
            <v-text-field
              v-model="password"
              label="Пароль"
              type="password"
              required
            ></v-text-field>
          </v-form>
        </v-card-text>
        <v-card-actions>
          <v-spacer></v-spacer>
          <v-btn color="primary" type="submit" @click="handleLogin">Войти</v-btn>
        </v-card-actions>
      </v-card>
    </v-col>
  </v-row>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useAuth } from '@/stores/auth';

const email = ref('');
const password = ref('');
const { login } = useAuth();

function handleLogin() {
  login({ email: email.value, password: password.value });
  alert('Выполнен вход (демо)');
}
</script>