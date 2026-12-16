<?php

use Livewire\Component;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;

new class extends Component
{
    public int $step = 1;
    public string $frameStyle = 'chrome-chain';
    public string $accentColor = 'cyber-blue';
    public string $caption = '';
    public array $capturedFrames = [];
    public ?string $finalStripUrl = null;
    public ?string $expiresAtText = null;

    public function saveTemporaryStrip(string $dataUrl): void
    {
        // Validasi: hanya terima png atau jpeg
        if (!preg_match('/^data:image\/(png|jpe?g);base64,/i', $dataUrl, $type)) {
            return;
        }

        $base64 = substr($dataUrl, strpos($dataUrl, ',') + 1);
        $binary = base64_decode($base64, true);

        if ($binary === false) {
            return;
        }

        $type = strtolower($type[1]);
        $extension = str_starts_with($type, 'jp') ? 'jpg' : $type;
        $filename = 'strips/' . Str::uuid() . '.' . $extension;

        Storage::disk('public')->put($filename, $binary);

        $this->finalStripUrl = url('storage/' . $filename);
        $this->expiresAtText = now()->addHours(24)->format('d M Y, H:i');
        $this->step = 5;
    }
};
?>
<div x-data="photobooth()" class="w-full max-w-4xl mx-auto metallic-panel px-4 py-5 sm:p-6 md:p-10 border border-gunmetal-500/30 relative">
    <!-- Notice Banner -->
    <div class="mb-5 sm:mb-6 bg-obsidian-900/60 border border-cyber-blue/20 rounded-lg p-3 flex items-start sm:items-center gap-3 text-[11px] sm:text-xs font-mono text-text-muted">
        <span class="text-cyber-blue animate-pulse leading-none mt-0.5 sm:mt-0">●</span>
        <span>NOTICE: Photos are captured locally and temporarily saved for <strong class="text-text-primary">24 hours</strong> only.</span>
    </div>

    <!-- STEP 1A: Minta Izin Kamera -->
    <template x-if="!cameraGranted && $wire.step === 1">
        <div class="text-center py-8 sm:py-12">
            <div class="w-16 h-16 sm:w-20 sm:h-20 mx-auto mb-5 sm:mb-6 rounded-full bg-gunmetal-500/10 border border-chrome-100/20 flex items-center justify-center metallic-specular">
                <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" class="text-cyber-blue"><path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z"/><circle cx="12" cy="13" r="3"/></svg>
            </div>
            <h3 class="font-display text-lg sm:text-2xl uppercase mb-3">Camera Access Required</h3>
            <p class="text-text-muted max-w-md mx-auto mb-6 sm:mb-8 text-sm">Allow camera access to capture your temporary photo strip. Processing happens live in your browser.</p>

            <template x-if="isLoadingCamera">
                <div class="mb-6 flex flex-col items-center justify-center gap-3">
                    <div class="w-8 h-8 border-2 border-cyber-blue border-t-transparent rounded-full animate-spin"></div>
                    <span class="font-mono text-xs text-cyber-blue uppercase tracking-widest">Initializing camera...</span>
                </div>
            </template>

            <template x-if="cameraError">
                <div class="mb-6 p-4 bg-red-500/10 border border-red-500/30 text-red-400 text-xs font-mono rounded max-w-md mx-auto" x-text="cameraError"></div>
            </template>

            <button type="button" x-show="!isLoadingCamera" @click="initCamera()" class="btn-metallic btn-metallic-accent w-full sm:w-auto px-8 py-3 text-xs uppercase tracking-wider">Grant Access &amp; Start</button>
        </div>
    </template>

    <!-- STEP 1B: Preview Kamera & Ambil Foto -->
    <div wire:key="camera-preview" x-show="cameraGranted && $wire.step === 1" class="relative flex flex-col gap-4 sm:gap-5 w-full">

        {{-- Filter dipilih saat kamera live; langsung tampil di preview & dibakar ke foto. --}}
        <div>
            <label class="block font-mono text-[10px] text-text-muted mb-2 uppercase tracking-widest text-center">Pilih Filter — langsung berlaku di preview</label>
            <div class="flex flex-wrap items-center justify-center gap-2">
                <template x-for="f in filterCatalog" :key="f.id">
                    <button type="button"
                            @click="photoFilter = f.id"
                            :class="photoFilter === f.id ? 'border-cyber-blue text-cyber-blue bg-cyber-blue/10' : 'border-gunmetal-500/30 text-text-muted'"
                            class="px-3 py-2 sm:py-1.5 border rounded-full text-[10px] font-mono uppercase tracking-wide transition-all"
                            x-text="f.label"></button>
                </template>
            </div>
        </div>

        <div class="relative w-full aspect-[4/3] sm:aspect-video bg-obsidian-900 rounded-lg overflow-hidden border border-gunmetal-500/40">
            <div wire:ignore class="absolute inset-0">
                <video x-ref="video" data-photobooth-video autoplay playsinline muted
                       :style="{ filter: getFilterCss() }"
                       class="w-full h-full object-cover -scale-x-100"></video>
            </div>

            <div class="absolute inset-0 z-10 pointer-events-none" :style="getFilterOverlayStyle()"></div>

            <div x-show="isCapturing" class="absolute inset-0 bg-obsidian-900/40 backdrop-blur-xs flex items-center justify-center z-20">
                <span class="font-display text-7xl sm:text-8xl md:text-9xl text-cyber-blue animate-ping" x-text="countdown"></span>
            </div>
        </div>

        <div class="flex flex-col-reverse sm:flex-row sm:justify-between sm:items-center w-full gap-3" x-show="!isCapturing">
            <button type="button" @click="stopCamera(); $wire.set('step', 1)" class="btn-metallic text-xs px-4 py-3 sm:py-2 w-full sm:w-auto">Cancel</button>
            <div class="grid grid-cols-2 gap-3 w-full sm:w-auto">
                <button type="button" @click="startCaptureSequence(3)" class="btn-metallic btn-metallic-accent px-4 sm:px-6 py-3 text-xs uppercase tracking-wider">3 Shots</button>
                <button type="button" @click="startCaptureSequence(4)" class="btn-metallic px-4 sm:px-6 py-3 text-xs uppercase tracking-wider">4 Shots</button>
            </div>
        </div>
    </div>

    <!-- STEP 3: Kustomisasi Strip -->
    <div x-show="$wire.step === 3">
        {{-- Pemicu render preview & thumbnail (re-run otomatis saat pilihan berubah) --}}
        <div class="hidden" aria-hidden="true"
             x-effect="if ($wire.step === 3) { $wire.frameStyle; $wire.accentColor; $wire.caption; showTimestamp; frames.length; schedulePreview(); }"></div>
        <div class="hidden" aria-hidden="true"
             x-effect="if ($wire.step === 3) { $wire.accentColor; frames.length; scheduleThumbs(); }"></div>

        <h3 class="font-display text-lg sm:text-xl uppercase mb-4 text-text-primary">Pilih Template</h3>

        {{-- Picker: thumbnail nyata dari fotomu, tiap template punya bentuk berbeda --}}
        <div class="-mx-4 sm:mx-0 px-4 sm:px-0 mb-6 sm:mb-8 overflow-x-auto snap-x snap-mandatory pb-3">
            <div class="flex gap-3 w-max">
                <template x-for="t in frameCatalog" :key="t.id">
                    <button type="button"
                            @click="$wire.set('frameStyle', t.id)"
                            :aria-pressed="$wire.frameStyle === t.id"
                            :class="$wire.frameStyle === t.id ? 'border-cyber-blue bg-cyber-blue/10 shadow-[0_0_18px_rgba(94,225,255,0.25)]' : 'border-gunmetal-500/30 bg-obsidian-900/60'"
                            class="snap-start shrink-0 w-[104px] sm:w-[118px] p-2 border rounded-lg transition-all flex flex-col items-center gap-2">
                        <div class="w-full h-[150px] sm:h-[170px] flex items-center justify-center overflow-hidden rounded bg-obsidian-800">
                            <template x-if="thumbs[t.id]">
                                <img :src="thumbs[t.id]" :alt="t.label" class="max-w-full max-h-full object-contain">
                            </template>
                            <template x-if="!thumbs[t.id]">
                                <span class="w-5 h-5 border-2 border-cyber-blue border-t-transparent rounded-full animate-spin"></span>
                            </template>
                        </div>
                        <span class="font-mono text-[10px] uppercase text-center leading-tight"
                              :class="$wire.frameStyle === t.id ? 'text-cyber-blue' : 'text-text-muted'" x-text="t.label"></span>
                    </button>
                </template>
            </div>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
            {{-- Pratinjau hasil akhir (render asli, bukan sketsa) --}}
            <div class="order-1 md:order-2 bg-obsidian-900/80 p-4 sm:p-6 rounded-lg border border-gunmetal-500/30 flex flex-col items-center justify-start">
                <div class="w-full max-w-[300px] min-h-[200px] flex items-center justify-center">
                    <template x-if="previewUrl">
                        <img :src="previewUrl" alt="Pratinjau photo strip" class="w-full h-auto rounded shadow-2xl">
                    </template>
                    <template x-if="!previewUrl">
                        <span class="w-8 h-8 border-2 border-cyber-blue border-t-transparent rounded-full animate-spin"></span>
                    </template>
                </div>
                <p class="mt-3 font-mono text-[10px] text-text-muted text-center">Pratinjau — hasil unduhan beresolusi lebih tinggi</p>
            </div>

            <div class="order-2 md:order-1">
                <div class="mb-5 sm:mb-6">
                    <label class="block font-mono text-xs text-text-muted mb-2 uppercase">Accent Glow</label>
                    <div class="flex gap-4">
                        <button type="button" aria-label="Cyber blue" @click="$wire.set('accentColor', 'cyber-blue')" :class="$wire.accentColor === 'cyber-blue' ? 'ring-2 ring-cyber-blue ring-offset-2 ring-offset-obsidian-900' : ''" class="w-10 h-10 sm:w-8 sm:h-8 rounded-full bg-[#5EE1FF]"></button>
                        <button type="button" aria-label="Cyber violet" @click="$wire.set('accentColor', 'cyber-violet')" :class="$wire.accentColor === 'cyber-violet' ? 'ring-2 ring-cyber-violet ring-offset-2 ring-offset-obsidian-900' : ''" class="w-10 h-10 sm:w-8 sm:h-8 rounded-full bg-[#B98BFF]"></button>
                        <button type="button" aria-label="Chrome" @click="$wire.set('accentColor', 'chrome')" :class="$wire.accentColor === 'chrome' ? 'ring-2 ring-chrome-100 ring-offset-2 ring-offset-obsidian-900' : ''" class="w-10 h-10 sm:w-8 sm:h-8 rounded-full bg-[#C7CCD4]"></button>
                    </div>
                </div>

                <div class="mb-5 sm:mb-6 flex items-center justify-between gap-3 bg-obsidian-900 border border-gunmetal-500/40 rounded p-3">
                    <div>
                        <label for="ts-toggle" class="block font-mono text-xs text-text-muted uppercase">Show Timestamp</label>
                        <span class="block font-mono text-[10px] text-text-muted/70 mt-0.5">Filter: <span x-text="filterMeta[photoFilter]?.label"></span> (dipilih saat live kamera)</span>
                    </div>
                    <input id="ts-toggle" type="checkbox" x-model="showTimestamp" class="w-5 h-5 accent-cyber-blue shrink-0">
                </div>

                <div class="mb-6 sm:mb-8">
                    <label class="block font-mono text-xs text-text-muted mb-2 uppercase">Caption (Max 24 Chars)</label>
                    <input type="text" x-model="$wire.caption" maxlength="24" placeholder="e.g. Y2K MEMORY" class="w-full bg-obsidian-900 border border-gunmetal-500/40 rounded p-3 font-mono text-base sm:text-xs text-text-primary focus:border-cyber-blue outline-none">
                </div>

                <div class="flex flex-col-reverse sm:flex-row gap-3 sm:gap-4">
                    <button type="button" @click="await $wire.set('step', 1); await $nextTick(); initCamera()" class="btn-metallic px-4 py-3 text-xs uppercase w-full sm:w-auto">Retake</button>
                    <button type="button" @click="renderFinalStrip()" :disabled="isExporting" class="btn-metallic btn-metallic-accent flex-1 py-3 text-xs uppercase tracking-wider disabled:opacity-60">
                        <span x-show="!isExporting">Export Photo Strip →</span>
                        <span x-show="isExporting">Rendering...</span>
                    </button>
                </div>
            </div>
        </div>
    </div>

    <!-- STEP 5: Hasil Akhir & Download -->
    <div x-show="$wire.step === 5" class="text-center py-4 sm:py-6">
        <h3 class="font-display text-lg sm:text-2xl uppercase mb-2 text-text-primary">Strip Generated!</h3>
        <p class="text-text-muted text-xs font-mono mb-5 sm:mb-6">Your temporary Y2K photo strip is ready.</p>

        <div class="inline-flex items-center gap-2 sm:gap-3 bg-cyber-blue/10 border border-cyber-blue/40 px-4 sm:px-6 py-2.5 sm:py-3 rounded-full mb-6 sm:mb-8 text-cyber-blue font-mono text-[11px] sm:text-xs max-w-full">
            <svg class="shrink-0" xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
            <span class="text-left">Hapus otomatis: <strong x-text="$wire.expiresAtText"></strong> — unduh sekarang!</span>
        </div>

        <div class="max-w-[280px] sm:max-w-sm mx-auto mb-6 sm:mb-8 bg-obsidian-900 p-3 sm:p-4 rounded-lg border border-gunmetal-500/40">
            <img :src="localStripUrl || $wire.finalStripUrl" alt="Hasil photo strip" class="max-h-[70vh] w-auto max-w-full mx-auto shadow-2xl rounded">
        </div>

        <div class="flex flex-col sm:flex-row sm:flex-wrap justify-center gap-3 sm:gap-4">
            <button type="button" @click="downloadStrip()" class="btn-metallic btn-metallic-accent px-8 py-3 text-xs uppercase tracking-wider flex items-center justify-center gap-2">
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" x2="12" y1="15" y2="3"/></svg>
                Download
            </button>
            <button type="button" @click="shareStrip()" class="btn-metallic px-6 py-3 text-xs uppercase tracking-wider">Share / Simpan ke Foto</button>
            <button type="button" @click="await $wire.set('step', 1); await $nextTick(); initCamera()" class="btn-metallic px-6 py-3 text-xs uppercase">Take Another</button>
        </div>

        <p x-show="downloadStatus" x-text="downloadStatus" role="status" aria-live="polite" class="mt-4 max-w-md mx-auto text-[11px] font-mono text-cyber-blue leading-relaxed"></p>
        <p class="mt-3 max-w-md mx-auto text-[10px] font-mono text-text-muted">Tips: di HP, tekan-tahan gambar di atas lalu pilih "Simpan Gambar" jika tombol tidak merespons.</p>
    </div>
</div>