<?php

namespace Tests\Feature;

use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class Modul6BerandaTest extends TestCase
{
    use RefreshDatabase;

    public function test_beranda_pengunjung_baru_tanpa_cookie_dan_tanpa_skrip_luar(): void
    {
        $response = $this->get('/')->assertOk();

        $this->assertCount(0, $response->headers->getCookies());
        $response->assertDontSee('cdn.tailwindcss.com')->assertDontSee('code.iconify.design')
            ->assertDontSee('fonts.googleapis.com')->assertDontSee('<iframe', false)
            ->assertSee('css/app.css')->assertSee('banner_1.webp')->assertSee('logo_apotek.webp');
    }

    public function test_pengunjung_yang_punya_sesi_tetap_menerima_cookie(): void
    {
        $response = $this->withCookie(config('session.cookie'), 'sesi-uji')->get('/')->assertOk();

        $this->assertNotCount(0, $response->headers->getCookies());
    }

    public function test_halaman_login_tetap_memakai_sesi(): void
    {
        $response = $this->get('/login')->assertOk();

        $this->assertNotCount(0, $response->headers->getCookies());
    }

    public function test_beranda_setelah_login_menampilkan_menu_logout(): void
    {
        $user = User::factory()->create();
        $token = auth('api')->login($user);

        $this->withUnencryptedCookie('token', $token)->get('/')->assertOk()->assertSee('name="_token"', false);
    }
}
