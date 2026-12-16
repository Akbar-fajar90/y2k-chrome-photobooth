<x-layouts.app>
    {{-- Hero Section --}}
    <section class="relative min-h-screen flex flex-col items-center justify-center pt-20 px-6 overflow-hidden">
        {{-- Background Ornaments (Placeholders for now) --}}
        <div class="absolute inset-0 pointer-events-none">
            <div class="absolute top-1/4 left-1/4 w-64 h-64 bg-cyber-blue/5 rounded-full blur-[120px]"></div>
            <div class="absolute bottom-1/4 right-1/4 w-64 h-64 bg-cyber-violet/5 rounded-full blur-[120px]"></div>
        </div>

        <div class="relative z-10 text-center max-w-4xl mx-auto">
            <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-cyber-lime/30 bg-cyber-lime/5 text-cyber-lime font-mono text-[10px] uppercase tracking-widest mb-6 animate-pulse">
                <span class="w-2 h-2 rounded-full bg-cyber-lime"></span>
                Available for New Crafts
            </div>

            <h1 class="font-display text-4xl md:text-6xl lg:text-7xl mb-6 leading-tight text-text-primary uppercase tracking-tighter">
                FULL-STACK <span class="text-chrome-300 italic">WEB DEVELOPER</span> & <br class="hidden md:block">
                DIGITAL <span class="text-cyber-blue metallic-specular">CRAFTSMAN</span>
            </h1>

            <p class="font-sans text-text-muted text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
                Building precise, high-performance web experiences with a touch of 
                <span class="text-text-primary">Y2K Metallic</span> aesthetic and modern tech.
            </p>

            <div class="flex flex-col sm:flex-row gap-4 justify-center items-center">
                <a href="#projects" class="btn-metallic btn-metallic-accent w-full sm:w-auto px-8 py-4">
                    Explore Projects →
                </a>
                <a href="#photobooth" class="btn-metallic w-full sm:w-auto px-8 py-4 glass-chrome">
                    Try Photobooth
                </a>
            </div>
        </div>

        <div class="absolute bottom-10 animate-bounce text-text-muted opacity-50">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m7 13 5 5 5-5"/><path d="m7 6 5 5 5-5"/></svg>
        </div>
    </section>

    {{-- Biography Section (Y2K Metallic About) --}}
    <section id="about" class="py-24 px-6 relative z-10">
        <div class="max-w-5xl mx-auto">
            <div class="text-center mb-16">
                <div class="inline-block px-3 py-1 rounded-full border border-cyber-violet/30 bg-cyber-violet/5 font-mono text-[10px] text-cyber-violet uppercase tracking-widest mb-3">
                    // ORIGIN &amp; CAPABILITIES
                </div>
                <h2 class="font-display text-3xl md:text-5xl uppercase tracking-tighter text-text-primary">
                    SYSTEM.<span class="text-cyber-blue">BIOGRAPHY</span>
                </h2>
                <div class="w-20 h-1 bg-gradient-to-r from-cyber-violet via-cyber-blue to-transparent mx-auto mt-4"></div>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-12 gap-8 items-stretch">
                {{-- Left: Chrome Profile Card --}}
                <div class="md:col-span-5 metallic-panel metallic-bevel p-1">
                    <div class="metallic-content p-6 h-full flex flex-col justify-between bg-obsidian-900/80 backdrop-blur-md">
                        <div>
                            <div class="w-full aspect-square rounded-lg mb-6 relative overflow-hidden border border-chrome-300/20 bg-gradient-to-tr from-obsidian-900 via-gunmetal-500/30 to-chrome-100/10 flex items-center justify-center group">
                                <div class="text-center">
                                    <div class="font-display text-6xl text-cyber-blue metallic-specular tracking-widest group-hover:scale-110 transition-transform duration-500">AFR</div>
                                    <span class="font-mono text-[10px] text-text-muted uppercase tracking-widest mt-2 block">Akbar Fajar Riyadi</span>
                                </div>
                                <div class="absolute inset-0 bg-cyber-blue/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
                            </div>

                            <h3 class="font-display text-lg uppercase text-text-primary tracking-tight">Akbar Fajar Riyadi</h3>
                            <p class="font-mono text-xs text-cyber-blue mb-4">Full-Stack Engineer &amp; UI Crafter</p>
                            <p class="text-xs text-text-muted leading-relaxed font-sans">
                                Menggabungkan ketelitian arsitektur backend Laravel dengan eksplorasi frontend bernuansa estetika masa depan Y2K Metallic.
                            </p>
                        </div>

                        <div class="mt-6 pt-4 border-t border-gunmetal-500/20 flex justify-between font-mono text-[10px] text-text-muted">
                            <span>LOCATION: ID // REMOTE</span>
                            <span class="text-cyber-lime font-bold">● ONLINE</span>
                        </div>
                {{-- Right: Tech Matrix & Bio Info --}}
                <div class="md:col-span-7 flex flex-col gap-6">
                    <div class="metallic-panel metallic-bevel p-1">
                        <div class="metallic-content p-6 bg-obsidian-900/80">
                            <h4 class="font-display text-sm uppercase text-cyber-violet mb-3 flex items-center gap-2">
                                <span class="w-2 h-2 bg-cyber-violet rounded-full"></span> Philosophy &amp; Engineering
                            </h4>
                            <p class="text-xs md:text-sm text-text-muted leading-relaxed mb-4">
                                Jika AI bisa mengapa saya tidak, <strong class="text-text-primary">Laravel 13 &amp; Livewire &amp; Alpine.js &amp; Tailwind CSS</strong> membuat web yang responsif, berkecepatan tinggi, dan aman. Mengutamakan kode bersih tanpa dependensi berlebih, serta menjamin privasi pengunjung lewat arsitektur retensi data otomatis 24 jam.
                            </p>
                        </div>
                    </div>

                    {{-- Core Tech Stacks Badges --}}
                    <div class="metallic-panel metallic-bevel p-1 flex-grow">
                        <div class="metallic-content p-6 bg-obsidian-900/80 h-full flex flex-col justify-between">
                            <h4 class="font-display text-sm uppercase text-cyber-blue mb-4 flex items-center gap-2">
                                <span class="w-2 h-2 bg-cyber-blue rounded-full"></span> Core Tech Matrix
                            </h4>
                            <div class="flex flex-wrap gap-2">
                                <span class="metallic-pill text-[10px] font-mono">PHP 8.3+</span>
                                <span class="metallic-pill text-[10px] font-mono">Laravel 13</span>
                                <span class="metallic-pill text-[10px] font-mono">Livewire v4</span>
                                <span class="metallic-pill text-[10px] font-mono">Alpine.js</span>
                                <span class="metallic-pill text-[10px] font-mono">Tailwind CSS v4</span>
                                <span class="metallic-pill text-[10px] font-mono">MySQL 8.0</span>
                                <span class="metallic-pill text-[10px] font-mono">HTML5 Canvas API</span>
                                <span class="metallic-pill text-[10px] font-mono">Vite</span>
                            </div>
                            <div class="mt-6 pt-4 border-t border-gunmetal-500/20 flex items-center justify-between">
                                <span class="font-mono text-[10px] text-text-muted">READY TO COLLABORATE</span>
                                <a href="#photobooth" class="btn-metallic text-[10px] uppercase py-2 px-4">Launch Photobooth →</a>
                            </div>
                        </div>
                    </div>
                </div>

                    </div>
                </div>
            </div>
        </div>
    </section>

     {{-- Portfolio Carousel Section --}}
    <section id="projects" class="py-24 px-6 bg-obsidian-800/50 relative">
        <div class="max-w-7xl mx-auto text-center mb-16">
            <h2 class="font-display text-3xl md:text-4xl mb-4 uppercase tracking-tighter text-text-primary">
                Project <span class="text-cyber-blue">Archive</span>
            </h2>
            <div class="w-24 h-1 bg-gradient-to-r from-cyber-blue to-transparent mx-auto"></div>
        </div>

        @livewire('portfolio-carousel')
    </section>

    {{-- Photobooth Section --}}
    <section id="photobooth" class="py-24 px-6">
        @livewire('photobooth-studio')
    </section>
</x-layouts.app>