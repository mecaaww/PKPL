<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>@yield('title', 'Apotek Alfina Rizqy')</title>

  {{-- Modul 6: CSS Tailwind hasil build dan font Poppins disimpan di server sendiri. --}}
  <link rel="preload" href="{{ asset('fonts/poppins-400.woff2') }}" as="font" type="font/woff2" crossorigin>
  <link rel="stylesheet" href="{{ asset('css/app.css') }}?v={{ @filemtime(public_path('css/app.css')) }}">

  {{-- Beranda memakai ikon SVG langsung dan skrip kecil di halamannya sendiri. --}}
  @unless(request()->routeIs('home'))
    <script src="https://code.iconify.design/iconify-icon/1.0.7/iconify-icon.min.js"></script>
    <script src="{{ asset('js/index.js') }}" defer></script>
  @endunless

  @if(request()->is('obat/*'))
    <script src="{{ asset('js/detail_product.js') }}" defer></script>
  @endif
</head>

@if(session('error'))
<div id="notification" class="fixed top-4 right-4 z-50 bg-white rounded-xl shadow-lg border border-red-200 p-4 flex items-center gap-3 animate-slide-in">
    <div class="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center">
        <x-ikon name="alert-circle" class="text-2xl text-red-600" />
    </div>
    <div>
        <p class="font-semibold text-gray-800 text-sm">Gagal!</p>
        <p class="text-xs text-gray-600">{{ session('error') }}</p>
    </div>
    <button onclick="closeNotification()" class="ml-4 text-gray-400 hover:text-gray-600">
        <x-ikon name="close" class="text-xl" />
    </button>
</div>
@endif

<body class="text-slate-800">

  @include('partials.navbar')

  <div class="h-20"></div>

  <main>
    @yield('content')
  </main>

  @include('partials.footer')

</body>
</html>
