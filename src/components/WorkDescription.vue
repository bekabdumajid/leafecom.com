<script setup>
</script>

<template>
    <section class="bg-[#e2e2fd] px-6 py-16" id="services">
        <!-- MAIN CONTAINER -->
        <div class="max-w-[1260px] mx-auto flex flex-col gap-12 md:gap-20">

            <!-- TEXT BLOCK -->
            <div class="flex flex-col text-center gap-6 max-w-[900px] mx-auto">
                <h1 class="font-bold font-poppins text-3xl sm:text-4xl md:text-[48px]">
                    Driving Sustainable Growth for Ecommerce Brands
                </h1>

                <p class="text-base sm:text-lg text-gray-700">
                    We help ecommerce brands grow profitably while staying aligned with long-term sustainability and
                    brand responsibility.
                    Our approach combines performance marketing with conscious decision-making — focused on results that
                    last.
                </p>
            </div>

            <!-- CARDS GRID -->
            <div
                class="grid grid-cols-1
               md:grid-cols-3
               gap-10
               items-start"
            >

                <!-- CARD 1 -->
                <div class="bg-[#FCF9E5] h-60 md:h-[480px] rounded-3xl p-8 flex flex-col justify-between">
                    <h2 class="text-4xl font-bold">Growing Brands</h2>
                    <div>
                        <p class="font-semibold text-lg pt-4">
                            Ecommerce brands scaling with a sustainability-first mindset
                        </p>
                    </div>
                </div>

                <!-- COLUMN 2 -->
                <div class="flex flex-col sm:flex-row md:flex-col gap-10">
                    <div class="w-full sm:w-1/2 md:w-full">
                        <img
                            alt=""
                            class="sm:h-[220px] w-full mx-auto h-auto object-center"
                            src="/tools.png"
                        />
                    </div>

                    <div
                        class="w-full sm:w-1/2 md:w-full bg-[#FCF9E5] h-[220px] rounded-3xl p-8 flex flex-col justify-between">
                        <h2 class="text-4xl font-bold">100%</h2>
                        <div>
                            <p class="font-semibold text-lg">
                                Data-Driven Decisions
                            </p>
                            <p class="text-sm">
                                Every strategy backed by performance metrics
                            </p>
                        </div>
                    </div>
                </div>

                <!-- COLUMN 3 -->
                <div class="flex flex-col sm:flex-row md:flex-col gap-10">
                    <div
                        class="bg-[#FCF9E5] h-[220px] w-full sm:w-1/2 md:w-full rounded-3xl p-8 flex flex-col justify-between">
                        <h2 class="text-3xl sm:text-xl md:text-2xl lg:text-4xl font-bold">
                            Sustainability-First Strategy
                        </h2>
                        <p class="font-semibold text-[15px] sm:text-[17px] md:text-[16px] pt-4">
                            Growth without compromising brand values
                        </p>
                    </div>

                    <div class="w-full sm:w-1/2 sm:h-[220px] md:w-full">
                        <img
                            alt=""
                            class="w-full mx-auto h-full"
                            src="/eco-friendly.png"
                        />
                    </div>
                </div>

            </div>
        </div>
    </section>
</template>

<style scoped>
</style>
