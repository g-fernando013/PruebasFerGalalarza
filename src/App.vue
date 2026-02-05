<template>
  <main class="page">
    <header class="hero">
      <div>
        <p class="pill">Promoción activa</p>
        <h1>Genera tu QR para descargar la propaganda de desayunos</h1>
        <p class="subtitle">
          Ingresa un mensaje o URL, genera el código QR y comparte el material
          promocional listo para descargar.
        </p>
      </div>
      <div class="promo-card">
        <img src="/promo-desayuno.svg" alt="Promoción de desayunos" />
        <div class="promo-actions">
          <a class="button" :href="promoDownloadUrl">Descargar propaganda</a>
        </div>
      </div>
    </header>

    <section class="panel">
      <form class="qr-form" @submit.prevent="generateQr">
        <label>
          Texto o enlace
          <input
            v-model="qrText"
            type="text"
            placeholder="https://tudominio.com/desayunos"
            required
          />
        </label>
        <button class="button" type="submit" :disabled="loading">
          {{ loading ? "Generando..." : "Generar QR" }}
        </button>
      </form>

      <div class="qr-output" v-if="qrImage">
        <h2>Tu código QR</h2>
        <img :src="qrImage" alt="Código QR generado" />
        <a class="link" :href="qrImage" download="codigo-qr.png">
          Descargar QR
        </a>
      </div>
    </section>
  </main>
</template>

<script setup>
import { ref } from "vue";

const qrText = ref("Promoción de desayunos - 2x1 en café + medialuna");
const qrImage = ref("");
const loading = ref(false);

const promoDownloadUrl = "/api/promo";

const generateQr = async () => {
  loading.value = true;
  try {
    const response = await fetch(`/api/qr?text=${encodeURIComponent(qrText.value)}`);
    if (!response.ok) {
      throw new Error("No se pudo generar el QR");
    }
    const blob = await response.blob();
    qrImage.value = URL.createObjectURL(blob);
  } catch (error) {
    qrImage.value = "";
    console.error(error);
    alert("Ocurrió un error al generar el QR.");
  } finally {
    loading.value = false;
  }
};
</script>
