<?php

use Livewire\Component;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;

new class extends Component
{
    public int $step = 1;
    public string $frameStyle = 'chrome-classic';
    public string $accentColor = 'cyber-blue';
    public string $caption = '';
    public array $capturedFrames = [];
    public ?string $finalStripUrl = null;
    public ?string $expiresAtText = null;

            public function saveTemporaryStrip(string $dataUrl): void
    {
        if (!preg_match('/^data:image\/(\w+);base64,/', $dataUrl, $type)) {
            throw new \Exception("Format gambar tidak valid.");
        }

        $base64 = substr($dataUrl, strpos($dataUrl, ',') + 1);
        $binary = base64_decode($base64, true);

        if ($binary === false) {
            throw new \Exception("Base64 decode gagal.");
        }

        $type = strtolower($type[1]);
        $extension = ($type === 'jpeg') ? 'jpg' : $type;
        $filename = Str::uuid() . '.' . $extension;
        
        try {
            // Simpan menggunakan Storage Laravel
            Storage::disk('public')->put('strips/' . $filename, $binary);
        } catch (\Exception $e) {
            logger()->error("Gagal simpan: " . $e->getMessage());
            throw new \Exception("Gagal menyimpan file. Cek izin folder.");
        }

        // Jika sampai di sini, berarti simpan sukses
        $this->finalStripUrl = url('storage/strips/' . $filename);
        $this->expiresAtText = now()->addHours(24)->format('d M Y, H:i');
        
        // Paksa step 5
        $this->step = 5;
    }
};
?>