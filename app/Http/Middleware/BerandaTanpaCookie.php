<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

/**
 * Beranda untuk pengunjung baru tidak memakai sesi, jadi cookie tidak perlu dikirim.
 * Tanpa cookie, permintaan gambar dan CSS berikutnya juga bebas cookie.
 * Pengunjung yang sudah login atau sudah punya sesi tetap diproses seperti biasa.
 */
class BerandaTanpaCookie
{
    public function handle(Request $request, Closure $next): Response
    {
        $tamuBaru = $request->isMethodCacheable()
            && $request->is('/')
            && ! $request->hasCookie(config('session.cookie'))
            && ! $request->hasCookie('token');

        if (! $tamuBaru) {
            return $next($request);
        }

        config(['session.driver' => 'array']);
        $response = $next($request);
        $response->headers->remove('Set-Cookie');

        return $response;
    }
}
