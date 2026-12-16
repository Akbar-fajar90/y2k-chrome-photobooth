<!DOCTYPE html>
<html lang="{{ str_replace('_', '-', app()->getLocale()) }}" class="bg-obsidian-900 text-text-primary">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>{{ config('app.name', 'Akbar Fajar — Y2K Portfolio') }}</title>

    <!-- Preload fonts to prevent layout shift -->
    <link rel="preconnect" href="https://googleapis.com">
    <link rel="preconnect" href="https://gstatic.com" crossorigin>
    
    @vite(['resources/css/app.css', 'resources/js/app.js'])
    @livewireStyles
</head>
<body class="font-sans antialiased selection:bg-cyber-blue selection:text-obsidian-900 relative min-h-screen overflow-x-hidden">
    {{-- Interactive 3D Background (Diisi otomatis oleh y2k-background.js) --}}
    <div id="y2k-interactive-bg" style="position: fixed; inset: 0; width: 100%; height: 100%; pointer-events: none; z-index: 0;"></div>

    <nav class="glass-chrome-nav fixed top-0 w-full z-50 px-6 py-4 flex justify-between items-center">
        <div class="font-display text-xl tracking-tighter">
            AKBAR<span class="text-cyber-blue">FAJAR</span>
        </div>
        <div class="hidden md:flex gap-8 font-mono text-sm uppercase">
            <a href="#about" class="hover:text-cyber-blue transition-colors">Biography</a>
            <a href="#projects" class="hover:text-cyber-blue transition-colors">Projects</a>
            <a href="#photobooth" class="hover:text-cyber-blue transition-colors">Photobooth</a>
        </div>
    </nav>

    <main class="relative z-10">
        {{ $slot }}
    </main>

    <footer class="relative z-10 py-12 border-t border-gunmetal-500/20 text-center font-mono text-xs text-text-muted">
        &copy; {{ date('Y') }} AKBAR FAJAR RIYADI. ALL RIGHTS RESERVED.
    </footer>

    @livewireScripts
</body>
</html>
