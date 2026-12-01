<template>
    <div class="font-custom bg-black text-grey">
        <MainHeader />
        <main>
            <HeroSection />
            <About ref="about" />
            <Skills ref="skills" />
            <Experience ref="experience" />
            <Projects ref="projects" />
            <Philosophy ref="philosophy" />
            <Contact ref="contact" />
        </main>
        <MainFooter />
    </div>
</template>

<script setup lang="ts">
type SectionRef = { $el: HTMLElement } | null;

const about = useTemplateRef<SectionRef>('about');
const skills = useTemplateRef<SectionRef>('skills');
const experience = useTemplateRef<SectionRef>('experience');
const projects = useTemplateRef<SectionRef>('projects');
const philosophy = useTemplateRef<SectionRef>('philosophy');
const contact = useTemplateRef<SectionRef>('contact');

useScrollReveal(about);
useScrollReveal(skills);
useScrollReveal(experience);
useScrollReveal(projects);
useScrollReveal(philosophy);
useScrollReveal(contact);

useHead({
    htmlAttrs: { lang: 'en' },
});

useSeoMeta({
    title: 'Vlad Horobets — Fullstack Developer',
    description: 'Fullstack Developer specializing in Vue.js, Nuxt, React, Next, Node, Express, Nest. Building scalable, high-performance web applications with 6+ years of experience.',
    ogTitle: 'Vlad Horobets — Fullstack Developer',
    ogDescription: 'Fullstack Developer specializing in Vue.js, Nuxt, React, Next, Node, Express, Nest',
    ogType: 'website',
    twitterCard: 'summary_large_image',
    twitterTitle: 'Vlad Horobets — Fullstack Developer',
    twitterDescription: 'Fullstack Developer specializing in Vue.js, Nuxt, React, Next, Node, Express, Nest.',
});
</script>
