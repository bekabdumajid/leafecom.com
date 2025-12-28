<script setup>

</script>

<template>
    <div class="py-16 px-7 bg-[#b1bed3]" id="team">
        <div class="grid gap-16">
            <div class="text-center">
                <h1 class="font-bold font-poppins text-3xl sm:text-4xl md:text-[56px]">
                    Our Team
                </h1>
            </div>
            <div class="grid text-black grid-cols-1 md:grid-cols-3 lg:grid-cols-3 gap-8 md:gap-6 lg:gap-8 xl:gap-12">
                <!-- Member 1 -->
                <div class="flex flex-col items-center text-center text-black">
                    <div
                        class="card shadow-lg shadow-black rounded-full size-40 sm:size-44 md:size-48 lg:size-52 overflow-hidden">
                        <img alt="..." class="object-cover w-full h-full" src="/UGCC.jpg">
                    </div>

                    <div class="space-y-3">
                        <h2 class="text-lg sm:text-xl font-medium mt-6"> Muzaffar Fatkhiddinov</h2>
                        <h3 class="text-red-600 text-base sm:text-lg">Client Success Manager</h3>

                        <p class="text-white text-xl ">
                            <i class="fas fa-location-dot mr-2 text-red-600"></i>Poland
                        </p>
                        <p class="text-sm sm:text-base md:h-44 lg:h-32">
                            Leads client relationships from onboarding to results. Ensures every project is aligned with
                            business goals, timelines, and performance metrics —
                            acting as the bridge between strategy, execution, and measurable growth.
                        </p>
                    </div>
                </div>

                <!-- Member 2 -->
                <div class="flex flex-col items-center text-center text-black">
                    <div
                        class="card shadow-lg shadow-black rounded-full size-40 sm:size-44 md:size-48 lg:size-52 overflow-hidden">
                        <img alt="..." class="object-cover w-full h-full" src="/UGC2.jpg">
                    </div>

                    <div class="space-y-3">
                        <h2 class="text-lg sm:text-xl font-medium mt-6">Mirzokhid Fazliddin</h2>
                        <h3 class="text-red-600 text-base sm:text-lg">Content & Brand Strategist</h3>

                        <p class="text-white text-xl ">
                            <i class="fas fa-location-dot mr-2 text-red-600"></i>South Korea
                        </p>

                        <p class="text-sm sm:text-base">
                            Builds clear brand narratives and content strategies for eco-conscious ecommerce brands.
                            Focuses on authenticity, clarity, and long-term trust that converts attention into loyalty.
                        </p>
                    </div>
                </div>

                <!-- Member 3 -->
                <div class="flex flex-col items-center text-center text-black">
                    <div
                        class="card shadow-lg shadow-black rounded-full size-40 sm:size-44 md:size-48 lg:size-52 overflow-hidden">
                        <img alt="Abror Abdumajid" class="object-cover w-full h-full" src="/UGC3.png">
                    </div>

                    <div class="space-y-3">
                        <h2 class="text-lg sm:text-xl font-medium mt-6">Abror Abdumajid</h2>
                        <h3 class="text-red-600 text-base sm:text-lg">Paid Media Specialist</h3>
                        <p class="text-white text-xl ">
                            <i class="fas fa-location-dot mr-2 text-red-600"></i>Poland
                        </p>
                        <p class="text-sm sm:text-base">
                            Manages and optimizes paid media across Meta & Google. Drives sustainable growth by reducing
                            CAC, improving ROAS, and scaling what performs.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<style scoped>
.ds {
    background-color: #b1bed3;
}
</style>