<?php

namespace Database\Seeders;

use App\Models\Project;
use Illuminate\Database\Seeder;

class ProjectSeeder extends Seeder
{
    public function run(): void
    {
        $projects = [
            [
                'title' => 'Laravel 13 Metal Portfolio',
                'summary' => 'Modern Y2K metallic portfolio with 3D GitHub carousel and temporary photobooth.',
                'slug' => 'laravel-13-metal-portfolio',
                'repo_url' => 'https://github.com/akbarfajar/rpg-laravel-y2k-metallic',
                'thumbnail_path' => 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600',
                'tech_stack' => ['Laravel 13', 'Livewire v4', 'Tailwind CSS v4', 'MySQL', 'Vite'],
                'primary_language' => 'PHP',
                'stars_count' => 42,
                'sort_order' => 1,
                'is_featured' => true,
            ],
            [
                'title' => 'Y2K Chrome Photobooth',
                'summary' => 'Browser-based temporary photobooth with real-time strip rendering and 24-hour auto-deletion.',
                'slug' => 'y2k-chrome-photobooth',
                'repo_url' => 'https://github.com/akbarfajar/rpg-y2k-chrome-photobooth',
                'thumbnail_path' => 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=600',
                'tech_stack' => ['HTML5 Canvas', 'MediaDevices API', 'JavaScript', 'Laravel Backend'],
                'primary_language' => 'JavaScript',
                'stars_count' => 38,
                'sort_order' => 2,
                'is_featured' => true,
            ],
            [
                'title' => 'Livewire 3D Coverflow',
                'summary' => 'Interactive 3D GitHub carousel with touch swipe, keyboard navigation, and hover specular effects.',
                'slug' => 'livewire-3d-coverflow',
                'repo_url' => 'https://github.com/akbarfajar/rpg-livewire-coverflow',
                'thumbnail_path' => 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=600',
                'tech_stack' => ['Livewire', 'Alpine.js', 'CSS 3D', 'Tailwind CSS'],
                'primary_language' => 'PHP',
                'stars_count' => 31,
                'sort_order' => 3,
                'is_featured' => true,
            ],
            [
                'title' => 'Obsidian System Monitor',
                'summary' => 'Real-time system monitoring dashboard with dark theme and animated metrics.',
                'slug' => 'obsidian-system-monitor',
                'repo_url' => 'https://github.com/akbarfajar/rpg-obsidian-monitor',
                'thumbnail_path' => null,
                'tech_stack' => ['Vue.js', 'ECharts', 'Express.js', 'Redis'],
                'primary_language' => 'JavaScript',
                'stars_count' => 26,
                'sort_order' => 4,
                'is_featured' => false,
            ],
            [
                'title' => 'Cyber-Violet Auth',
                'summary' => 'Authentication system with email verification, 2FA support, and session management.',
                'slug' => 'cyber-violet-auth',
                'repo_url' => 'https://github.com/akbarfajar/rpg-cyber-auth',
                'thumbnail_path' => null,
                'tech_stack' => ['Laravel 11', 'Passport', 'Blade', 'JWT'],
                'primary_language' => 'PHP',
                'stars_count' => 19,
                'sort_order' => 5,
                'is_featured' => false,
            ],
            [
                'title' => 'Liquid Metal UI Kit',
                'summary' => 'Reusable component library with Bevel, Specular, and Glass Chrome effects.',
                'slug' => 'liquid-metal-ui-kit',
                'repo_url' => 'https://github.com/akbarfajar/rpg-liquid-metal-ui',
                'thumbnail_path' => null,
                'tech_stack' => ['React', 'Framer Motion', 'Tailwind CSS', 'TypeScript'],
                'primary_language' => 'TypeScript',
                'stars_count' => 15,
                'sort_order' => 6,
                'is_featured' => false,
            ],
        ];

        foreach ($projects as $data) {
            Project::create($data);
        }
    }
}
