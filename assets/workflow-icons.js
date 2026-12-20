/* Layered SVG symbols from Figure 1. Inline references work on file:// and over HTTP. */
const workflowArtwork = `
<symbol id="pb-art-finance" viewBox="28.73 58.31 30.00 29.25" stroke-linejoin="round" stroke-linecap="round">
<path fill="#69d8eb" stroke="#082951" stroke-width="1.87" d="M30.23 68.06L43.73 59.81L57.23 68.06L30.23 68.06"/>
<path fill="#f3ffff" stroke="#082951" stroke-width="1.65" d="M33.98 68.81L37.73 68.81L37.73 82.31L33.98 82.31Z"/>
<path fill="#f3ffff" stroke="#082951" stroke-width="1.65" d="M41.48 68.81L45.23 68.81L45.23 82.31L41.48 82.31Z"/>
<path fill="#f3ffff" stroke="#082951" stroke-width="1.65" d="M48.98 68.81L52.73 68.81L52.73 82.31L48.98 82.31Z"/>
<path fill="#faffff" stroke="#082951" stroke-width="1.80" d="M30.98 83.81L56.48 83.81L56.48 86.06L30.98 86.06Z"/>
</symbol>
<symbol id="pb-art-law" viewBox="24.23 104.82 37.50 26.25" stroke-linejoin="round" stroke-linecap="round">
<path fill="none" stroke="#183d71" stroke-width="2.25" d="M42.98 104.81L42.98 130.31"/>
<path fill="none" stroke="#183d71" stroke-width="2.03" d="M30.98 110.06L54.98 110.06"/>
<path fill="none" stroke="#183d71" stroke-width="1.35" d="M42.98 106.32L31.73 110.06"/>
<path fill="none" stroke="#183d71" stroke-width="1.35" d="M42.98 106.32L54.23 110.06"/>
<path fill="none" stroke="#183d71" stroke-width="1.27" d="M31.73 110.06L26.48 125.07L36.98 125.07L31.73 110.06"/>
<path fill="#83cbff" stroke="#183d71" stroke-width="1.13" d="M25.73 125.07C29.73 129.56 33.73 129.56 37.73 125.07L25.73 125.07"/>
<path fill="none" stroke="#183d71" stroke-width="1.27" d="M54.23 110.06L48.98 125.07L59.48 125.07L54.23 110.06"/>
<path fill="#83cbff" stroke="#183d71" stroke-width="1.13" d="M48.23 125.07C52.23 129.56 56.23 129.56 60.23 125.07L48.23 125.07"/>
<path fill="none" stroke="#183d71" stroke-width="2.25" d="M36.23 131.81L49.73 131.81"/>
</symbol>
<symbol id="pb-art-healthcare" viewBox="26.48 148.31 33.00 33.00" stroke-linejoin="round" stroke-linecap="round">
<path fill="#278ca8" d="M27.98 164.81C27.98 156.53 34.70 149.81 42.98 149.81C51.26 149.81 57.98 156.53 57.98 164.81C57.98 173.10 51.26 179.81 42.98 179.81C34.70 179.81 27.98 173.10 27.98 164.81"/>
<path fill="none" stroke="#f9ffff" stroke-width="3.75" d="M34.73 164.81L51.23 164.81"/>
<path fill="none" stroke="#f9ffff" stroke-width="3.75" d="M42.98 157.31L42.98 172.31"/>
</symbol>
<symbol id="pb-art-body" viewBox="14 260 175 110" stroke-linejoin="round" stroke-linecap="round">
<path fill="#31ccdc" stroke="#082951" stroke-width="2.07" d="M24.55 345.35L24.55 328.66C25.08 324.43 27.99 322.84 33.29 323.89L35.68 343.76L24.55 345.35"/>
<path fill="#ffffff" stroke="#082951" stroke-width="2.39" d="M38.86 346.15L41.24 315.94C42.30 311.17 48.40 307.72 59.53 305.61L80.20 308.78C87.62 310.37 92.39 314.35 94.51 320.71L96.89 346.15L38.86 346.15"/>
<path fill="#ffffff" stroke="#082951" stroke-width="1.99" d="M42.04 318.32C37.27 318.32 35.15 326.54 35.68 342.97L40.45 347.74L49.19 347.74L49.19 324.68"/>
<path fill="#f9feff" stroke="#082951" stroke-width="1.75" d="M60.32 305.61L56.35 314.35L64.30 325.48L72.25 315.14L71.45 304.82L60.32 305.61"/>
<path fill="#229fc2" stroke="#082951" stroke-width="1.51" d="M58.73 311.96L63.50 318.32L66.68 314.35L65.09 325.48L70.66 344.56L66.68 348.53L61.91 344.56L61.91 326.27L61.12 316.73L58.73 311.96"/>
</symbol>
<symbol id="pb-art-head" viewBox="14 260 175 110" stroke-linejoin="round" stroke-linecap="round">
<path fill="#ffffff" stroke="#082951" stroke-width="2.23" d="M65.89 274.60C56.88 273.01 51.84 276.72 50.78 285.73L52.37 298.45C52.90 303.23 55.82 307.20 61.12 310.37C65.36 313.03 69.60 312.24 73.84 307.99L82.58 297.65L84.97 283.34C83.91 276.45 80.20 273.27 73.84 273.80L65.89 274.60"/>
<path fill="#18365e" stroke="#082951" stroke-width="2.23" d="M50.78 291.29C47.60 280.69 49.99 273.80 57.94 270.62C64.83 266.39 71.45 266.91 77.81 272.21C86.82 272.21 89.21 277.51 84.97 288.11L81.79 287.32L78.61 280.17C73.31 283.87 67.74 284.14 61.91 280.97L57.14 281.75L55.55 291.29L50.78 291.29"/>
<path fill="#ffffff" stroke="#082951" stroke-width="1.59" d="M54.76 292.09C49.99 289.44 48.40 290.50 49.99 295.27C50.52 297.40 52.37 298.19 55.55 297.65"/>
</symbol>
<symbol id="pb-art-eyes" viewBox="14 260 175 110" stroke-linejoin="round" stroke-linecap="round">
<path fill="#082951" d="M62.35 289.19C62.35 288.47 62.92 287.90 63.62 287.90C64.32 287.90 64.89 288.47 64.89 289.19C64.89 289.89 64.32 290.45 63.62 290.45C62.92 290.45 62.35 289.89 62.35 289.19"/>
<path fill="#082951" d="M77.33 289.70C77.33 289 77.90 288.43 78.61 288.43C79.31 288.43 79.88 289 79.88 289.70C79.88 290.40 79.31 290.97 78.61 290.97C77.90 290.97 77.33 290.40 77.33 289.70"/>
</symbol>
<symbol id="pb-art-smile" viewBox="14 260 175 110" stroke-linejoin="round" stroke-linecap="round">
<path fill="none" stroke="#082951" stroke-width="1.11" d="M69.63 291.91L71.22 295.88L68.84 296.67"/>
<path fill="none" stroke="#082951" stroke-width="1.27" d="M63.31 301.82C65.38 304.50 68.02 304.87 71.22 302.92"/>
</symbol>
<symbol id="pb-art-tie" viewBox="14 260 175 110" stroke-linejoin="round" stroke-linecap="round">
<path fill="none" stroke="#082951" stroke-width="1.43" d="M60.25 316.49C59.19 319.14 60.52 321.53 64.23 323.65"/>
</symbol>
<symbol id="pb-art-left-hand" viewBox="14 260 175 110" stroke-linejoin="round" stroke-linecap="round">
<path fill="#ffffff" stroke="#082951" stroke-width="1.99" d="M48.40 342.97C53.17 339.79 59 339.27 65.89 341.38L73.04 344.56L73.04 350.12L46.81 350.12L48.40 342.97"/>
</symbol>
<symbol id="pb-art-right-hand" viewBox="14 260 175 110" stroke-linejoin="round" stroke-linecap="round">
<path fill="#ffffff" stroke="#082951" stroke-width="1.91" d="M80.99 342.17C85.23 337.93 90.80 337.40 97.69 340.58L104.84 346.15L94.51 350.12L82.58 350.12L80.99 342.17"/>
</symbol>
<symbol id="pb-art-computer" viewBox="14 260 175 110" stroke-linejoin="round" stroke-linecap="round">
<path fill="#2b579c" d="M88.94 351.71L104.05 321.50L147.77 321.50L136.64 352.51L88.94 351.71"/>
<path fill="none" stroke="#082951" stroke-width="2.39" d="M88.94 351.71L136.64 352.51L147.77 321.50L104.05 321.50Z"/>
<path fill="#b0eefa" d="M84.97 353.30L137.44 353.30L136.64 356.49L85.76 356.49L84.97 353.30"/>
<path fill="none" stroke="#082951" stroke-width="1.75" d="M84.97 353.30L85.76 356.49L136.64 356.49L137.44 353.30Z"/>
<path fill="#ecffff" d="M119.79 338.99C119.79 337.89 120.93 337 122.33 337C123.74 337 124.87 337.89 124.87 338.99C124.87 340.10 123.74 340.98 122.33 340.98C120.93 340.98 119.79 340.10 119.79 338.99"/>
</symbol>
<symbol id="pb-art-books" viewBox="14 260 175 110" stroke-linejoin="round" stroke-linecap="round">
<path fill="#55d6e5" stroke="#082951" stroke-width="1.99" d="M21.37 342.97L53.17 342.97L53.17 349.33L21.37 349.33C18.19 347.21 18.19 345.10 21.37 342.97"/>
<path fill="none" stroke="#74a3b8" stroke-width="0.80" d="M26.14 346.15L50.78 346.15"/>
<path fill="#e9fdff" stroke="#082951" stroke-width="1.99" d="M21.37 350.12L57.14 350.12L57.14 356.49L21.37 356.49C18.19 354.36 18.19 352.24 21.37 350.12"/>
<path fill="none" stroke="#74a3b8" stroke-width="0.80" d="M26.14 353.30L54.76 353.30"/>
<path fill="#a8e9ef" stroke="#082951" stroke-width="1.99" d="M22.16 357.29L53.96 357.29L53.96 363.64L22.16 363.64C18.98 361.52 18.98 359.40 22.16 357.29"/>
<path fill="none" stroke="#74a3b8" stroke-width="0.80" d="M26.93 360.46L51.58 360.46"/>
</symbol>
<symbol id="pb-art-desk" viewBox="14 260 175 110" stroke-linejoin="round" stroke-linecap="round">
<path fill="#ffffff" d="M149.36 339.79L176.39 339.79L185.93 357.29L158.90 357.29L149.36 339.79"/>
<path fill="none" stroke="#082951" stroke-width="1.99" d="M149.36 339.79L158.90 357.29L185.93 357.29L176.39 339.79Z"/>
<path fill="none" stroke="#082951" stroke-width="1.19" d="M156.52 343.76L173.21 343.76"/>
<path fill="none" stroke="#082951" stroke-width="1.19" d="M159.70 349.33L177.98 349.33"/>
<path fill="none" stroke="#082951" stroke-width="1.19" d="M163.67 353.30L177.19 353.30"/>
<path fill="none" stroke="#082951" stroke-width="1.59" d="M53.96 357.29L185.93 357.29"/>
</symbol>
<symbol id="pb-art-rays" viewBox="14 260 175 110" stroke-linejoin="round" stroke-linecap="round">
<path fill="#56d8e9" d="M99.28 272.21L106.43 267.44L109.61 272.21L100.87 277.79L99.28 272.21"/>
<path fill="none" stroke="#082951" stroke-width="1.59" d="M99.28 272.21L100.87 277.79L109.61 272.21L106.43 267.44Z"/>
<path fill="#56d8e9" d="M104.84 284.93L114.38 283.34L115.18 288.11L104.84 288.91L104.84 284.93"/>
<path fill="none" stroke="#082951" stroke-width="1.59" d="M104.84 284.93L104.84 288.91L115.18 288.11L114.38 283.34Z"/>
<path fill="#56d8e9" d="M104.05 296.06L112.79 300.04L110.41 304.82L101.66 300.04L104.05 296.06"/>
<path fill="none" stroke="#082951" stroke-width="1.59" d="M104.05 296.06L101.66 300.04L110.41 304.82L112.79 300.04Z"/>
<path fill="none" stroke="#082951" stroke-width="2.07" d="M38.06 296.86L34.09 292.88"/>
<path fill="none" stroke="#082951" stroke-width="2.07" d="M30.11 304.02L23.75 302.43"/>
<path fill="none" stroke="#082951" stroke-width="1.59" d="M112.79 307.99L113.59 311.17"/>
</symbol>
<symbol id="pb-art-note" viewBox="142.59 258.50 42.06 52.94" stroke-linejoin="round" stroke-linecap="round">
<path fill="#ffffff" stroke="#082951" stroke-width="2.54" d="M144.09 260L170.46 260L183.15 271.81L183.15 309.94L144.09 309.94L144.09 260"/>
<path fill="#ffffff" stroke="#082951" stroke-width="2.35" d="M170.46 260L170.46 271.81L183.15 271.81"/>
<path fill="#8ee4ef" stroke="#082951" stroke-width="1.13" d="M149.95 268.18L156.79 268.18L156.79 273.62L149.95 273.62Z"/>
<path fill="none" stroke="#082951" stroke-width="1.60" d="M149.95 279.07L175.34 279.07"/>
<path fill="none" stroke="#082951" stroke-width="1.60" d="M149.95 285.42L175.34 285.42"/>
<path fill="none" stroke="#082951" stroke-width="1.60" d="M149.95 291.78L175.34 291.78"/>
<path fill="none" stroke="#082951" stroke-width="1.60" d="M149.95 298.14L170.46 298.14"/>
</symbol>
<symbol id="pb-art-records" viewBox="34.81 371.85 47.89 41.97" stroke-linejoin="round" stroke-linecap="round">
<path fill="#ffffff" d="M36.31 406.08L61.51 399.07L81.19 403.74L55.99 412.32L36.31 406.08"/>
<path fill="none" stroke="#082951" stroke-width="2.19" d="M36.31 406.08L55.99 412.32L81.19 403.74L61.51 399.07Z"/>
<path fill="#ffffff" d="M36.31 397.51L61.51 390.49L81.19 395.17L55.99 403.74L36.31 397.51"/>
<path fill="none" stroke="#082951" stroke-width="2.19" d="M36.31 397.51L55.99 403.74L81.19 395.17L61.51 390.49Z"/>
<path fill="#ffffff" d="M36.31 388.93L61.51 381.92L81.19 386.60L55.99 395.17L36.31 388.93"/>
<path fill="none" stroke="#082951" stroke-width="2.19" d="M36.31 388.93L55.99 395.17L81.19 386.60L61.51 381.92Z"/>
<path fill="#ffffff" d="M36.31 380.36L61.51 373.35L81.19 378.02L55.99 386.60L36.31 380.36"/>
<path fill="none" stroke="#082951" stroke-width="2.19" d="M36.31 380.36L55.99 386.60L81.19 378.02L61.51 373.35Z"/>
</symbol>
<symbol id="pb-art-corrections" viewBox="125.48 373.21 33.00 38.46" stroke-linejoin="round" stroke-linecap="round">
<path fill="#ffffff" stroke="#082951" stroke-width="1.88" d="M126.98 374.71L147.23 374.71L156.98 383.09L156.98 410.17L126.98 410.17L126.98 374.71"/>
<path fill="#ffffff" stroke="#082951" stroke-width="1.74" d="M147.23 374.71L147.23 383.09L156.98 383.09"/>
<path fill="#8ee4ef" stroke="#082951" stroke-width="0.83" d="M131.48 380.51L136.73 380.51L136.73 384.38L131.48 384.38Z"/>
<path fill="none" stroke="#082951" stroke-width="1.18" d="M131.48 388.25L150.98 388.25"/>
<path fill="none" stroke="#082951" stroke-width="1.18" d="M131.48 392.76L150.98 392.76"/>
<path fill="none" stroke="#082951" stroke-width="1.18" d="M131.48 397.28L150.98 397.28"/>
<path fill="none" stroke="#082951" stroke-width="1.18" d="M131.48 401.79L147.23 401.79"/>
<path fill="#ffc663" stroke="#fe6c25" stroke-width="1.05" d="M140.48 406.95L142.60 402.39L151.62 394.64L155.33 397.83L146.31 405.58L140.48 406.95"/>
<path fill="#ff7651" d="M142.60 402.39L148.97 396.92L152.68 400.11L146.31 405.58L142.60 402.39"/>
<path fill="none" stroke="#ff5428" stroke-width="0.70" d="M142.60 402.39L146.31 405.58L152.68 400.11L148.97 396.92Z"/>
<path fill="#fff791" d="M148.97 396.92L151.62 394.64L155.33 397.83L152.68 400.11L148.97 396.92"/>
<path fill="none" stroke="#e1a135" stroke-width="0.70" d="M148.97 396.92L152.68 400.11L155.33 397.83L151.62 394.64Z"/>
<path fill="none" stroke="#ffe67c" stroke-width="0.70" d="M144.94 403.48L150.77 398.47"/>
<path fill="#082951" d="M140.48 406.95L142.07 403.76L144.72 406.04L140.48 406.95"/>
</symbol>
<symbol id="pb-art-draft" viewBox="214.81 373.37 41.09 38.15" stroke-linejoin="round" stroke-linecap="round">
<path fill="#ffffff" stroke="#082951" stroke-width="2.03" d="M216.31 376.07C216.31 375.40 216.85 374.87 217.51 374.87L253.20 374.87C253.87 374.87 254.40 375.40 254.40 376.07L254.40 408.82C254.40 409.48 253.87 410.02 253.20 410.02L217.51 410.02C216.85 410.02 216.31 409.48 216.31 408.82L216.31 376.07"/>
<path fill="#22c8d7" stroke="#082951" stroke-width="1.22" d="M217.14 376.46C217.14 376.02 217.49 375.67 217.94 375.67L252.78 375.67C253.22 375.67 253.57 376.02 253.57 376.46L253.57 382.06C253.57 382.50 253.22 382.86 252.78 382.86L217.94 382.86C217.49 382.86 217.14 382.50 217.14 382.06L217.14 376.46"/>
<path fill="#faffff" d="M219.37 378.86C219.37 378.29 219.86 377.82 220.45 377.82C221.04 377.82 221.53 378.29 221.53 378.86C221.53 379.43 221.04 379.90 220.45 379.90C219.86 379.90 219.37 379.43 219.37 378.86"/>
<path fill="#082951" d="M246.78 378.86C246.78 378.33 247.23 377.90 247.78 377.90C248.33 377.90 248.77 378.33 248.77 378.86C248.77 379.39 248.33 379.82 247.78 379.82C247.23 379.82 246.78 379.39 246.78 378.86"/>
<path fill="none" stroke="#3d91a7" stroke-width="1.14" d="M217.97 386.85L252.75 386.85"/>
<path fill="none" stroke="#3d91a7" stroke-width="1.14" d="M217.97 393.24L252.75 393.24"/>
<path fill="none" stroke="#3d91a7" stroke-width="1.14" d="M217.97 399.63L252.75 399.63"/>
<path fill="none" stroke="#3d91a7" stroke-width="1.14" d="M217.97 406.02L252.75 406.02"/>
<path fill="none" stroke="#3d91a7" stroke-width="1.14" d="M227.07 383.65L227.07 409.22"/>
<path fill="none" stroke="#3d91a7" stroke-width="1.14" d="M238.67 383.65L238.67 409.22"/>
<path fill="none" stroke="#3d91a7" stroke-width="1.14" d="M248.61 383.65L248.61 409.22"/>
</symbol>
<symbol id="pb-art-rules" viewBox="303.98 373.17 39.75 40.64" stroke-linejoin="round" stroke-linecap="round">
<path fill="#b4e7ef" stroke="#082951" stroke-width="1.80" d="M305.48 377.82C305.48 376.99 306.15 376.32 306.98 376.32L338.48 376.32C339.31 376.32 339.98 376.99 339.98 377.82L339.98 410.82C339.98 411.65 339.31 412.32 338.48 412.32L306.98 412.32C306.15 412.32 305.48 411.65 305.48 410.82L305.48 377.82"/>
<path fill="#ffffff" stroke="#082951" stroke-width="1.82" d="M312.23 374.67L332.48 374.67L342.23 382.54L342.23 407.96L312.23 407.96L312.23 374.67"/>
<path fill="#ffffff" stroke="#082951" stroke-width="1.68" d="M332.48 374.67L332.48 382.54L342.23 382.54"/>
<path fill="none" stroke="#082951" stroke-width="1.41" d="M316.73 384.36L318.98 386.17L323.48 381.94"/>
<path fill="none" stroke="#082951" stroke-width="1.21" d="M326.48 384.36L336.23 384.36"/>
<path fill="none" stroke="#082951" stroke-width="1.41" d="M316.73 391.62L318.98 393.44L323.48 389.20"/>
<path fill="none" stroke="#082951" stroke-width="1.21" d="M326.48 391.62L336.23 391.62"/>
<path fill="none" stroke="#082951" stroke-width="1.41" d="M316.73 398.88L318.98 400.70L323.48 396.46"/>
<path fill="none" stroke="#082951" stroke-width="1.21" d="M326.48 398.88L336.23 398.88"/>
<path fill="none" stroke="#082951" stroke-width="1.21" d="M326.48 403.12L336.23 403.12"/>
</symbol>
<symbol id="pb-art-bot" viewBox="825.31 78.32 64.12 85.50" stroke-linejoin="round" stroke-linecap="round">
<path fill="none" stroke="#082951" stroke-width="1.87" d="M851.93 96.32L851.93 83.58"/>
<path fill="#21d4db" stroke="#082951" stroke-width="1.65" d="M848.18 83.58C848.18 81.50 849.86 79.82 851.93 79.82C854 79.82 855.68 81.50 855.68 83.58C855.68 85.64 854 87.32 851.93 87.32C849.86 87.32 848.18 85.64 848.18 83.58"/>
<path fill="#f9feff" stroke="#082951" stroke-width="1.87" d="M844.43 130.07L839.18 135.32L833.93 151.07C832.93 154.57 834.93 156.83 839.93 157.82L873.68 157.82L875.18 139.08L866.18 130.07L844.43 130.07"/>
<path fill="none" stroke="#082951" stroke-width="1.50" d="M841.43 135.32L849.68 148.82L844.43 157.82"/>
<path fill="none" stroke="#5d9bb4" stroke-width="1.20" d="M853.43 136.08L855.68 149.57"/>
<path fill="#f4ffff" stroke="#082951" stroke-width="2.10" d="M829.43 113.57C829.43 103.63 839.51 95.57 851.93 95.57C864.36 95.57 874.43 103.63 874.43 113.57C874.43 123.52 864.36 131.57 851.93 131.57C839.51 131.57 829.43 123.52 829.43 113.57"/>
<path fill="#06264d" stroke="#082951" stroke-width="1.65" d="M833.93 114.32C833.93 108.52 838.63 103.82 844.43 103.82L859.43 103.82C865.23 103.82 869.93 108.52 869.93 114.32L869.93 117.32C869.93 123.13 865.23 127.83 859.43 127.83L844.43 127.83C838.63 127.83 833.93 123.13 833.93 117.32L833.93 114.32"/>
<path fill="#83e8ee" stroke="#082951" stroke-width="1.73" d="M826.81 113.57C826.81 111.29 828.66 109.45 830.93 109.45C833.21 109.45 835.06 111.29 835.06 113.57C835.06 115.85 833.21 117.69 830.93 117.69C828.66 117.69 826.81 115.85 826.81 113.57"/>
<path fill="#83e8ee" stroke="#082951" stroke-width="1.73" d="M868.81 113.57C868.81 111.29 870.66 109.45 872.93 109.45C875.21 109.45 877.06 111.29 877.06 113.57C877.06 115.85 875.21 117.69 872.93 117.69C870.66 117.69 868.81 115.85 868.81 113.57"/>
<path fill="#e9ffff" d="M840.83 113.57C840.83 112.20 842.11 111.09 843.68 111.09C845.26 111.09 846.53 112.20 846.53 113.57C846.53 114.93 845.26 116.05 843.68 116.05C842.11 116.05 840.83 114.93 840.83 113.57"/>
<path fill="#e9ffff" d="M858.08 113.57C858.08 112.20 859.36 111.09 860.93 111.09C862.51 111.09 863.78 112.20 863.78 113.57C863.78 114.93 862.51 116.05 860.93 116.05C859.36 116.05 858.08 114.93 858.08 113.57"/>
<path fill="none" stroke="#eaffff" stroke-width="1.50" d="M847.43 120.32C850.43 123.32 853.68 123.08 857.18 119.58"/>
<path fill="#faffff" stroke="#082951" stroke-width="1.65" d="M833.18 145.08C829.68 151.57 829.43 155.82 832.43 157.82L841.43 157.82L843.68 151.07L833.18 145.08"/>
<path fill="#155674" d="M854.18 159.32L862.43 136.08L887.93 136.08L881.18 159.32L854.18 159.32"/>
<path fill="none" stroke="#082951" stroke-width="1.87" d="M854.18 159.32L881.18 159.32L887.93 136.08L862.43 136.08Z"/>
<path fill="#b7f1f5" d="M850.43 159.32L882.68 159.32L881.18 162.32L851.93 162.32L850.43 159.32"/>
<path fill="none" stroke="#082951" stroke-width="1.42" d="M850.43 159.32L851.93 162.32L881.18 162.32L882.68 159.32Z"/>
<path fill="#f9ffff" d="M870.98 148.82C870.98 147.91 871.86 147.17 872.93 147.17C874.01 147.17 874.88 147.91 874.88 148.82C874.88 149.73 874.01 150.47 872.93 150.47C871.86 150.47 870.98 149.73 870.98 148.82"/>
</symbol>
<symbol id="pb-art-return" viewBox="930.71 91.64 37.19 46.42" stroke-linejoin="round" stroke-linecap="round">
<path fill="#ffffff" stroke="#082951" stroke-width="2.22" d="M932.21 93.14L955.29 93.14L966.40 103.40L966.40 136.56L932.21 136.56L932.21 93.14"/>
<path fill="#ffffff" stroke="#082951" stroke-width="2.05" d="M955.29 93.14L955.29 103.40L966.40 103.40"/>
<path fill="#99f0f2" stroke="#082951" stroke-width="0.99" d="M937.34 100.25L943.32 100.25L943.32 104.98L937.34 104.98Z"/>
<path fill="none" stroke="#082951" stroke-width="1.15" d="M937.34 111.31L960.41 111.31"/>
<path fill="none" stroke="#082951" stroke-width="1.15" d="M937.34 117.61L960.41 117.61"/>
<path fill="none" stroke="#082951" stroke-width="1.15" d="M937.34 123.94L960.41 123.94"/>
<path fill="none" stroke="#082951" stroke-width="1.15" d="M937.34 130.24L960.41 130.24"/>
<path fill="none" stroke="#082951" stroke-width="1.15" d="M937.34 111.31L937.34 131.03"/>
<path fill="none" stroke="#082951" stroke-width="1.15" d="M945.03 111.31L945.03 131.03"/>
<path fill="none" stroke="#082951" stroke-width="1.15" d="M952.72 111.31L952.72 131.03"/>
<path fill="none" stroke="#082951" stroke-width="1.15" d="M960.41 111.31L960.41 131.03"/>
<path fill="#b3eef1" d="M937.34 111.30L960.42 111.30L960.42 116.83L937.34 116.83Z"/>
<path fill="none" stroke="#082951" stroke-width="1.15" d="M937.34 111.31L937.34 131.03"/>
<path fill="none" stroke="#082951" stroke-width="1.15" d="M945.03 111.31L945.03 131.03"/>
<path fill="none" stroke="#082951" stroke-width="1.15" d="M952.72 111.31L952.72 131.03"/>
<path fill="none" stroke="#082951" stroke-width="1.15" d="M960.41 111.31L960.41 131.03"/>
</symbol>
<symbol id="pb-art-memo" viewBox="1000.84 90.77 35.79 46.43" stroke-linejoin="round" stroke-linecap="round">
<path fill="#ffffff" stroke="#082951" stroke-width="2.17" d="M1002.34 92.27L1024.48 92.27L1035.13 102.54L1035.13 135.70L1002.34 135.70L1002.34 92.27"/>
<path fill="#ffffff" stroke="#082951" stroke-width="2.01" d="M1024.48 92.27L1024.48 102.54L1035.13 102.54"/>
<path fill="none" stroke="#082951" stroke-width="1.45" d="M1008.08 108.85L1029.39 108.85"/>
<path fill="none" stroke="#082951" stroke-width="1.45" d="M1008.08 115.17L1029.39 115.17"/>
<path fill="none" stroke="#082951" stroke-width="1.45" d="M1008.08 121.48L1029.39 121.48"/>
<path fill="none" stroke="#082951" stroke-width="1.45" d="M1008.08 127.81L1029.39 127.81"/>
</symbol>
<symbol id="pb-art-know" viewBox="507.64 348.34 42.59 47.32" stroke-linejoin="round" stroke-linecap="round">
<path fill="#38c6d0" d="M524.67 374.53L509.14 391.24L514.58 394.15L530.10 378.17L524.67 374.53"/>
<path fill="none" stroke="#082951" stroke-width="2.10" d="M524.67 374.53L530.10 378.17L514.58 394.15L509.14 391.24Z"/>
<path fill="#55d5dc" stroke="#082951" stroke-width="2.10" d="M517.68 364.37C517.68 356.33 524.63 349.84 533.21 349.84C541.78 349.84 548.73 356.33 548.73 364.37C548.73 372.39 541.78 378.89 533.21 378.89C524.63 378.89 517.68 372.39 517.68 364.37"/>
<path fill="#f8ffff" stroke="#082951" stroke-width="1.50" d="M521.56 364.37C521.56 358.34 526.78 353.46 533.21 353.46C539.64 353.46 544.85 358.34 544.85 364.37C544.85 370.38 539.64 375.26 533.21 375.26C526.78 375.26 521.56 370.38 521.56 364.37"/>
<path fill="none" stroke="#bcf4f9" stroke-width="1.65" d="M525.44 358.54C530.62 354.19 535.54 353.70 540.19 357.09"/>
</symbol>
<symbol id="pb-art-gears" viewBox="674.20 344.73 50.08 51.71" stroke-linejoin="round" stroke-linecap="round">
<path fill="#37bddf" stroke="#082951" stroke-width="1.73" d="M702.02 373.21L705.50 375.09L704.10 379.78L700.16 379.45L699.35 380.53L700.81 384.21L696.72 386.91L693.91 384.12L692.60 384.43L691.35 388.19L686.49 387.63L686.13 383.68L684.92 383.08L681.55 385.15L678.18 381.59L680.44 378.34L679.91 377.11L675.99 376.53L675.70 371.64L679.52 370.60L679.91 369.31L677.28 366.35L680.20 362.42L683.79 364.07L684.92 363.33L684.81 359.37L689.57 358.24L691.26 361.82L692.60 361.98L695.05 358.88L699.44 361.07L698.43 364.89L699.35 365.88L703.23 365.09L705.18 369.58L701.94 371.86L702.02 373.21"/>
<path fill="#f8feff" stroke="#082951" stroke-width="1.58" d="M685.67 373.21C685.67 370.47 687.88 368.26 690.62 368.26C693.35 368.26 695.57 370.47 695.57 373.21C695.57 375.94 693.35 378.16 690.62 378.16C687.88 378.16 685.67 375.94 685.67 373.21"/>
<path fill="#37bddf" stroke="#082951" stroke-width="1.73" d="M720.17 357.45L722.78 358.87L721.73 362.40L718.77 362.13L718.17 362.95L719.26 365.71L716.19 367.73L714.09 365.63L713.10 365.88L712.17 368.69L708.52 368.27L708.25 365.31L707.34 364.85L704.82 366.41L702.29 363.74L703.98 361.31L703.59 360.39L700.65 359.94L700.43 356.27L703.29 355.50L703.59 354.54L701.61 352.31L703.80 349.36L706.50 350.61L707.34 350.05L707.26 347.09L710.83 346.23L712.10 348.92L713.10 349.04L714.95 346.71L718.23 348.35L717.47 351.22L718.17 351.95L721.08 351.35L722.53 354.73L720.11 356.45L720.17 357.45"/>
<path fill="#f8feff" stroke="#082951" stroke-width="1.58" d="M707.91 357.45C707.91 355.40 709.57 353.75 711.62 353.75C713.67 353.75 715.33 355.40 715.33 357.45C715.33 359.50 713.67 361.17 711.62 361.17C709.57 361.17 707.91 359.50 707.91 357.45"/>
<path fill="#37bddf" stroke="#082951" stroke-width="1.73" d="M718.07 387.46L719.81 388.39L719.11 390.74L717.14 390.58L716.73 391.12L717.46 392.96L715.42 394.31L714.02 392.92L713.36 393.07L712.74 394.95L710.30 394.66L710.13 392.70L709.52 392.39L707.83 393.43L706.15 391.65L707.28 390.03L707.01 389.41L705.06 389.12L704.91 386.67L706.82 386.15L707.01 385.51L705.70 384.03L707.16 382.06L708.96 382.89L709.52 382.52L709.46 380.54L711.84 379.97L712.68 381.76L713.36 381.85L714.59 380.29L716.78 381.39L716.27 383.30L716.73 383.79L718.68 383.39L719.64 385.64L718.03 386.78L718.07 387.46"/>
<path fill="#f8feff" stroke="#082951" stroke-width="1.58" d="M709.89 387.46C709.89 386.09 711 384.98 712.37 384.98C713.74 384.98 714.84 386.09 714.84 387.46C714.84 388.82 713.74 389.93 712.37 389.93C711 389.93 709.89 388.82 709.89 387.46"/>
</symbol>
<symbol id="pb-art-close" viewBox="842.12 350.71 31.50 35.25" stroke-linejoin="round" stroke-linecap="round">
<path fill="#15ac99" stroke="#082951" stroke-width="1.87" d="M857.87 352.21C852.62 356.70 847.37 358.20 843.62 358.20L845.87 370.96C847.37 376.21 852.62 380.71 857.87 384.46C863.87 380.71 868.37 376.21 870.62 370.21L872.12 358.20C866.12 358.20 861.62 355.20 857.87 352.21"/>
<path fill="none" stroke="#ffffff" stroke-width="2.25" d="M851.12 368.71L854.87 372.46L862.37 363.45"/>
</symbol>
<symbol id="pb-art-warning" viewBox="523.87 200.18 37.60 38.69" stroke-linejoin="round" stroke-linecap="round">
<path fill="#ffffff" stroke="#082951" stroke-width="1.69" d="M525.37 201.68L543.26 201.68L551.88 209.38L551.88 234.25L525.37 234.25L525.37 201.68"/>
<path fill="#ffffff" stroke="#082951" stroke-width="1.57" d="M543.26 201.68L543.26 209.38L551.88 209.38"/>
<path fill="#8ee4ef" stroke="#082951" stroke-width="0.75" d="M529.35 207.01L533.99 207.01L533.99 210.56L529.35 210.56Z"/>
<path fill="none" stroke="#082951" stroke-width="1.07" d="M529.35 214.11L546.58 214.11"/>
<path fill="none" stroke="#082951" stroke-width="1.07" d="M529.35 218.27L546.58 218.27"/>
<path fill="none" stroke="#082951" stroke-width="1.07" d="M529.35 222.40L546.58 222.40"/>
<path fill="none" stroke="#082951" stroke-width="1.07" d="M529.35 226.55L543.26 226.55"/>
<path fill="#ffe3ad" stroke="#ff4728" stroke-width="1.25" d="M549.56 222.35C549.96 221.63 550.56 221.99 551.36 223.42L559.17 235.76C559.97 236.84 559.37 237.37 557.37 237.37L541.75 237.37C540.15 237.37 539.75 236.67 540.55 235.23L548.36 223.42C548.76 222.71 549.16 222.35 549.56 222.35"/>
<path fill="none" stroke="#ffffff" stroke-width="1.53" d="M549.56 226.64L549.56 232.02"/>
<path fill="#ba4b28" d="M548.72 234.70C548.72 234.27 549.10 233.95 549.56 233.95C550.02 233.95 550.40 234.27 550.40 234.70C550.40 235.11 550.02 235.44 549.56 235.44C549.10 235.44 548.72 235.11 548.72 234.70"/>
</symbol>
<symbol id="pb-art-artifacts" viewBox="1122.87 103.92 28.82 38.46" stroke-linejoin="round" stroke-linecap="round">
<path fill="#ffffff" stroke="#082951" stroke-width="1.74" d="M1124.37 105.42L1141.80 105.42L1150.19 113.80L1150.19 140.88L1124.37 140.88L1124.37 105.42"/>
<path fill="#ffffff" stroke="#082951" stroke-width="1.61" d="M1141.80 105.42L1141.80 113.80L1150.19 113.80"/>
<path fill="#8ee4ef" stroke="#082951" stroke-width="0.77" d="M1128.25 111.23L1132.77 111.23L1132.77 115.09L1128.25 115.09Z"/>
<path fill="none" stroke="#082951" stroke-width="1.10" d="M1128.25 118.96L1145.02 118.96"/>
<path fill="none" stroke="#082951" stroke-width="1.10" d="M1128.25 123.48L1145.02 123.48"/>
<path fill="none" stroke="#082951" stroke-width="1.10" d="M1128.25 127.98L1145.02 127.98"/>
<path fill="none" stroke="#082951" stroke-width="1.10" d="M1128.25 132.51L1141.80 132.51"/>
</symbol>
<symbol id="pb-art-store" viewBox="1175.75 102.55 29.29 41.21" stroke-linejoin="round" stroke-linecap="round">
<path fill="#a8ecf4" stroke="#082951" stroke-width="1.61" d="M1177.25 111.41C1177.25 104.05 1203.54 104.05 1203.54 111.41L1203.54 134.91C1203.54 142.26 1177.25 142.26 1177.25 134.91L1177.25 111.41"/>
<path fill="#caf6fa" stroke="#082951" stroke-width="1.61" d="M1177.25 111.41C1177.25 108.56 1183.13 106.26 1190.39 106.26C1197.65 106.26 1203.54 108.56 1203.54 111.41C1203.54 114.24 1197.65 116.54 1190.39 116.54C1183.13 116.54 1177.25 114.24 1177.25 111.41"/>
<path fill="none" stroke="#082951" stroke-width="1.39" d="M1177.25 119.48C1177.98 126.09 1202.81 126.09 1203.54 119.48"/>
<path fill="none" stroke="#082951" stroke-width="1.39" d="M1177.25 126.83C1177.98 133.44 1202.81 133.44 1203.54 126.83"/>
<path fill="none" stroke="#082951" stroke-width="1.39" d="M1177.25 134.18C1177.98 140.79 1202.81 140.79 1203.54 134.18"/>
</symbol>
<symbol id="pb-art-state" viewBox="1222.07 104.77 28.46 36.75" stroke-linejoin="round" stroke-linecap="round">
<path fill="#38ccd3" stroke="#082951" stroke-width="1.57" d="M1223.57 121.27C1223.57 120.86 1223.91 120.52 1224.32 120.52L1228.57 120.52C1228.98 120.52 1229.32 120.86 1229.32 121.27L1229.32 129.52C1229.32 129.94 1228.98 130.27 1228.57 130.27L1224.32 130.27C1223.91 130.27 1223.57 129.94 1223.57 129.52L1223.57 121.27"/>
<path fill="#37c7ec" stroke="#082951" stroke-width="1.57" d="M1233.43 115.28C1233.43 114.86 1233.76 114.53 1234.18 114.53L1238.43 114.53C1238.84 114.53 1239.18 114.86 1239.18 115.28L1239.18 129.52C1239.18 129.94 1238.84 130.27 1238.43 130.27L1234.18 130.27C1233.76 130.27 1233.43 129.94 1233.43 129.52L1233.43 115.28"/>
<path fill="#00b6b8" stroke="#082951" stroke-width="1.57" d="M1243.28 107.02C1243.28 106.61 1243.62 106.27 1244.03 106.27L1248.28 106.27C1248.70 106.27 1249.03 106.61 1249.03 107.02L1249.03 129.52C1249.03 129.94 1248.70 130.27 1248.28 130.27L1244.03 130.27C1243.62 130.27 1243.28 129.94 1243.28 129.52L1243.28 107.02"/>
<path fill="none" stroke="#082951" stroke-width="1.96" d="M1220.28 134.77L1253.14 134.77"/>
<path fill="none" stroke="#082951" stroke-width="1.57" d="M1233.43 135.52L1232.60 140.02"/>
<path fill="none" stroke="#082951" stroke-width="1.57" d="M1241.64 135.52L1242.46 140.02"/>
<path fill="none" stroke="#082951" stroke-width="1.57" d="M1229.32 140.02L1245.75 140.02"/>
</symbol>
<symbol id="pb-art-score" viewBox="1398.87 93.79 30.90 37.02" stroke-linejoin="round" stroke-linecap="round">
<path fill="#ffffff" stroke="#082951" stroke-width="1.77" d="M1400.37 95.29L1419.20 95.29L1428.27 103.33L1428.27 129.31L1400.37 129.31L1400.37 95.29"/>
<path fill="#ffffff" stroke="#082951" stroke-width="1.64" d="M1419.20 95.29L1419.20 103.33L1428.27 103.33"/>
<path fill="#40d8ce" stroke="#082951" stroke-width="1.05" d="M1405.25 113.23L1408.74 113.23L1408.74 123.74L1405.25 123.74Z"/>
<path fill="#47c9ec" stroke="#082951" stroke-width="1.05" d="M1412.23 108.90L1415.72 108.90L1415.72 123.74L1412.23 123.74Z"/>
<path fill="#00aea5" stroke="#082951" stroke-width="1.05" d="M1419.20 105.19L1422.69 105.19L1422.69 123.74L1419.20 123.74Z"/>
<path fill="none" stroke="#00aaa5" stroke-width="1.31" d="M1404.55 103.95L1406.64 105.81L1410.13 102.10"/>
</symbol>
<symbol id="pb-art-pass" viewBox="1392.67 154.51 30.33 28.27" stroke-linejoin="round" stroke-linecap="round">
<path fill="#15ac99" stroke="#082951" stroke-width="1.95" d="M1394.17 168.64C1394.17 161.66 1400.29 156.01 1407.84 156.01C1415.39 156.01 1421.50 161.66 1421.50 168.64C1421.50 175.63 1415.39 181.27 1407.84 181.27C1400.29 181.27 1394.17 175.63 1394.17 168.64"/>
<path fill="none" stroke="#ffffff" stroke-width="2.70" d="M1401.62 168.64L1405.35 172.09L1412.81 163.82"/>
</symbol>
`;
