<template>
  <main>
    <nav aria-label="breadcrumb">
      <ol class="breadcrumb">
        <li class="breadcrumb-item"><a href="/">Home</a></li>
        <li class="breadcrumb-item">
          <NuxtLink to="/products">Produtos</NuxtLink>
        </li>
        <li class="breadcrumb-item">
          <NuxtLink :to="`/products/${slug}`">{{ slug }}</NuxtLink>
        </li>
      </ol>
    </nav>

    <section>
      <div class="row">
        <article class="col-md-6">
          <div class="product-gallery">
            <div class="main-image">
              <!-- <img id="currentImage" src="img1.jpg" alt="Produto" /> -->
            </div>
            <div class="thumbnails">
              <!-- <img src="img1.jpg" onclick="changeImage(this)" alt="Produto" />
              <img src="img2.jpg" onclick="changeImage(this)" alt="Produto" />
              <img src="img3.jpg" onclick="changeImage(this)" alt="Produto" />
              <img src="img4.jpg" onclick="changeImage(this)" alt="Produto" /> -->
            </div>
          </div>
        </article>
        <article class="col-md-6"></article>
      </div>
    </section>
  </main>
</template>

<script setup lang="ts">
const route = useRoute();
const slug = route.params.slug;
</script>

<style scoped>
main {
  padding: 1.25rem 3rem;
}

.product-gallery {
  display: flex;
  gap: 10px;
}

.main-image {
  width: 400px;
  height: 400px;
  overflow: hidden;
  border: 1px solid #ccc;
  position: relative;
}

.main-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.3s ease;
  cursor: zoom-in;
}

.main-image img:hover {
  transform: scale(1.5);
}

.thumbnails {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.thumbnails img {
  width: 60px;
  height: 60px;
  object-fit: cover;
  cursor: pointer;
  border: 1px solid #ccc;
  transition: border 0.2s;
}

.thumbnails img:hover {
  border: 2px solid #000;
}
</style>
