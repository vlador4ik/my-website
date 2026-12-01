<template>
    <header class="p-4 relative">
        <div class="container mx-auto flex items-center justify-between">
            <button type="button" @click="toggleMenu" class="md:hidden flex items-center" :aria-expanded="isMenuOpen"
                aria-controls="mobile-nav" aria-label="Toggle menu">
                <component :is="isMenuOpen ? X : Menu" :size="24" />
            </button>
            <nav class="max-md:absolute left-0 right-0 md:top-full md:flex md:justify-center">
                <ul class="hidden md:flex gap-8">
                    <li v-for="item in navItems" :key="item.label">
                        <a class="text-grey hover:text-primary transition-colors" :href="item.href"
                            :aria-current="isActive(item.href) ? 'page' : undefined">{{ item.label }}</a>
                    </li>
                </ul>
            </nav>
            <a href="#contact"
                class="text-base p-2 px-6 bg-gradient-to-b from-primary to-secondary rounded-full hover:scale-110 transition-transform">
                <span class="text-white">Let's Talk</span>
            </a>
        </div>

        <!-- Mobile animated menu -->
        <div class="absolute left-0 right-0 top-full flex justify-center md:hidden">
            <ul id="mobile-nav"
                class="w-full max-w-2xl my-2 mx-4 py-2 scale-y-0 opacity-0 pointer-events-none overflow-hidden rounded-xl bg-gradient-to-t from-primary to-black origin-top shadow-[0_8px_24px_rgba(15,23,42,0.08)] [transition:transform_320ms_cubic-bezier(.2,.9,.2,1),opacity_220ms_ease]"
                :class="{ 'open scale-y-100 opacity-100 pointer-events-auto z-20': isMenuOpen }">
                <li v-for="(item, i) in navItems"
                    class="list-none px-5 py-3 transition-[transform,opacity] duration-[260ms] text-center ease-[ease]"
                    :key="item.label" :style="itemStyle(i)">
                    <a @click="toggleMenu" :href="item.href" class="text-white block"
                        :aria-current="isActive(item.href) ? 'page' : undefined">{{
                            item.label }}</a>
                </li>
            </ul>
        </div>
    </header>
</template>

<script setup lang="ts">
import { Menu, X } from 'lucide-vue-next';
import { navItems } from '~/data/navigation';

const route = useRoute();
const isMenuOpen = ref(false);

const toggleMenu = () => {
    isMenuOpen.value = !isMenuOpen.value;
};

const isActive = (href: string) => {
    if (href.startsWith('#')) {
        return route.hash === href;
    }
    return route.path === href;
};

const itemStyle = (i: number) => ({
    transitionDelay: isMenuOpen.value ? `${i * 60}ms` : '0ms',
});
</script>

<style lang="scss">
.mobile-menu-wrap {
    position: absolute;
    left: 0;
    right: 0;
    top: 100%;
    z-index: 40;
    display: flex;
    justify-content: center;
    pointer-events: none;
}

.mobile-menu {
    width: 100%;
    max-width: 42rem;
    background: white;
    box-shadow: 0 8px 24px rgba(15, 23, 42, 0.08);
    border-radius: 12px;
    transform-origin: top center;
    transform: scaleY(0);
    opacity: 0;
    transition: transform 320ms cubic-bezier(.2, .9, .2, 1), opacity 220ms ease;
    overflow: hidden;
    pointer-events: none;
    padding: 0.5rem 0;
    margin: 0.5rem 1rem;
}

.mobile-menu.open {
    transform: scaleY(1);
    opacity: 1;
    pointer-events: auto;
}

.mobile-menu li {
    list-style: none;
    padding: 0.75rem 1.25rem;
    opacity: 0;
    transform: translateY(-6px);
    transition: transform 260ms ease, opacity 260ms ease;
}

.mobile-menu.open li {
    opacity: 1;
    transform: translateY(0);
}
</style>
