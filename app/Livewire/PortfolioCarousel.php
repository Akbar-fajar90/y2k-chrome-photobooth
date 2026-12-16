<?php

namespace App\Livewire;

use App\Models\Project;
use Livewire\Component;

class PortfolioCarousel extends Component
{
    public function render()
    {
        return view('livewire.portfolio-carousel', [
            'projects' => Project::where('is_featured', true)
                ->orderBy('sort_order')
                ->get()
        ]);
    }
}