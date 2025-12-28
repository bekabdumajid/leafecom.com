<script setup>
</script>

<template>
    <div class=" py-16 bg-[#d6a889]" id="projects">
        <div class="max-w-[1400px] mx-auto px-6 space-y-16">

            <!-- TITLE -->
            <div class="text-center space-y-4">
                <h1 class="font-bold font-poppins text-3xl sm:text-4xl md:text-[56px]">
                    Performance Marketing for Sustainable Ecommerce
                </h1>
                <p class="max-w-2xl mx-auto">
                    We help eco-conscious ecommerce brands scale revenue profitably through data-driven marketing, clean
                    creatives, and responsible growth strategies.
                </p>
            </div>

            <!--Mobile-->
            <div class="grid w-full grid-cols-1 sm:grid-cols-2 md:hidden gap-6 justify-items-center">
                <!-- CARD 1 -->
                <div class="card w-full col-span-1 sm:col-span-2">
                    <img class="icon" src="/svg/up.svg"/>
                    <h2>Search<br/>Engine Optimization</h2>
                </div>

                <!-- CARD 2 -->
                <div class="card">
                    <img class="icon" src="/svg/big-small.svg"/>
                    <h2>Website Design<br/>& Development</h2>
                </div>

                <!-- CARD 3 -->
                <div class="card">
                    <img class="icon" src="/svg/pen.svg"/>
                    <h2>Content<br/>Writing</h2>
                </div>

                <!-- CARD 4 -->
                <div class="card">
                    <img class="icon" src="/svg/social-media.svg"/>
                    <h2>Social Media<br/>Marketing</h2>
                </div>

                <!-- CARD 5 -->
                <div class="card">
                    <img class="icon" src="/svg/hand.svg"/>
                    <h2>Pay Per Click<br/>(PPC)</h2>
                </div>
            </div>

            <!-- MARQUEE WRAPPER -->
            <div class="hidden md:flex overflow-hidden w-full">

                <!-- MARQUEE CONTENT -->
                <div class="inline-flex marqueeContent gap-6">

                    <!-- CARD 1 -->
                    <div class="card">
                        <img class="icon" src="/svg/up.svg"/>
                        <h2>Search<br/>Engine Optimization</h2>
                    </div>

                    <!-- CARD 2 -->
                    <div class="card">
                        <img class="icon" src="/svg/big-small.svg"/>
                        <h2>Website Design<br/>& Development</h2>
                    </div>

                    <!-- CARD 3 -->
                    <div class="card">
                        <img class="icon" src="/svg/pen.svg"/>
                        <h2>Content<br/>Writing</h2>
                    </div>

                    <!-- CARD 4 -->
                    <div class="card">
                        <img class="icon" src="/svg/social-media.svg"/>
                        <h2>Social Media<br/>Marketing</h2>
                    </div>

                    <!-- CARD 5 -->
                    <div class="card">
                        <img class="icon" src="/svg/hand.svg"/>
                        <h2>Pay Per Click<br/>(PPC)</h2>
                    </div>

                    <!-- ==== TAKROR (SEAMLESS MARQUEE UCHUN) ==== -->

                    <div class="card">
                        <img class="icon" src="/svg/up.svg"/>
                        <h2>Search<br/>Engine Optimization</h2>
                    </div>

                    <div class="card">
                        <img class="icon" src="/svg/big-small.svg"/>
                        <h2>Website Design<br/>& Development</h2>
                    </div>

                    <div class="card">
                        <img class="icon" src="/svg/pen.svg"/>
                        <h2>Content<br/>Writing</h2>
                    </div>

                    <div class="card">
                        <img class="icon" src="/svg/social-media.svg"/>
                        <h2>Social Media<br/>Marketing</h2>
                    </div>

                    <div class="card">
                        <img class="icon" src="/svg/hand.svg"/>
                        <h2>Pay Per Click<br/>(PPC)</h2>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<style scoped>
/* CARD STYLE */
.card {
    width: 100%;
    height: 240px;
    padding-left: 16px;
    border-radius: 16px;
    background-color: #737272;
    display: flex;
    flex-direction: column;
    justify-content: center;
    gap: 24px;
    flex-shrink: 0;
    color: white;
}

@media (min-width: 768px) {
    .card {
        width: 280px;
    }
}

.card h2 {
    font-size: 22px;
    font-weight: 700;
    line-height: 1.2;
}

/* ICON */
.icon {
    width: 96px;
    height: auto;
}

/* INLINE FLEX (42.uz dagi kabi) */
.inline-flex {
    display: inline-flex;
}

/* MARQUEE CONTENT */
.marqueeContent {
    will-change: transform;
    animation: marquee 24s linear infinite;
}

.overflow-hidden:hover .marqueeContent {
    animation-play-state: paused;
}

/* MARQUEE ANIMATION */
@keyframes marquee {
    from {
        transform: translateX(0);
    }
    to {
        transform: translateX(-50%);
    }
}
</style>
