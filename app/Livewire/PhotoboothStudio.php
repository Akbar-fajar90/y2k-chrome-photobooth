<?php

namespace App\Livewire;

use App\Models\TemporaryStrip;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;
use Livewire\Component;

class PhotoboothStudio extends Component
{
    public $step = 1;
    public $frameCount = 3;
    public $capturedFrames = [];
    public $frameStyle = 'chrome-classic'; // chrome-classic, liquid-metal, obsidian-glow
    public $accentColor = 'cyber-blue'; // cyber-blue, cyber-violet, chrome
    public $caption = '';
    public $finalStripUrl = null;
    public $expiresAtText = '';

    public function updatedFrameCount($value)
    {
        $this->frameCount = (int) $value;
        if (count($this->capturedFrames) > $this->frameCount) {
            $this->capturedFrames = array_slice($this->capturedFrames, 0, $this->frameCount);
        }
    }

    public function saveTemporaryStrip($base64Data)
    {
        // Validasi format image/png
        if (!preg_match('/^data:image\/png;base64,/', $base64Data)) {
            session()->flash('error', 'Format gambar tidak valid.');
            return;
        }

        // Batasi ukuran maks payload (skripsi base64 ~5MB)
        if (strlen($base64Data) > 7 * 1024 * 1024) {
            session()->flash('error', 'Ukuran file melebihi batas maksimal 5MB.');
            return;
        }

        $image = str_replace('data:image/png;base64,', '', $base64Data);
        $image = str_replace(' ', '+', $image);
        $decodedImage = base64_decode($image);

        $uuid = Str::uuid();
        $dateStr = now()->format('Ymd-Hi');
        $fileName = "photobooth-strip-{$dateStr}-{$uuid}.png";
        $filePath = "strips/{$fileName}";

        Storage::disk('public')->put($filePath, $decodedImage);

        $expiresAt = now()->addHours(24);

        TemporaryStrip::create([
            'id' => $uuid,
            'file_name' => $fileName,
            'file_path' => $filePath,
            'frame_count' => $this->frameCount,
            'frame_style' => $this->frameStyle,
            'accent_color' => $this->accentColor,
            'expires_at' => $expiresAt,
        ]);

        $this->finalStripUrl = Storage::url($filePath);
        $this->expiresAtText = $expiresAt->format('d M Y, H:i');
        $this->step = 5; // Layar Pratinjau & Ekspor Akhir
    }

    public function render()
    {
        return view('livewire.photobooth-studio');
    }
}