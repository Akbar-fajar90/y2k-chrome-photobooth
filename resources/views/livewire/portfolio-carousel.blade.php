<div x-data="{ 
    active: 0,
    count: {{ $projects->count() }},
    next() { this.active = (this.active + 1) % this.count },
    prev() { this.active = (this.active - 1 + this.count) % this.count },
    getStyle(index) {
        let diff = index - this.active;
        if (diff > this.count / 2) diff -= this.count;
        if (diff < -this.count / 2) diff += this.count;
        const absDiff = Math.abs(diff);
        const zIndex = 10 - absDiff;
        const opacity = absDiff === 0 ? 1 : (absDiff === 1 ? 0.6 : 0.2);
        const rotateY = diff * -25;
        const translateZ = absDiff * -150;
        const translateX = diff * 110;
        const scale = absDiff === 0 ? 1 : 0.85;
        return `z-index: ${zIndex}; opacity: ${opacity}; transform: translateX(${translateX}%) translateZ(${translateZ}px) rotateY(${rotateY}deg) scale(${scale});`;
    }
}" class="relative w-full max-w-5xl mx-auto py-12" @keydown.arrow-right.window="next()" @keydown.arrow-left.window="prev()">
    <div class="relative h-[500px] md:h-[600px] w-full perspective-1000 preserve-3d overflow-visible flex items-center justify-center">
        @foreach($projects as $index => $project)
            <div :style="getStyle({{ $index }})" class="absolute w-[280px] md:w-[380px] h-[400px] md:h-[500px] transition-all duration-500 ease-out preserve-3d">
                <div class="metallic-card w-full h-full metallic-bevel p-[1px] group">
                    <div class="metallic-content w-full h-full metallic-panel p-6 flex flex-col justify-between overflow-hidden relative">
                        <div class="flex justify-between items-start mb-4">
                            <span class="font-mono text-[10px] text-cyber-blue uppercase tracking-widest">{{ $project->primary_language }}</span>
                            @if($project->stars_count > 0)
                            <div class="flex items-center gap-1 font-mono text-[10px] text-text-muted">
                                <svg xmlns="http://www.w3.org/2000/svg" width="10" height="10" viewBox="0 0 24 24" fill="currentColor" class="text-cyber-lime"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>
                                {{ $project->stars_count }}
                            </div>
                            @endif
                        </div>
                        <div class="flex-grow">
                            <h3 class="font-display text-xl md:text-2xl mb-3 uppercase text-text-primary leading-tight">{{ $project->title }}</h3>
                            <p class="text-sm text-text-muted leading-relaxed mb-6">{{ $project->summary }}</p>
                            <div class="flex flex-wrap gap-2">
                                @foreach($project->tech_stack as $tech)
                                    <span class="metallic-pill text-[9px] uppercase">{{ $tech }}</span>
                                @endforeach
                            </div>
                        </div>
                        <div class="mt-6 pt-4 border-t border-gunmetal-500/20 flex justify-between items-center">
                            <span class="font-mono text-[9px] text-text-muted opacity-50 italic">REF: {{ $project->slug }}</span>
                        </div>
                        <div class="absolute inset-0 bg-obsidian-900/90 flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-20 p-6 text-center">
                            <p class="font-display text-xs mb-6 tracking-widest text-chrome-100 uppercase">GO TO REPOSITORY</p>
                            <a href="{{ $project->repo_url }}" target="_blank" rel="noopener noreferrer" class="btn-metallic btn-metallic-accent py-3 px-6 text-[10px] uppercase tracking-widest">View GitHub →</a>
                        </div>
                    </div>
                </div>
                <div class="md:hidden mt-4 text-center">
                     <a href="{{ $project->repo_url }}" target="_blank" rel="noopener noreferrer" class="text-cyber-blue font-mono text-[10px] underline uppercase tracking-tighter">Open Repo →</a>
                </div>
            </div>
        @endforeach
    </div>
    <div class="flex justify-center items-center gap-12 mt-12">
        <button @click="prev()" class="btn-metallic rounded-full p-4 group">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" class="group-hover:-translate-x-1 transition-transform"><path d="m15 18-6-6 6-6"/></svg>
        </button>
        <div class="flex gap-3">
            @foreach($projects as $index => $project)
                <button @click="active = {{ $index }}" :class="active === {{ $index }} ? 'bg-cyber-blue w-8' : 'bg-gunmetal-500/40 w-2 hover:bg-gunmetal-500'" class="h-2 rounded-full transition-all duration-300"></button>
            @endforeach
        </div>
        <button @click="next()" class="btn-metallic rounded-full p-4 group">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" class="group-hover:translate-x-1 transition-transform"><path d="m9 18 6-6-6-6"/></svg>
        </button>
    </div>
</div>
<style>
    .perspective-1000 { perspective: 1000px; }
    .preserve-3d { transform-style: preserve-3d; }
</style>
