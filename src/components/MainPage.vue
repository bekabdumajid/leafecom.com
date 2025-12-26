<script setup>
import {ref} from "vue";

const isMenuOpen = ref(false);

const toggleMenu = () => {
    isMenuOpen.value = !isMenuOpen.value;
}
</script>

<template>
    <div class="bg-[#DDFFC4] min-h-screen">

        <!-- HEADER -->
        <div class="flex justify-center pt-6 px-6">
            <header
                class="relative flex items-center justify-between
               w-full max-w-[1260px]
               h-20 px-6
               bg-[#f0fdfc]
               rounded-[41px]
               border border-white"
            >

                <!-- Logo -->
                <div class="font-outfit font-bold text-xl flex justify-center sm:flex">
                    <span class="text-green-400">Eco</span>
                    <span class="text-green-700">Agency</span>
                </div>

                <!-- DESKTOP MENU -->
                <nav class="hidden cursor-pointer sm:flex sm:gap-4 md:gap-12 lg:gap-16 sm:text-[16px] md:text-lg">
                    <router-link to="/aboutUs">About us</router-link>
                    <router-link to="/services">Services</router-link>
                    <router-link to="/projects">Projects</router-link>
                    <router-link to="/contact">Contact</router-link>
                </nav>

                <!-- DESKTOP BUTTON -->
                <a
                    href="#"
                    class="hidden cursor-pointer sm:flex
                 w-[138px] h-12
                 bg-black text-white
                 justify-center items-center
                 rounded-[42px]
                 font-semibold"
                >
                    Book a call
                </a>

                <!-- HAMBURGER (MOBILE) -->
                <button
                    @click="toggleMenu"
                    class="sm:hidden cursor-pointer flex flex-col gap-1"
                >
                    <span class="w-6 h-0.5 bg-black"></span>
                    <span class="w-6 h-0.5 bg-black"></span>
                    <span class="w-6 h-0.5 bg-black"></span>
                </button>

                <div
                    v-if="isMenuOpen"
                    @click="isMenuOpen = false"
                    class="fixed inset-0 z-40 sm:hidden"
                ></div>

                <!-- MOBILE DROPDOWN -->
                <div
                    v-if="isMenuOpen"
                    @click.stop
                    class="absolute top-24 left-1/2 -translate-x-1/2
                 w-[90%]
                 bg-[#f0fdfc]
                 rounded-2xl
                 shadow-lg
                 p-6
                 flex flex-col gap-4
                 lg:hidden cursor-pointer"
                >
                    <router-link @click="isMenuOpen = false" to="/aboutUs">About us</router-link>
                    <router-link @click="isMenuOpen = false" to="/services">Services</router-link>
                    <router-link @click="isMenuOpen = false" to="/projects">Projects</router-link>
                    <router-link @click="isMenuOpen = false" to="/contact">Contact</router-link>

                    <a
                        href="#"
                        class="mt-4 w-full h-12
                   bg-black text-white
                   flex justify-center items-center
                   rounded-[42px]"
                    >
                        Book a call
                    </a>
                </div>

            </header>
        </div>

        <!-- HERO SECTION -->
        <div class="flex justify-center mt-20">
            <div
                class="flex flex-col lg:flex-row
               gap-16
               w-full max-w-[1260px]
               px-6
               items-center"
            >

                <!-- TEXT -->
                <div class="w-full lg:w-1/2 space-y-6 text-center lg:text-left">
                    <h1
                        class="font-outfit font-bold
                   text-3xl sm:text-4xl lg:text-[56px]
                   leading-tight"
                    >
                        Purpose-Driven Marketing for Sustainable Brands
                    </h1>

                    <p class="font-poppins text-base sm:text-lg">
                        We help eco-conscious brands grow through intentional content,
                        ethical marketing, and long-term strategy.
                    </p>
                </div>

                <!-- IMAGE -->
                <div class="w-full lg:w-1/2 flex justify-center first-img">
                    <img
                        src="/first.png"
                        alt=""
                        class="w-full max-w-[640px] lg:max-w-[520px] h-auto"
                    />
                </div>

            </div>
        </div>

    </div>
</template>

<style scoped>
.first-img img {
    filter: drop-shadow(10px 78px 85px rgba(1, 246, 111, 0.23)) drop-shadow(10px 154px 154px rgba(49, 251, 2, 0.2));
}
</style>