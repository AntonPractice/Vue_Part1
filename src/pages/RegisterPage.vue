<template>
  <v-row justify="center">
    <v-col cols="12" sm="8" md="6" lg="4">
      <v-card>
        <v-card-title class="text-h5">Регистрация</v-card-title>
        <v-card-text>
          <v-form @submit.prevent="handleRegister">
            <v-text-field
              v-model="name"
              label="Имя"
              required
            ></v-text-field>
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
            <v-text-field
              v-model="confirmPassword"
              label="Подтвердите пароль"
              type="password"
              required
              :rules="[confirmPasswordRule]"
            ></v-text-field>
          </v-form>
        </v-card-text>
        <v-card-actions>
          <v-spacer></v-spacer>
          <v-btn color="primary" type="submit" @click="handleRegister">
            Зарегистрироваться
          </v-btn>
        </v-card-actions>
      </v-card>
    </v-col>
  </v-row>
</template>

<script setup lang="ts">
import { ref } from 'vue';

const name = ref('');
const email = ref('');
const password = ref('');
const confirmPassword = ref('');

const confirmPasswordRule = (value: string) => value === password.value || 'Пароли должны совпадать';

function handleRegister() {
  alert(`Зарегистрирован ${name.value} `);
}
</script>