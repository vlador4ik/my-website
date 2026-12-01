<template>
    <section id="about" aria-labelledby="about-title" class="container mx-auto px-4">
        <h2 id="about-title" class="section-title">About Me</h2>
        <p class="section-subtitle">
            Passionate about creating exceptional digital experiences
        </p>
        <div class="grid grid-cols-2 max-lg:grid-cols-1 gap-4 mt-8">
            <div class="flex justify-center">
                <img src="../assets/img/vlad-horobets.jpg"
                    class="rounded-lg max-w-lg max-lg:max-w-sm mr-5 max-lg:mr-0 max-sm:max-w-full"
                    alt="Vlad Horobets" />
            </div>
            <div>
                <p class="text-lg">I'm a <span class="text-primary">FullStack Developer</span> with 6 years of
                    experience building modern web applications. I specialize in <span
                        class="text-primary">Vue.js</span> and <span class="text-primary">Nuxt 3/4</span>, with a strong
                    focus on architecture, state management, and code quality.</p>
                <p class="text-lg">My approach combines technical excellence with product thinking. I believe in writing
                    code that's not just functional, but maintainable, scalable, and a joy to work with.</p>
                <div class="grid grid-cols-2 gap-4 mt-8">
                    <Card v-for="card in cards" :key="card.title" class="scroll-reveal-child">
                        <component :is="card.icon" class="text-primary" :size="32" />
                        <h3 class="text-4xl font-bold text-white mt-4 mb-1">{{ card.title }}</h3>
                        <p class="text-sm text-muted-foreground/80">
                            {{ card.description }}
                        </p>
                    </Card>
                </div>
            </div>
        </div>
    </section>
</template>

<script setup lang="ts">
import { cards } from '~/data/cards';
</script>
