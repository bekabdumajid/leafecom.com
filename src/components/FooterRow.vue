<script setup>

</script>

<template>
    <div class="bg-[#191F00] text-gray-400 md:py-16">
        <!-- Container with mx-30 on large screens -->
        <div class="md:mx-10 lg:mx-40 py-6">
            <!-- Top section with logo and back to top -->
            <div class="flex flex-col md:flex-row justify-between items-center pb-8 gap-4">
                <h1 class="font-outfit font-bold text-xl md:text-4xl flex justify-center sm:flex">
                    <span class="text-green-400">Eco</span>
                    <span class="text-green-600">Agency</span>
                </h1>
                <a class="hover:text-gray-300 flex items-center" href="#">
                    <span>Back to top</span>
                    <i class="fas fa-arrow-up ml-2"></i>
                </a>
            </div>

            <!-- Bottom section with copyright and social links -->
            <div class="flex flex-col sm:flex-row items-center justify-center border-t border-gray-700 pt-6 gap-4">
                <span class="order-2 sm:order-1 text-sm md:text-base">
                    &copy; 2025 EcoAgency. All rights reserved.
                </span>

                <div class="order-1 ml-5 flex gap-4">
                    <a
                        class="hover:text-blue-400 flex items-center"
                        href="https://www.linkedin.com/in/muzaffar-fatkhiddinov-8365a039a?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app"
                        target="_blank">
                        <i class="fab fa-linkedin text-xl text-linkedin"></i>
                        <span class="ml-2">LinkedIn</span>
                    </a>
                    <!--                    <a class="hover:text-blue-500 flex items-center" href="https://www.facebook.com/share/19pZSqWooW/"-->
                    <!--                       target="_blank">-->
                    <!--                        <i class="fab fa-facebook text-xl md:text-lg text-facebook"></i>-->
                    <!--                        <span class="ml-2 hidden sm:inline">Facebook</span>-->
                    <!--                    </a>-->
                    <!--                    <a class="hover:text-pink-500 flex items-center"-->
                    <!--                       href="https://www.instagram.com/muzaffar_fatkhiddinov?igsh=MWN6YW85dmt1MzRqZA==" target="_blank">-->
                    <!--                        <i class="fab fa-instagram text-xl md:text-lg text-instagram"></i>-->
                    <!--                        <span class="ml-2 hidden sm:inline">Instagram</span>-->
                    <!--                    </a>-->
                </div>
            </div>
        </div>
    </div>
</template>

<style scoped>

</style>