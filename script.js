const dataProduk = [
      // 10 CLEANSER
      { kategori: "cleanser", brand: "Wardah", nama: "Vitamin C + 8X NMF Amino Radiant Charge Gel Cleanser", harga: "Rp 34.000", desc: "Gel cleanser dengan vitamin C dan 8X NMF amino untuk membersihkan wajah.", warna: "e8f3ee", gambar: "https://d2jlkn4m127vak.cloudfront.net/medias/products/thumbnail-1722312998.webp" },
      { kategori: "cleanser", brand: "Somethinc", nama: "Low pH Gentle Jelly Cleanser", harga: "Rp 99.000", desc: "Tekstur jelly lembut tanpa membuat kulit terasa kering atau ketarik.", warna: "f3e8ee", gambar: "https://images.somethinc.com/uploads/products/thumbs/500x500/Jelly_Cleanser.jpg" },
      { kategori: "cleanser", brand: "Skintific", nama: "5X Ceramide Low pH Gentle Care Cleanser 120ml", harga: "Rp 89.000", desc: "Membersihkan kotoran sekaligus menjaga kesehatan skin barrier.", warna: "e8eef3", gambar: "https://cdn.shopify.com/s/files/1/0765/0318/7669/files/sg-11134201-8259i-mv5e2oszqrd1f0.jpg?v=1794195044" },
      { kategori: "cleanser", brand: "NPURE", nama: "Noni Probiotics Cleanse Me Softly Gel Cleanser 50ml", harga: "Rp 69.000", desc: "Pembersih berbasis gel dengan rangkaian Noni Probiotics untuk kulit sensitif.", warna: "eef3e8", gambar: "https://cdn.shopify.com/s/files/1/0550/8205/7898/files/NONI_Template_SKU-05.jpg?v=1782720828" },
      { kategori: "cleanser", brand: "Facetology", nama: "Triple Care Acne Calm Cleanser", harga: "Rp 67.500", desc: "Membersihkan pori-pori tersumbat dan merawat kulit berjerawat.", warna: "f3efe8", gambar: "https://facetology.id/wp-content/uploads/2025/03/Facetology-Triple-Care-Acne-Calm-Cleanser.webp" },
      { kategori: "cleanser", brand: "Labore", nama: "GentleBiome™ Mild Cleanser", harga: "Rp 85.000", desc: "Formula non-soap dan non-foam yang aman untuk kulit super kering.", warna: "e8f1f3", gambar: "https://image.femaledaily.com/dyn/210/images/prod-pics/product_1634804700_Labore___M_800x800.png" },
      { kategori: "cleanser", brand: "Avoskin", nama: "Gentle Facial Wash Natural Sublime Facial Cleanser 100ml", harga: "Rp 119.000", desc: "Pembersih wajah dengan marula oil dan kale untuk membersihkan sekaligus melembapkan.", warna: "f0e8f3", gambar: "https://avoskin-2023.s3.ap-southeast-3.amazonaws.com/uploads/2020/11/LA_AVO_JUL_PDP-General_Web-New_Natural-Sublime-Facial-Cleanser.jpg" },
      { kategori: "cleanser", brand: "Whitelab", nama: "Brightening Facial Wash", harga: "Rp 42.000", desc: "Membersihkan wajah kusam dengan niacinamide, HyaluComplex-10, dan marine collagen.", warna: "e8f3ec", gambar: "https://www.whitelab.co.id/698-home_default/whitelab-brightening-facial-wash.jpg" },
      { kategori: "cleanser", brand: "Azarine", nama: "Acne Gentle Cleansing Foam 75ml", harga: "Rp 35.000", desc: "Pembersih wajah untuk kulit rentan berjerawat.", warna: "f3ebe8", gambar: "https://flitts.sgp1.cdn.digitaloceanspaces.com/unified-ecommerce-staging/sciparock/6a6824a5c6c08069e1a2963c/images/376f8c45-46e4-4f7a-b908-d138a6070063.jpeg" },
      { kategori: "cleanser", brand: "Emina", nama: "Bright Stuff Face Wash 100ml", harga: "Rp 21.000", desc: "Ekstrak summer plum dan vitamin B3 untuk wajah bersih cerah merona.", warna: "f3e8f0", gambar: "https://www.eminacosmetics.com/cfind/source/thumb/images/product/toner/bright-stuff/cover_w236_h255_face-wash-new.png" },

      // 10 TONER
      { kategori: "toner", brand: "Wardah", nama: "Crystal Secret Exfoliating Toner with Natural AHA+PHA", harga: "Rp 85.000", desc: "Toner eksfoliasi dengan natural AHA dan PHA untuk membantu memperbarui tekstur kulit.", warna: "e8f3ee", gambar: "https://d2jlkn4m127vak.cloudfront.net/medias/products/thumbnail-1645419263.png" },
      { kategori: "toner", brand: "Somethinc", nama: "Calm Down! PHA 3% Soothing Everyday Toner", harga: "Rp 119.000", desc: "Toner PHA 3% yang menenangkan dan membantu menjaga kenyamanan kulit sensitif.", warna: "f3e8ee", gambar: "https://images.somethinc.com/uploads/products/thumbs/500x500/PDP_Cover_Calm_Down_Toner2.jpg" },
      { kategori: "toner", brand: "Skintific", nama: "5X Ceramide Soothing Essence Toner 80ml", harga: "Rp 115.000", desc: "Meredakan kulit iritasi dan membantu menjaga skin barrier serta kelembapan.", warna: "e8eef3", gambar: "https://cdn.shopify.com/s/files/1/0765/0318/7669/files/id-11134207-81zth-mejftmc4mrd3e9.jpg?v=1794195853" },
      { kategori: "toner", brand: "NPURE", nama: "Acne Face Toner Centella Asiatica 150ml", harga: "Rp 95.000", desc: "Toner Centella Asiatica untuk merawat kulit berjerawat.", warna: "eef3e8", gambar: "https://cdn.shopify.com/s/files/1/0550/8205/7898/files/CICA_Template_SKU-02.jpg?v=1784518832" },
      { kategori: "toner", brand: "Facetology", nama: "Triple Care ExfoLiquid Toner", harga: "Rp 75.000", desc: "Toner eksfoliasi AHA, BHA, PHA, LHA, dan PGA untuk membantu meratakan tekstur kulit.", warna: "f3efe8", gambar: "https://facetology.id/wp-content/uploads/2024/06/toner-600x600.png" },
      { kategori: "toner", brand: "Labore", nama: "GentleBiome™ Hydration Toner", harga: "Rp 140.000", desc: "Toner hidrasi untuk membantu menjaga kelembapan dan kenyamanan skin barrier.", warna: "e8f1f3", gambar: "https://image.femaledaily.com/dyn/210/images/prod-pics/product_1634804750_Labore___H_800x800.png" },
      { kategori: "toner", brand: "Avoskin", nama: "Your Skin Bae Vitamin C Toner", harga: "Rp 189.000", desc: "Toner Vitamin C, niacinamide, carrot extract, dan raspberry untuk membantu mencerahkan kulit.", warna: "f0e8f3", gambar: "https://avoskin-2023.s3.ap-southeast-3.amazonaws.com/uploads/2021/05/LA_AVO_JUL_PDP_Web-New_Your-Skin-Bae-Vitamin-C-2_-Niacinamide-2_-Carrot-Extract-Raspberry-Toner.jpg" },
      { kategori: "toner", brand: "Whitelab", nama: "N-Dose+ Intensive Brightening Essence Toner", harga: "Rp 48.000", desc: "Toner untuk membantu mengembalikan pH alami kulit wajah.", warna: "e8f3ec", gambar: "https://www.whitelab.co.id/645-home_default/whitelab-n-dose-intensive-brightening-essence-toner.jpg" },
      { kategori: "toner", brand: "Azarine", nama: "Azarine Toner for All Skin Types 90ml", harga: "Rp 65.000", desc: "Toner multi-varian untuk membantu merawat kulit kusam, berminyak, berjerawat, atau kering.", warna: "f3ebe8", gambar: "https://flitts.sgp1.cdn.digitaloceanspaces.com/unified-ecommerce-staging/sciparock/6a6824a5c6c08069e1a2963c/images/f0a9badd-786e-488d-aa75-232599695612.jpeg" },
      { kategori: "toner", brand: "Emina", nama: "Ms. Pimple Acne Solution Face Toner", harga: "Rp 26.000", desc: "Mengontrol minyak berlebih dan menyegarkan kulit rentan berjerawat.", warna: "f3e8f0", gambar: "https://image.femaledaily.com/dyn/300/images/prod-pics/product_1655285845_Face_Toner_800x800.jpg" },

      // 10 SERUM
      { kategori: "serum", brand: "Wardah", nama: "Crystal Secret 3% Tranexamic Complex + Alpha Arbutin Dark Spot Corrector Serum", harga: "Rp 58.000", desc: "Serum dengan tranexamic complex dan alpha arbutin untuk membantu merawat tampilan noda gelap.", warna: "e8f3ee", gambar: "https://d2jlkn4m127vak.cloudfront.net/medias/products/thumbnail-1730253170.webp" },
      { kategori: "serum", brand: "Somethinc", nama: "Gentle Bright Niacinamide + Alpha Arbutin Serum", harga: "Rp 115.000", desc: "Serum pencerah untuk membantu merawat kulit normal hingga sensitif.", warna: "f3e8ee", gambar: "https://images.somethinc.com/uploads/products/thumbs/500x500/Gentle_Bright.jpg" },
      { kategori: "serum", brand: "Skintific", nama: "MSH Niacinamide Brightening Serum 50ml", harga: "Rp 129.000", desc: "Serum niacinamide untuk membantu mencerahkan wajah dan menyamarkan bekas jerawat.", warna: "e8eef3", gambar: "https://cdn.shopify.com/s/files/1/0765/0318/7669/files/sg-11134201-825b4-mv5e2oliikug06.jpg?v=1794195093" },
      { kategori: "serum", brand: "NPURE", nama: "Marigold Anti-Aging Youth Defense Face Serum", harga: "Rp 119.000", desc: "Serum Marigold untuk membantu menjaga elastisitas kulit dan menyamarkan garis halus.", warna: "eef3e8", gambar: "https://cdn.shopify.com/s/files/1/0550/8205/7898/files/MARIGOLD_Template_SKU-01.jpg?v=1784534869" },
      { kategori: "serum", brand: "Facetology", nama: "Triple Care Purple Ranger Peeling Treatment Serum 13.5% Total Acids", harga: "Rp 95.000", desc: "Serum peeling dengan AHA, BHA, dan PHA untuk membantu memperbaiki tekstur kulit.", warna: "f3efe8", gambar: "https://facetology.id/wp-content/uploads/2024/12/FACETOLOGY-Peeling-Serum-853x1024.jpg" },
      { kategori: "serum", brand: "Labore", nama: "Barrier Repair Serum", harga: "Rp 172.000", desc: "Serum perawatan skin barrier untuk membantu menjaga kelembapan dan merawat kulit sensitif.", warna: "e8f1f3", gambar: "https://image.femaledaily.com/dyn/210/images/prod-pics/product_1676429470_9a0a0fae_a_800x800.png" },
      { kategori: "serum", brand: "Avoskin", nama: "Your Skin Bae Alpha Arbutin 3% Serum 30ml", harga: "Rp 139.000", desc: "Serum Alpha Arbutin 3% untuk membantu menyamarkan noda dan bekas jerawat.", warna: "f0e8f3", gambar: "https://avoskin-2023.s3.ap-southeast-3.amazonaws.com/uploads/2021/05/LA_AVO_JUL_PDP_Web-New_Your-Skin-Bae-Alpha-Arbutin-3_-Grapeseed-Serum.jpg" },
      { kategori: "serum", brand: "Whitelab", nama: "N10-Dose+ Brightening Serum Niacinamide 10%", harga: "Rp 79.000", desc: "Serum niacinamide 10% untuk membantu mencerahkan dan menjaga kelembapan kulit.", warna: "e8f3ec", gambar: "https://www.whitelab.co.id/710-home_default/whitelab-n10-dose-brightening-serum-niacinamide-10.jpg" },
      { kategori: "serum", brand: "Azarine", nama: "Acne Spot Serum 20ml", harga: "Rp 65.000", desc: "Serum totol jerawat untuk membantu merawat jerawat pada area tertentu.", warna: "f3ebe8", gambar: "https://flitts.sgp1.cdn.digitaloceanspaces.com/unified-ecommerce-staging/sciparock/6a6824a5c6c08069e1a2963c/images/35b93614-ce05-4aec-8f6e-2f8e130d995f.png" },
      { kategori: "serum", brand: "Emina", nama: "Bright Stuff Face Serum", harga: "Rp 49.000", desc: "Serum dengan Oxybiome dan 7% niacinamide untuk membantu mencerahkan kulit kusam.", warna: "f3e8f0", gambar: "https://s3.ap-southeast-1.amazonaws.com/assets.femaledaily.com/remastering-data/production/product/product-1704357975584-" },

      // 10 MOISTURIZER
      { kategori: "moisturizer", brand: "Wardah", nama: "Crystal Secret Alpha Arbutin + 5% Niacinamide Hyperpigmentation Expert Day Moisturizer", harga: "Rp 52.000", desc: "Pelembap siang dengan alpha arbutin dan niacinamide untuk membantu merawat tampilan warna kulit.", warna: "e8f3ee", gambar: "https://d2jlkn4m127vak.cloudfront.net/medias/products/thumbnail-1730253760.webp" },
      { kategori: "moisturizer", brand: "Somethinc", nama: "Ceraplump Hydralift Moisturizer Gel", harga: "Rp 169.000", desc: "Pelembap gel dengan klaim mengunci hidrasi hingga 48 jam untuk kulit terasa plump.", warna: "f3e8ee", gambar: "https://images.somethinc.com/uploads/products/thumbs/500x500/Ceraplump_Moisturizer.jpg" },
      { kategori: "moisturizer", brand: "Skintific", nama: "5X Ceramide Barrier Repair Moisture Gel 100g", harga: "Rp 139.000", desc: "Melembapkan kulit dan membantu menjaga skin barrier dengan lima jenis ceramide.", warna: "e8eef3", gambar: "https://cdn.shopify.com/s/files/1/0765/0318/7669/files/id-11134207-822wj-mn2ap6qudu6b34_58dbd3e4-7aa5-4609-8f00-5f0bae1ea6ce.jpg?v=1794195558" },
      { kategori: "moisturizer", brand: "NPURE", nama: "Centella Asiatica Acne Clear Barrier Moisturizer", harga: "Rp 99.000", desc: "Pelembap Centella Asiatica untuk menjaga skin barrier dan menenangkan kulit.", warna: "eef3e8", gambar: "https://cdn.shopify.com/s/files/1/0550/8205/7898/files/CICA_Template_SKU-03.jpg?v=1784192448" },
      { kategori: "moisturizer", brand: "Facetology", nama: "Triple Care Ceramoist B5 Barrier Boost Cream", harga: "Rp 89.000", desc: "Krim pelembap Ceramoist dengan ceramide dan panthenol untuk membantu menjaga skin barrier.", warna: "f3efe8", gambar: "assets/products/facetology-ceramoist-b5.png" },
      { kategori: "moisturizer", brand: "Labore", nama: "BiomeRepair™ Barrier Revive Cream", harga: "Rp 165.000", desc: "Krim pelembap kaya nutrisi untuk kulit sangat kering dan sensitif.", warna: "e8f1f3", gambar: "https://image.femaledaily.com/dyn/210/images/prod-pics/product_1634805337_Labore___B_800x800.png" },
      { kategori: "moisturizer", brand: "Avoskin", nama: "Your Skin Bae GCT Aqua Ceramide Moisturizer 15ml", harga: "Rp 109.000", desc: "Pelembap Aqua Ceramide untuk membantu menghidrasi kulit.", warna: "f0e8f3", gambar: "https://avoskin-2023.s3.ap-southeast-3.amazonaws.com/uploads/2022/04/LA_AVO_JUL_PDP_Web-New_Your-Skin-Bae-Glow-Concentrate-Treatment-2_-Aqua-Ceramide-Multi-Probiome-Hyaluronic-Acid-15-ml.jpg" },
      { kategori: "moisturizer", brand: "Whitelab", nama: "Intensive Brightening Day Cream", harga: "Rp 84.000", desc: "Krim siang untuk membantu menjaga kelembapan dan mencerahkan kulit.", warna: "e8f3ec", gambar: "https://www.whitelab.co.id/688-home_default/whitelab-intensive-brightening-day-cream.jpg" },
      { kategori: "moisturizer", brand: "Azarine", nama: "Oil Free Brightening Daily Moisturizer 40ml", harga: "Rp 69.000", desc: "Pelembap ringan untuk kulit berminyak dan rentan berjerawat.", warna: "f3ebe8", gambar: "https://flitts.sgp1.cdn.digitaloceanspaces.com/unified-ecommerce-staging/sciparock/6a6824a5c6c08069e1a2963c/images/2ad135e1-9e1e-4a51-aa73-f4bb6afe0394.webp" },
      { kategori: "moisturizer", brand: "Emina", nama: "Water Calming Gel 30g", harga: "Rp 42.000", desc: "Pelembap ringan untuk membantu menjaga hidrasi kulit.", warna: "f3e8f0", gambar: "https://www.eminacosmetics.com/cfind/source/thumb/images/cover_w506_h506_tw234_th234_x10_y138_screenshot-2025-01-23-152648.png" },

      // 10 SUNSCREEN
      { kategori: "sunscreen", brand: "Wardah", nama: "UV Shield Tone Up Sunscreen Serum SPF 50 PA+++", harga: "Rp 37.000", desc: "Sunscreen serum SPF 50 dengan efek tone up untuk perlindungan harian dari sinar UV.", warna: "e8f3ee", gambar: "https://d2jlkn4m127vak.cloudfront.net/medias/products/thumbnail-1724900104.webp" },
      { kategori: "sunscreen", brand: "Somethinc", nama: "Holyshield Watery Sunscreen Gel SPF 50+ PA++++", harga: "Rp 125.000", desc: "Sunscreen gel dengan sensasi cooling dan perlindungan SPF 50+ PA++++.", warna: "f3e8ee", gambar: "https://images.somethinc.com/uploads/products/thumbs/500x500/White_BG.jpg" },
      { kategori: "sunscreen", brand: "Skintific", nama: "5X Ceramide Serum Sunscreen SPF 50+ PA++++", harga: "Rp 119.000", desc: "Melindungi dari sinar UV sekaligus merawat kelembapan skin barrier.", warna: "e8eef3", gambar: "https://cdn.shopify.com/s/files/1/0765/0318/7669/files/id-11134207-81ztl-mezd0ela4snc11.jpg?v=1794195169" },
      { kategori: "sunscreen", brand: "NPURE", nama: "Cica Beat The Sun Glow SPF 50 PA++++", harga: "Rp 89.000", desc: "Tabir surya Cica Beat dengan perlindungan SPF 50 PA++++.", warna: "eef3e8", gambar: "https://cdn.shopify.com/s/files/1/0550/8205/7898/files/SUNSCREEN_Template_SKU-01.jpg?v=1784538286" },
      { kategori: "sunscreen", brand: "Facetology", nama: "All Skin Type Sunscreen SPF 30 PA++++ 30ml", harga: "Rp 79.900", desc: "Sunscreen ringan SPF 30 PA++++ untuk semua jenis kulit.", warna: "f3efe8", gambar: "https://facetology.id/wp-content/uploads/2026/05/sunscreen-facetology.webp" },
      { kategori: "sunscreen", brand: "Labore", nama: "BiomeProtect™ Physical Sunscreen SPF 50+ PA++++", harga: "Rp 170.000", desc: "Sunscreen mineral dengan zinc oxide dan titanium dioxide yang dirancang untuk kulit sensitif.", warna: "e8f1f3", gambar: "https://image.femaledaily.com/dyn/210/images/prod-pics/product_1634805417_Labore___P_800x800.png" },
      { kategori: "sunscreen", brand: "Avoskin", nama: "Your Skin Bae Shield of Sun SPF 50 PA++++ 30ml", harga: "Rp 116.000", desc: "Sunscreen dengan perlindungan SPF 50 PA++++.", warna: "f0e8f3", gambar: "https://avoskin-2023.s3.ap-southeast-3.amazonaws.com/uploads/2022/07/LA_AVO_JUL_PDP_Web-New_Your-Skin-Bae-Shield-of-Sun-Essence-SPF-50-PA-30-ml.jpg" },
      { kategori: "sunscreen", brand: "Whitelab", nama: "UV Shield Tank Sunscreen Gel SPF 50++ PA++++", harga: "Rp 75.000", desc: "Melindungi kulit dari sinar UVA, UVB, blue light, dan radikal bebas.", warna: "e8f3ec", gambar: "https://www.whitelab.co.id/676-medium_default/whitelab-uv-shield-tank-sunscreen-gel-spf-50-pa.jpg" },
      { kategori: "sunscreen", brand: "Azarine", nama: "Hydrasoothe Sunscreen Gel SPF 45 PA++++ 50ml", harga: "Rp 65.000", desc: "Sunscreen gel ringan dengan perlindungan SPF 45 PA++++.", warna: "f3ebe8", gambar: "https://flitts.sgp1.cdn.digitaloceanspaces.com/unified-ecommerce-staging/sciparock/6a6824a5c6c08069e1a2963c/images/c9cd8c0c-02cb-4594-9611-217c295b824f.jpeg" },
      { kategori: "sunscreen", brand: "Emina", nama: "Sun Battle SPF 50 PA++++ Barrier Hydraburst Sunscreen 30ml", harga: "Rp 45.000", desc: "Sunscreen SPF 50 PA++++ dengan formula Barrier Hydraburst.", warna: "f3e8f0", gambar: "https://www.eminacosmetics.com/cfind/source/thumb/images/product/sun-battle-spf-50/cover_w236_h255_packshot-adjust-236-x-255.png" }
    ];

    const artikelSkincare = [
      {
        kategori: "Dasar Skincare",
        judul: "Urutan Skincare Pagi dan Malam untuk Pemula",
        tanggal: "3 Desember 2026",
        waktuBaca: "4 menit baca",
        ringkasan: "Mulai dari rutinitas sederhana: membersihkan, melembapkan, dan melindungi kulit.",
        ikon: "fa-layer-group",
        warna: ["#d9eee4", "#a9d8c2"],
        isi: [
          {
            subjudul: "Rutinitas pagi dan malam",
            paragraf: [
              "Pada pagi hari, gunakan pembersih yang lembut bila diperlukan, lanjutkan dengan pelembap, lalu akhiri dengan sunscreen. Pada malam hari, bersihkan sunscreen atau riasan, cuci wajah, dan gunakan pelembap.",
              "Serum atau bahan aktif bukan keharusan untuk memulai. Rutinitas dasar yang nyaman dan dilakukan konsisten biasanya lebih mudah dijaga daripada banyak langkah sekaligus."
            ]
          },
          {
            subjudul: "Pakai dari tekstur ringan ke lebih kental",
            paragraf: [
              "Sebagai panduan umum, aplikasikan produk bertekstur ringan lebih dahulu, kemudian produk yang lebih kental. Tetap ikuti petunjuk pada kemasan karena urutan dan cara pakai bisa berbeda antarproduk."
            ]
          },
          {
            subjudul: "Kenalkan produk baru secara bertahap",
            paragraf: [
              "Tambahkan satu produk baru dalam satu waktu agar lebih mudah mengetahui respons kulit. Hentikan pemakaian jika muncul iritasi yang menetap, dan konsultasikan ke dokter kulit bila keluhan berat atau tidak membaik."
            ]
          }
        ]
      },
      {
        kategori: "Perlindungan Matahari",
        judul: "Sunscreen: Cara Memilih dan Menggunakannya",
        tanggal: "3 Desember 2026",
        waktuBaca: "5 menit baca",
        ringkasan: "Kenali perlindungan yang perlu dicari, cara mengaplikasikan, dan kapan perlu mengulang pemakaian.",
        ikon: "fa-sun",
        warna: ["#fff0c2", "#f7c96b"],
        isi: [
          {
            subjudul: "Pilih perlindungan yang sesuai",
            paragraf: [
              "Untuk aktivitas harian, pilih sunscreen dengan perlindungan UVA dan UVB serta SPF 30 atau lebih. Pertimbangkan tekstur yang nyaman agar produk lebih mudah dipakai rutin, dan periksa petunjuk maupun tanggal kedaluwarsa pada kemasan."
            ]
          },
          {
            subjudul: "Gunakan secukupnya dan merata",
            paragraf: [
              "Aplikasikan sunscreen sebagai langkah terakhir perawatan kulit pagi sebelum makeup. Patokan dua ruas jari sering digunakan untuk wajah dan leher, tetapi kebutuhan dapat berbeda menurut bentuk produk; ikuti petunjuk pemakaian pada kemasan.",
              "Jangan lupakan telinga, garis rambut, leher, dan bagian kulit lain yang terpapar. Topi, pakaian tertutup, dan berteduh tetap membantu mengurangi paparan sinar matahari."
            ]
          },
          {
            subjudul: "Ulangi pemakaian saat terpapar matahari",
            paragraf: [
              "Saat berada di luar ruangan, ulangi pemakaian kira-kira setiap dua jam, serta setelah berenang, berkeringat banyak, atau mengeringkan kulit dengan handuk. Sunscreen tidak menghilangkan seluruh risiko paparan, jadi kombinasikan dengan perlindungan fisik."
            ]
          }
        ]
      },
      {
        kategori: "Skin Barrier",
        judul: "Skin Barrier Terganggu? Kenali Tanda dan Perawatannya",
        tanggal: "3 Desember 2026",
        waktuBaca: "4 menit baca",
        ringkasan: "Kulit terasa kering, perih, atau mudah iritasi bisa menjadi tanda untuk menyederhanakan rutinitas.",
        ikon: "fa-shield-heart",
        warna: ["#dce9f5", "#a9c8e8"],
        isi: [
          {
            subjudul: "Perhatikan perubahan pada kulit",
            paragraf: [
              "Rasa kering atau tertarik, kemerahan, dan perih saat memakai produk yang biasanya nyaman dapat menandakan kulit sedang sensitif. Gejala ini tidak selalu berarti skin barrier rusak, karena penyebab lain juga mungkin terjadi."
            ]
          },
          {
            subjudul: "Kembali ke perawatan dasar",
            paragraf: [
              "Untuk sementara, pilih pembersih lembut, pelembap sederhana, dan sunscreen pada siang hari. Kurangi scrub dan penggunaan bahan aktif yang berpotensi mengiritasi sampai kulit terasa lebih nyaman.",
              "Pelembap dengan bahan seperti gliserin atau ceramide dapat membantu menjaga kelembapan. Pilih formula yang cocok dengan kulitmu dan ikuti aturan pakainya."
            ]
          },
          {
            subjudul: "Jangan memaksakan produk",
            paragraf: [
              "Hentikan produk yang memicu rasa terbakar atau iritasi. Jika keluhan memburuk, menetap, terasa nyeri, atau disertai luka, mintalah saran tenaga kesehatan daripada mencoba banyak produk baru sekaligus."
            ]
          }
        ]
      },
      {
        kategori: "Mengenal Bahan Aktif",
        judul: "Niacinamide, AHA, BHA, dan Retinoid: Kenali Fungsinya",
        tanggal: "3 Desember 2026",
        waktuBaca: "6 menit baca",
        ringkasan: "Pahami perbedaan beberapa bahan aktif populer sebelum memilih produk untuk kebutuhan kulit.",
        ikon: "fa-flask",
        warna: ["#eadff5", "#c5a9df"],
        isi: [
          {
            subjudul: "Setiap bahan punya tujuan berbeda",
            paragraf: [
              "Niacinamide banyak digunakan dalam produk perawatan kulit untuk membantu menjaga kelembapan dan tampilan kulit. AHA membantu eksfoliasi permukaan kulit, sementara BHA seperti salicylic acid sering dipilih untuk kulit berminyak dan pori tersumbat.",
              "Retinoid adalah kelompok bahan turunan vitamin A yang digunakan untuk berbagai kebutuhan kulit. Jenis dan kekuatannya berbeda-beda, sehingga pemilihan produk perlu mempertimbangkan kondisi kulit dan petunjuk pemakaian."
            ]
          },
          {
            subjudul: "Mulai perlahan",
            paragraf: [
              "Gunakan satu bahan aktif baru terlebih dahulu, mulai dari frekuensi rendah sesuai petunjuk produk, dan amati respons kulit. Memakai banyak bahan aktif sekaligus dapat meningkatkan risiko kering atau iritasi; jangan mengejar hasil dengan menambah dosis sendiri."
            ]
          },
          {
            subjudul: "Perhatikan kondisi khusus",
            paragraf: [
              "Gunakan sunscreen pada siang hari, terutama saat memakai bahan yang membuat kulit lebih sensitif terhadap matahari. Jika sedang hamil atau merencanakan kehamilan, konsultasikan penggunaan retinoid dengan dokter. Untuk iritasi yang menetap, hentikan produk dan minta saran tenaga kesehatan."
            ]
          }
        ]
      },
      {
        kategori: "Perawatan Jerawat",
        judul: "Merawat Kulit Berjerawat Tanpa Membuatnya Makin Iritasi",
        tanggal: "3 Desember 2026",
        waktuBaca: "5 menit baca",
        ringkasan: "Rutinitas lembut dan konsisten lebih baik daripada menggosok atau memencet jerawat.",
        ikon: "fa-face-smile",
        warna: ["#f7dfe3", "#eab4bf"],
        isi: [
          {
            subjudul: "Rawat dengan lembut",
            paragraf: [
              "Cuci wajah dengan pembersih lembut dan air suam-suam kuku, lalu gunakan pelembap yang terasa nyaman. Hindari menggosok wajah keras-keras, scrub kasar, dan kebiasaan memencet jerawat karena dapat memperparah iritasi serta meningkatkan risiko bekas."
            ]
          },
          {
            subjudul: "Pilih produk secara bertahap",
            paragraf: [
              "Bahan seperti salicylic acid atau benzoyl peroxide digunakan dalam sebagian produk jerawat. Keduanya tidak cocok untuk semua orang; ikuti label, mulai perlahan, dan hentikan jika terjadi iritasi berat. Hindari menumpuk beberapa produk aktif baru sekaligus."
            ]
          },
          {
            subjudul: "Kapan perlu konsultasi?",
            paragraf: [
              "Perubahan kulit biasanya tidak terjadi dalam semalam, jadi hindari mengganti semua produk setiap beberapa hari. Jika jerawat terasa nyeri, terus muncul, meninggalkan bekas, atau memengaruhi rasa percaya diri, dokter kulit dapat membantu menentukan perawatan yang sesuai."
            ]
          }
        ]
      }
    ];

const CART_STORAGE_KEY = "gempyBeautyCart";
const WHATSAPP_ADMIN = "087783909504";
const WHATSAPP_ADMIN_INTERNATIONAL = `62${WHATSAPP_ADMIN.slice(1)}`;
const formatRupiah = amount => `Rp ${new Intl.NumberFormat("id-ID").format(amount)}`;

function parseProductPrice(price) {
  const amount = Number(String(price).replace(/\D/g, ""));
  return Number.isSafeInteger(amount) && amount > 0 ? amount : 0;
}

function loadCart() {
  try {
    const savedCart = JSON.parse(localStorage.getItem(CART_STORAGE_KEY) || "[]");
    if (!Array.isArray(savedCart)) throw new TypeError("Format keranjang bukan array.");
    return savedCart.filter(item =>
      item && typeof item.id === "string" && typeof item.name === "string" &&
      Number.isSafeInteger(item.price) && item.price > 0 &&
      Number.isSafeInteger(item.quantity) && item.quantity > 0
    ).map(item => ({ ...item, quantity: Math.min(item.quantity, 99) }));
  } catch (error) {
    console.error("Keranjang tidak dapat dibaca dari penyimpanan lokal.", error);
    return [];
  }
}

let cartItems = loadCart();

function saveCart() {
  try {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartItems));
  } catch (error) {
    console.error("Keranjang tidak dapat disimpan ke penyimpanan lokal.", error);
    alert("Keranjang gagal disimpan. Periksa ruang penyimpanan browser Anda.");
  }
}

function cartQuantity() {
  return cartItems.reduce((total, item) => total + item.quantity, 0);
}

function cartTotal() {
  return cartItems.reduce((total, item) => total + item.price * item.quantity, 0);
}

function makeElement(tag, className, text) {
  const element = document.createElement(tag);
  if (className) element.className = className;
  if (text !== undefined) element.textContent = text;
  return element;
}

function ensureCartMarkup() {
  if (!document.getElementById("cartModal")) {
    document.body.insertAdjacentHTML("beforeend", `
      <div id="cartModal" class="gempy-cart-modal hidden" role="dialog" aria-modal="true" aria-labelledby="gempyCartTitle">
        <div id="cartBackdrop" class="gempy-cart-backdrop"></div>
        <aside id="cartPanel" class="gempy-cart-panel" aria-label="Keranjang Belanja">
          <div class="gempy-cart-heading"><h2 id="gempyCartTitle">Keranjang Belanja</h2><button id="closeCartBtn" type="button" aria-label="Tutup keranjang">×</button></div>
          <div id="cartItemsContainer" class="gempy-cart-items"></div>
          <div class="gempy-cart-footer"><div class="gempy-cart-total"><span>Total Pembayaran</span><strong id="cartTotalPrice">Rp 0</strong></div><button id="checkoutBtn" class="gempy-checkout-button" type="button">Lanjut ke Checkout</button></div>
        </aside>
      </div>
    `);
  }

  const modal = document.getElementById("cartModal");
  const panel = document.getElementById("cartPanel");
  const backdrop = document.getElementById("cartBackdrop");
  const items = document.getElementById("cartItemsContainer");
  const closeButton = document.getElementById("closeCartBtn");
  const checkoutButton = document.getElementById("checkoutBtn");
  modal.classList.add("gempy-cart-modal");
  panel.classList.add("gempy-cart-panel");
  backdrop.classList.add("gempy-cart-backdrop");
  items.classList.add("gempy-cart-items");
  if (closeButton.parentElement) closeButton.parentElement.classList.add("gempy-cart-heading");
  if (checkoutButton.parentElement) checkoutButton.parentElement.classList.add("gempy-cart-footer");
  const shell = panel.querySelector("#cartItemsContainer") ? null : panel.firstElementChild;
  if (shell) shell.classList.add("gempy-cart-shell");
}

function updateCartBadge() {
  const count = cartQuantity();
  ["cartCount", "jumlah-keranjang"].forEach(id => {
    const badge = document.getElementById(id);
    if (badge) badge.textContent = String(count);
  });
}

function renderCart() {
  const container = document.getElementById("cartItemsContainer");
  const total = document.getElementById("cartTotalPrice");
  const checkoutButton = document.getElementById("checkoutBtn");
  if (!container || !total || !checkoutButton) return;

  container.replaceChildren();
  if (!cartItems.length) {
    container.appendChild(makeElement("p", "gempy-cart-empty", "Keranjang masih kosong. Silakan pilih produk terlebih dahulu."));
  } else {
    cartItems.forEach(item => {
      const row = makeElement("article", "gempy-cart-item");
      const details = makeElement("div", "gempy-cart-item-details");
      details.append(
        makeElement("h3", "", item.name),
        makeElement("p", "gempy-cart-unit-price", `${formatRupiah(item.price)} / item`),
        makeElement("p", "gempy-cart-subtotal", `Subtotal: ${formatRupiah(item.price * item.quantity)}`)
      );
      const controls = makeElement("div", "gempy-cart-controls");
      const decrease = makeElement("button", "gempy-quantity-button", "−");
      decrease.type = "button";
      decrease.dataset.cartAction = "decrease";
      decrease.dataset.cartId = item.id;
      decrease.setAttribute("aria-label", `Kurangi jumlah ${item.name}`);
      const quantity = makeElement("span", "gempy-cart-quantity", String(item.quantity));
      const increase = makeElement("button", "gempy-quantity-button", "+");
      increase.type = "button";
      increase.dataset.cartAction = "increase";
      increase.dataset.cartId = item.id;
      increase.setAttribute("aria-label", `Tambah jumlah ${item.name}`);
      const remove = makeElement("button", "gempy-remove-button", "Hapus");
      remove.type = "button";
      remove.dataset.cartAction = "remove";
      remove.dataset.cartId = item.id;
      controls.append(decrease, quantity, increase, remove);
      row.append(details, controls);
      container.appendChild(row);
    });
  }

  total.textContent = formatRupiah(cartTotal());
  checkoutButton.disabled = cartItems.length === 0;
  updateCartBadge();
}

function openCart() {
  const modal = document.getElementById("cartModal");
  if (!modal) return;
  renderCart();
  modal.classList.remove("hidden");
  document.body.classList.add("overflow-hidden");
  requestAnimationFrame(() => {
    modal.classList.add("is-open");
    const panel = document.getElementById("cartPanel");
    if (panel) panel.classList.add("is-open");
  });
}

function closeCart() {
  const modal = document.getElementById("cartModal");
  if (!modal) return;
  modal.classList.remove("is-open");
  const panel = document.getElementById("cartPanel");
  if (panel) panel.classList.remove("is-open");
  document.body.classList.remove("overflow-hidden");
  window.setTimeout(() => modal.classList.add("hidden"), 220);
}

function addProductToCart(product) {
  const price = parseProductPrice(product.harga || product.price);
  const name = product.nama || product.name;
  if (!name || !price) {
    console.error("Produk tidak dapat ditambahkan karena nama atau harganya tidak valid.", product);
    return;
  }

  const id = `${product.brand || ""}:${name}`;
  const existing = cartItems.find(item => item.id === id);
  if (existing) {
    existing.quantity = Math.min(existing.quantity + 1, 99);
  } else {
    cartItems.push({
      id,
      name,
      brand: product.brand || "",
      price,
      quantity: 1
    });
  }
  saveCart();
  renderCart();
}

function createCheckoutModal() {
  if (document.getElementById("checkoutModal")) return;
  document.body.insertAdjacentHTML("beforeend", `
    <div id="checkoutModal" class="gempy-checkout-modal hidden" role="dialog" aria-modal="true" aria-labelledby="checkoutTitle" aria-hidden="true">
      <div class="gempy-checkout-backdrop" data-checkout-close></div>
      <section class="gempy-checkout-panel">
        <div class="gempy-checkout-heading"><div><p class="gempy-checkout-eyebrow">PESANAN ANDA</p><h2 id="checkoutTitle">Checkout</h2></div><button type="button" class="gempy-checkout-close" aria-label="Tutup checkout" data-checkout-close>×</button></div>
        <div id="checkoutSummary" class="gempy-checkout-summary"></div>
        <form id="checkoutForm" class="gempy-checkout-form">
          <label>Nama lengkap<input name="name" type="text" autocomplete="name" required maxlength="100"></label>
          <label>Nomor WhatsApp<input name="phone" type="tel" inputmode="tel" autocomplete="tel" placeholder="Contoh: 081234567890" required maxlength="20"></label>
          <label>Alamat lengkap<textarea name="address" autocomplete="street-address" rows="3" required maxlength="500"></textarea></label>
          <label>Catatan pesanan <span>(opsional)</span><textarea name="notes" rows="2" maxlength="500"></textarea></label>
          <p class="gempy-checkout-total">Total pembayaran <strong id="checkoutTotal">Rp 0</strong></p>
          <p class="gempy-checkout-notice">Pesanan akan dibuka di WhatsApp admin. Tekan tombol kirim di WhatsApp untuk mengirim pesanan.</p>
          <div class="gempy-checkout-actions"><button type="button" class="gempy-checkout-back" id="backToCartBtn">Kembali ke keranjang</button><button type="submit" class="gempy-checkout-submit">Pesan melalui WhatsApp</button></div>
        </form>
      </section>
    </div>
  `);
}

function renderCheckoutSummary() {
  const summary = document.getElementById("checkoutSummary");
  const total = document.getElementById("checkoutTotal");
  if (!summary || !total) return;
  summary.replaceChildren();
  cartItems.forEach(item => {
    const line = makeElement("div", "gempy-summary-row");
    line.append(
      makeElement("span", "", `${item.name} × ${item.quantity} (${formatRupiah(item.price)} / item)`),
      makeElement("strong", "", formatRupiah(item.price * item.quantity))
    );
    summary.appendChild(line);
  });
  total.textContent = formatRupiah(cartTotal());
}

function openCheckout() {
  if (!cartItems.length) return;
  renderCheckoutSummary();
  closeCart();
  const modal = document.getElementById("checkoutModal");
  modal.classList.remove("hidden");
  modal.setAttribute("aria-hidden", "false");
  document.body.classList.add("overflow-hidden");
  modal.querySelector('[name="name"]').focus();
}

function closeCheckout() {
  const modal = document.getElementById("checkoutModal");
  if (!modal) return;
  modal.classList.add("hidden");
  modal.setAttribute("aria-hidden", "true");
  document.body.classList.remove("overflow-hidden");
}

function submitCheckout(event) {
  event.preventDefault();
  if (!cartItems.length) return;

  const formData = new FormData(event.currentTarget);
  const customer = {
    name: String(formData.get("name")).trim(),
    phone: String(formData.get("phone")).trim(),
    address: String(formData.get("address")).trim(),
    notes: String(formData.get("notes")).trim()
  };
  const phoneDigits = customer.phone.replace(/\D/g, "");
  const nameField = event.currentTarget.elements.name;
  const phoneField = event.currentTarget.elements.phone;
  const addressField = event.currentTarget.elements.address;
  nameField.setCustomValidity(customer.name ? "" : "Masukkan nama lengkap.");
  addressField.setCustomValidity(customer.address ? "" : "Masukkan alamat lengkap.");
  if (!customer.name) {
    nameField.reportValidity();
    return;
  }
  if (!/^[+0-9\s()-]+$/.test(customer.phone) || phoneDigits.length < 8 || phoneDigits.length > 15) {
    phoneField.setCustomValidity("Masukkan nomor WhatsApp yang valid (8–15 digit).");
    phoneField.reportValidity();
    return;
  }
  phoneField.setCustomValidity("");
  if (!customer.address) {
    addressField.reportValidity();
    return;
  }

  const orderLines = cartItems.map((item, index) =>
    `${index + 1}. ${item.name}\n   ${item.quantity} × ${formatRupiah(item.price)} = ${formatRupiah(item.price * item.quantity)}`
  );
  const message = [
    "PESANAN BARU — Gempy Beauty Skincare",
    "",
    ...orderLines,
    "",
    `Total pembayaran: ${formatRupiah(cartTotal())}`,
    "",
    "DATA PEMBELI",
    `Nama: ${customer.name}`,
    `WhatsApp: ${customer.phone}`,
    `Alamat: ${customer.address}`,
    `Catatan: ${customer.notes || "-"}`
  ].join("\n");
  const whatsappUrl = `https://wa.me/${WHATSAPP_ADMIN_INTERNATIONAL}?text=${encodeURIComponent(message)}`;
  const whatsappWindow = window.open(whatsappUrl, "_blank");
  if (whatsappWindow) whatsappWindow.opener = null;
  else window.location.assign(whatsappUrl);
}

function initializeCart() {
  ensureCartMarkup();
  createCheckoutModal();
  renderCart();

  const cartButton = document.getElementById("cartBtn");
  if (cartButton) cartButton.addEventListener("click", openCart);
  document.getElementById("closeCartBtn").addEventListener("click", closeCart);
  document.getElementById("cartBackdrop").addEventListener("click", closeCart);
  document.getElementById("checkoutBtn").addEventListener("click", openCheckout);
  document.getElementById("cartItemsContainer").addEventListener("click", event => {
    const button = event.target.closest("[data-cart-action]");
    if (!button) return;
    const item = cartItems.find(cartItem => cartItem.id === button.dataset.cartId);
    if (!item) return;
    if (button.dataset.cartAction === "increase") item.quantity = Math.min(item.quantity + 1, 99);
    if (button.dataset.cartAction === "decrease") item.quantity -= 1;
    if (button.dataset.cartAction === "remove" || item.quantity <= 0) {
      cartItems = cartItems.filter(cartItem => cartItem.id !== item.id);
    }
    saveCart();
    renderCart();
  });

  const checkoutForm = document.getElementById("checkoutForm");
  checkoutForm.addEventListener("submit", submitCheckout);
  ["name", "phone", "address"].forEach(fieldName => {
    checkoutForm.elements[fieldName].addEventListener("input", event => {
      event.currentTarget.setCustomValidity("");
    });
  });
  document.getElementById("backToCartBtn").addEventListener("click", () => {
    closeCheckout();
    openCart();
  });
  document.getElementById("checkoutModal").addEventListener("click", event => {
    if (event.target.closest("[data-checkout-close]")) closeCheckout();
  });
  document.addEventListener("keydown", event => {
    if (event.key !== "Escape") return;
    if (!document.getElementById("checkoutModal").classList.contains("hidden")) closeCheckout();
    else if (!document.getElementById("cartModal").classList.contains("hidden")) closeCart();
  });

  window.GempyCart = {
    addProduct: addProductToCart,
    open: openCart
  };
}

function initializeMobileMenu() {
  const button = document.getElementById("mobileMenuBtn");
  const menu = document.getElementById("mobileMenu");
  if (!button || !menu) return;

  const icon = button.querySelector("i, span[aria-hidden='true']");
  const closeMenu = () => {
    menu.classList.remove("is-open");
    button.setAttribute("aria-expanded", "false");
    button.setAttribute("aria-label", "Buka Menu");
    if (icon) {
      if (icon.tagName === "SPAN") icon.textContent = "☰";
      else icon.className = "fa-solid fa-bars text-xl";
    }
  };

  button.setAttribute("aria-expanded", "false");
  button.addEventListener("click", () => {
    const isOpen = !menu.classList.contains("is-open");
    menu.classList.toggle("is-open", isOpen);
    button.setAttribute("aria-expanded", String(isOpen));
    button.setAttribute("aria-label", isOpen ? "Tutup Menu" : "Buka Menu");
    if (icon) {
      if (icon.tagName === "SPAN") icon.textContent = isOpen ? "×" : "☰";
      else icon.className = `fa-solid ${isOpen ? "fa-xmark" : "fa-bars"} text-xl`;
    }
  });
  menu.addEventListener("click", event => {
    if (event.target.closest("a")) closeMenu();
  });
  document.addEventListener("click", event => {
    if (!menu.classList.contains("is-open")) return;
    if (!menu.contains(event.target) && !button.contains(event.target)) closeMenu();
  });
  document.addEventListener("keydown", event => {
    if (event.key === "Escape") closeMenu();
  });
  window.addEventListener("resize", () => {
    if (window.innerWidth > 900) closeMenu();
  });
}

function renderProductImage(product, className) {
  if (product.gambar) {
    return `<img class="${className} object-contain" src="${product.gambar}" alt="${product.brand} ${product.nama}" data-product-fallback="true" loading="lazy" decoding="async">`;
  }
  return `<div class="${className} flex flex-col items-center justify-center gap-2 p-6 text-center text-charcoal" style="background-color: #${product.warna}"><span class="font-semibold">${product.brand}</span><span class="text-sm">${product.nama}</span></div>`;
}

function renderFeaturedProducts() {
  const grid = document.getElementById("productGrid");
  if (!grid) return;

  const featured = dataProduk
    .map((product, index) => ({ product, index }))
    .slice(0, 8);

  grid.innerHTML = featured.map(({ product, index }) => `
    <article class="overflow-hidden rounded-2xl border border-sage/70 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-md">
      <a href="detail-produk.html?id=${index}" class="block">
        <div class="flex aspect-square items-center justify-center p-6" style="background-color: #${product.warna}">
          ${renderProductImage(product, "h-full w-full")}
        </div>
        <div class="p-5">
          <span class="text-xs font-bold uppercase tracking-wider text-emerald-800">${product.brand}</span>
          <h3 class="mt-2 line-clamp-2 font-semibold text-charcoal">${product.nama}</h3>
          <p class="mt-3 font-bold text-emerald-800">${product.harga}</p>
        </div>
      </a>
      <button type="button" class="gempy-product-add" data-product-index="${index}">Tambah ke Keranjang</button>
    </article>
  `).join("");

  grid.addEventListener("click", event => {
    const button = event.target.closest("[data-product-index]");
    if (button) addProductToCart(dataProduk[Number(button.dataset.productIndex)]);
  });
}

function renderProductDetail() {
  const container = document.getElementById("productDetailContainer");
  if (!container) return;

  const id = new URLSearchParams(window.location.search).get("id");
  const numericId = Number.parseInt(id, 10);
  const product = Number.isInteger(numericId) && String(numericId) === id
    ? dataProduk[numericId]
    : dataProduk.find(item => item.nama === id);

  if (!product) {
    container.innerHTML = `<p class="rounded-2xl border border-sage bg-white p-8 text-center">Produk tidak ditemukan. <a class="font-semibold text-emerald-800 underline" href="produk.html">Kembali ke katalog</a>.</p>`;
    return;
  }

  container.innerHTML = `
    <article class="grid overflow-hidden rounded-3xl border border-sage bg-white shadow-sm md:grid-cols-2">
      <div class="flex min-h-80 items-center justify-center p-8" style="background-color: #${product.warna}">
        ${renderProductImage(product, "h-full max-h-[34rem] w-full")}
      </div>
      <div class="flex flex-col justify-center p-8 md:p-12">
        <span class="text-xs font-bold uppercase tracking-[0.2em] text-emerald-800">${product.brand}</span>
        <h1 class="mt-3 font-heading text-3xl font-bold text-charcoal">${product.nama}</h1>
        <p class="mt-5 leading-relaxed text-charcoal/75">${product.desc}</p>
        <p class="mt-7 text-2xl font-bold text-emerald-800">${product.harga}</p>
        <button type="button" class="gempy-product-add gempy-detail-add" data-detail-product="${encodeURIComponent(product.nama)}">Tambah ke Keranjang</button>
        <a href="produk.html" class="mt-8 inline-flex w-fit rounded-full bg-charcoal px-6 py-3 text-sm font-semibold text-white transition hover:bg-emerald-900">Lihat katalog</a>
      </div>
    </article>
  `;
  const addButton = container.querySelector("[data-detail-product]");
  addButton.addEventListener("click", () => addProductToCart(product));
}

function initializeArticles() {
  const grid = document.getElementById("articlesGrid");
  const modal = document.getElementById("articleModal");
  const closeButton = document.getElementById("closeArticleBtn");
  const backdrop = document.getElementById("articleBackdrop");
  const cover = document.getElementById("modalArticleCover");
  const coverIcon = document.getElementById("modalArticleIcon");
  const title = document.getElementById("modalArticleTitle");
  const date = document.getElementById("modalArticleDate");
  const content = document.getElementById("modalArticleContent");

  if (!grid || !modal || !closeButton || !backdrop || !cover || !coverIcon || !title || !date || !content) return;

  grid.innerHTML = artikelSkincare.map((artikel, index) => `
    <article class="article-card overflow-hidden rounded-2xl border border-sage/70 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-md">
      <div class="article-cover relative flex h-48 items-center justify-center" style="background: linear-gradient(135deg, ${artikel.warna[0]}, ${artikel.warna[1]})">
        <i class="fa-solid ${artikel.ikon} text-6xl text-white/90 drop-shadow-sm" aria-hidden="true"></i>
        <span class="article-category absolute bottom-4 left-4 rounded-full bg-white/80 px-3 py-1 text-xs font-semibold text-emerald-900">${artikel.kategori}</span>
      </div>
      <div class="article-card-body p-6">
        <div class="article-meta mb-3 flex items-center gap-2 text-xs text-charcoal/55">
          <span>${artikel.tanggal}</span><span aria-hidden="true">&bull;</span><span>${artikel.waktuBaca}</span>
        </div>
        <h2 class="article-card-title font-heading text-xl font-bold leading-snug text-charcoal">${artikel.judul}</h2>
        <p class="article-summary mt-3 text-sm leading-relaxed text-charcoal/70">${artikel.ringkasan}</p>
        <button type="button" class="article-read-button mt-5 inline-flex items-center gap-2 font-semibold text-emerald-800 transition hover:text-emerald-950" data-article-index="${index}" aria-haspopup="dialog" aria-controls="articleModal">
          Baca Selengkapnya <i class="fa-solid fa-arrow-right text-xs" aria-hidden="true"></i>
        </button>
      </div>
    </article>
  `).join("");

  let triggerToRestore = null;

  function closeArticle() {
    modal.classList.add("hidden");
    modal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("overflow-hidden");
    if (triggerToRestore) triggerToRestore.focus();
  }

  function openArticle(index, trigger) {
    const artikel = artikelSkincare[index];
    if (!artikel) return;

    triggerToRestore = trigger;
    title.textContent = artikel.judul;
    date.textContent = artikel.tanggal;
    cover.style.background = `linear-gradient(135deg, ${artikel.warna[0]}, ${artikel.warna[1]})`;
    coverIcon.className = `fa-solid ${artikel.ikon} text-6xl text-white/90 drop-shadow-sm`;
    content.innerHTML = artikel.isi.map(bagian => `
      <section>
        <h4 class="font-heading text-lg font-bold text-charcoal">${bagian.subjudul}</h4>
        ${bagian.paragraf.map(paragraf => `<p>${paragraf}</p>`).join("")}
      </section>
    `).join("");
    modal.classList.remove("hidden");
    modal.setAttribute("aria-hidden", "false");
    document.body.classList.add("overflow-hidden");
    closeButton.focus();
  }

  grid.addEventListener("click", event => {
    const trigger = event.target.closest("[data-article-index]");
    if (!trigger) return;
    openArticle(Number(trigger.dataset.articleIndex), trigger);
  });
  closeButton.addEventListener("click", closeArticle);
  backdrop.addEventListener("click", closeArticle);
  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && !modal.classList.contains("hidden")) closeArticle();
  });
}

function setTestimonialStatus(element, message, isError) {
  element.textContent = message;
  element.setAttribute("role", isError ? "alert" : "status");
  element.classList.remove("hidden");
}

function createTestimonialCard(testimonial) {
  const card = makeElement("article", "bg-white p-8 rounded-2xl border border-sage shadow-sm flex flex-col justify-between");
  const body = makeElement("div");
  const stars = makeElement("div", "flex text-amber-400 gap-1 text-sm mb-4");
  stars.setAttribute("role", "img");
  stars.setAttribute("aria-label", `Rating ${testimonial.rating} dari 5 bintang`);
  for (let value = 1; value <= 5; value += 1) {
    stars.appendChild(makeElement("i", value <= testimonial.rating ? "fa-solid fa-star" : "fa-regular fa-star"));
  }
  const quote = makeElement("p", "text-charcoal/80 text-sm italic leading-relaxed", `“${testimonial.content}”`);
  body.append(stars, quote);

  const author = makeElement("div", "flex items-center gap-4 mt-6 pt-6 border-t border-sage/50");
  const avatar = makeElement("div", "w-12 h-12 rounded-full bg-sage text-emerald-800 flex items-center justify-center font-bold", testimonial.name.slice(0, 1).toUpperCase());
  avatar.setAttribute("aria-hidden", "true");
  author.append(avatar, makeElement("h3", "font-bold text-charcoal text-sm", testimonial.name));
  card.append(body, author);
  return card;
}

function initializeTestimonialProductGallery() {
  const gallery = document.getElementById("testimonialProductGallery");
  if (!gallery) return;

  dataProduk.forEach(product => {
    const card = makeElement("figure", "overflow-hidden rounded-xl border border-sage bg-white shadow-sm");
    const imageWrap = makeElement("div", "flex aspect-square items-center justify-center overflow-hidden");
    imageWrap.style.backgroundColor = `#${product.warna}`;

    const showFallback = () => {
      imageWrap.replaceChildren(makeElement("span", "p-4 text-center text-xs font-semibold text-charcoal", `${product.brand} - Foto belum tersedia`));
    };

    if (product.gambar) {
      const image = makeElement("img", "h-full w-full object-contain p-3");
      image.src = product.gambar;
      image.alt = `${product.brand} ${product.nama}`;
      image.loading = "lazy";
      image.decoding = "async";
      image.addEventListener("error", showFallback, { once: true });
      imageWrap.appendChild(image);
    } else {
      showFallback();
    }

    const caption = makeElement("figcaption", "p-3");
    caption.appendChild(makeElement("span", "block text-[10px] font-bold uppercase tracking-wide text-emerald-800", product.brand));
    caption.appendChild(makeElement("span", "mt-1 block text-xs font-semibold leading-snug text-charcoal", product.nama));
    card.append(imageWrap, caption);
    gallery.appendChild(card);
  });
}

function initializeTestimonialFeature() {
  const form = document.getElementById("testimonialForm");
  if (!form) return;

  const formPanel = document.getElementById("testimonialFormPanel");
  const formToggle = document.getElementById("toggleTestimonialForm");
  const formStatus = document.getElementById("testimonialFormStatus");
  const storageStatus = document.getElementById("testimonialStorageStatus");
  const publicReviews = document.getElementById("communityTestimonials");
  const submitButton = form.querySelector('button[type="submit"]');

  formToggle.addEventListener("click", () => {
    const isOpen = formPanel.classList.toggle("hidden") === false;
    formToggle.setAttribute("aria-expanded", String(isOpen));
    if (isOpen) document.getElementById("testimonialName").focus();
  });

  let testimonials;
  try {
    const saved = localStorage.getItem("gempy_testimonials");
    testimonials = saved ? JSON.parse(saved) : [];
    if (!Array.isArray(testimonials) || testimonials.some(testimonial => (
      !testimonial
      || typeof testimonial.id !== "string"
      || typeof testimonial.name !== "string"
      || !Number.isInteger(testimonial.rating)
      || testimonial.rating < 1
      || testimonial.rating > 5
      || typeof testimonial.content !== "string"
    ))) {
      throw new Error("Format data testimoni lokal tidak valid.");
    }
    testimonials.forEach(testimonial => publicReviews.appendChild(createTestimonialCard(testimonial)));
  } catch (error) {
    console.error("Testimoni yang tersimpan tidak dapat dibaca.", error);
    setTestimonialStatus(storageStatus, "Testimoni lokal tidak dapat dibaca. Penyimpanan browser mungkin tidak tersedia atau datanya rusak.", true);
    submitButton.disabled = true;
    return;
  }

  form.addEventListener("submit", event => {
    event.preventDefault();
    const nameInput = document.getElementById("testimonialName");
    const messageInput = document.getElementById("testimonialMessage");
    nameInput.value = nameInput.value.trim();
    messageInput.value = messageInput.value.trim();
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    const data = new FormData(form);
    const testimonial = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      name: String(data.get("name")).trim(),
      rating: Number(data.get("rating")),
      content: String(data.get("content")).trim(),
      createdAt: new Date().toISOString()
    };
    submitButton.disabled = true;
    submitButton.textContent = "Mengirim...";

    try {
      const updatedTestimonials = [testimonial, ...testimonials];
      localStorage.setItem("gempy_testimonials", JSON.stringify(updatedTestimonials));
      testimonials = updatedTestimonials;
      publicReviews.prepend(createTestimonialCard(testimonial));
      form.reset();
      setTestimonialStatus(formStatus, "Testimoni berhasil disimpan dan langsung ditampilkan di halaman ini.", false);
      setTestimonialStatus(storageStatus, "Testimoni baru tersimpan pada browser/perangkat ini dan tetap tampil setelah halaman dimuat ulang.", false);
    } catch (error) {
      console.error("Testimoni gagal disimpan ke penyimpanan browser.", error);
      setTestimonialStatus(formStatus, "Testimoni gagal disimpan. Periksa ruang penyimpanan browser lalu coba lagi.", true);
    } finally {
      submitButton.disabled = false;
      submitButton.textContent = "Kirim Testimoni";
    }
  });
}

function initializeComplaintForm(productPicker) {
  const form = document.getElementById("complaintForm");
  if (!form) return;

  const selectedProducts = productPicker ? productPicker.selectedProducts : new Set();
  const success = document.getElementById("complaintSuccess");
  const ticketId = document.getElementById("complaintTicketId");

  form.addEventListener("submit", event => {
    event.preventDefault();

    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    const data = new FormData(form);
    const date = new Date();
    const datePart = [
      date.getFullYear(),
      String(date.getMonth() + 1).padStart(2, "0"),
      String(date.getDate()).padStart(2, "0")
    ].join("");
    const randomPart = Math.random().toString(36).slice(2, 6).toUpperCase().padEnd(4, "0");
    const generatedTicket = `GPB-${datePart}-${randomPart}`;

    const complaint = {
      ticketId: generatedTicket,
      name: data.get("name"),
      email: data.get("email"),
      whatsapp: data.get("whatsapp"),
      orderNumber: data.get("orderNumber"),
      category: data.get("category"),
      products: Array.from(selectedProducts, index => dataProduk[index].nama),
      subject: data.get("subject"),
      message: data.get("message"),
      createdAt: date.toISOString()
    };

    try {
      const saved = JSON.parse(localStorage.getItem("gempy_complaints") || "[]");
      const complaints = Array.isArray(saved) ? saved : [];
      complaints.push(complaint);
      localStorage.setItem("gempy_complaints", JSON.stringify(complaints));
    } catch (error) {
      console.error("Pengaduan tidak dapat disimpan ke penyimpanan lokal.", error);
    }

    const complaintMessage = [
      "Halo Gempy Beauty Skincare, saya ingin menyampaikan pengaduan.",
      `Nomor tiket: ${complaint.ticketId}`,
      `Nama: ${complaint.name}`,
      `Email: ${complaint.email}`,
      `Nomor WhatsApp: ${complaint.whatsapp}`,
      `Nomor pesanan: ${complaint.orderNumber || "-"}`,
      `Kategori: ${complaint.category}`,
      `Produk yang diadukan: ${complaint.products.length ? complaint.products.join(", ") : "-"}`,
      `Subjek: ${complaint.subject}`,
      "",
      "Detail pengaduan:",
      complaint.message
    ].join("\n");
    const whatsappUrl = `https://wa.me/6287783909504?text=${encodeURIComponent(complaintMessage)}`;
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");

    ticketId.textContent = generatedTicket;
    success.classList.remove("hidden");
    success.setAttribute("tabindex", "-1");
    success.focus();
    form.reset();
    if (productPicker) productPicker.clear();
  });
}

function initializeComplaintProductPicker() {
  const grid = document.getElementById("complaintProductGrid");
  const filters = document.getElementById("complaintProductFilters");
  const selectedContainer = document.getElementById("complaintSelectedProducts");
  const count = document.getElementById("complaintProductCount");
  if (!grid || !filters || !selectedContainer || !count) return;

  const selectedProducts = new Set();
  const categories = [
    { value: "all", label: "Semua Produk" },
    { value: "cleanser", label: "Cleanser" },
    { value: "toner", label: "Toner" },
    { value: "serum", label: "Serum" },
    { value: "moisturizer", label: "Moisturizer" },
    { value: "sunscreen", label: "Sunscreen" }
  ];
  let activeCategory = "all";

  function renderSelectedProducts() {
    selectedContainer.replaceChildren();
    count.textContent = `${selectedProducts.size} dipilih`;

    if (selectedProducts.size === 0) {
      const empty = document.createElement("span");
      empty.className = "complaint-selection-empty";
      empty.textContent = "Belum ada produk dipilih";
      selectedContainer.appendChild(empty);
      return;
    }

    selectedProducts.forEach(index => {
      const product = dataProduk[index];
      const chip = document.createElement("button");
      chip.type = "button";
      chip.className = "complaint-selected-chip";
      chip.setAttribute("aria-label", `Hapus ${product.brand} ${product.nama} dari pilihan`);
      chip.append(`${product.brand} ${product.nama} `);
      const removeIcon = document.createElement("span");
      removeIcon.setAttribute("aria-hidden", "true");
      removeIcon.textContent = "\u00D7";
      chip.appendChild(removeIcon);
      chip.addEventListener("click", () => {
        selectedProducts.delete(index);
        renderSelectedProducts();
        renderProducts();
      });
      selectedContainer.appendChild(chip);
    });
  }

  function renderProducts() {
    grid.replaceChildren();
    dataProduk.forEach((product, index) => {
      if (activeCategory !== "all" && product.kategori !== activeCategory) return;

      const label = document.createElement("label");
      label.className = "complaint-product-card";
      const checkbox = document.createElement("input");
      checkbox.type = "checkbox";
      checkbox.name = "products";
      checkbox.value = String(index);
      checkbox.checked = selectedProducts.has(index);
      checkbox.setAttribute("aria-label", `Pilih ${product.brand} ${product.nama}`);
      checkbox.addEventListener("change", () => {
        if (checkbox.checked) selectedProducts.add(index);
        else selectedProducts.delete(index);
        renderSelectedProducts();
        label.classList.toggle("is-selected", checkbox.checked);
      });

      const imageWrap = document.createElement("span");
      imageWrap.className = "complaint-product-image";
      imageWrap.style.backgroundColor = `#${product.warna}`;
      const image = document.createElement("img");
      image.alt = "";
      image.loading = "lazy";
      image.decoding = "async";
      image.addEventListener("error", () => {
        imageWrap.innerHTML = '<i class="fa-solid fa-bottle-water" aria-hidden="true"></i>';
      }, { once: true });
      if (product.gambar) image.src = product.gambar;
      else imageWrap.innerHTML = '<i class="fa-solid fa-bottle-water" aria-hidden="true"></i>';
      if (product.gambar) imageWrap.appendChild(image);

      const details = document.createElement("span");
      details.className = "complaint-product-details";
      const name = document.createElement("span");
      name.className = "complaint-product-name";
      name.textContent = `${product.brand} ${product.nama}`;
      const price = document.createElement("span");
      price.className = "complaint-product-price";
      price.textContent = product.harga;
      details.append(name, price);

      label.append(imageWrap, details, checkbox);
      label.classList.toggle("is-selected", checkbox.checked);
      grid.appendChild(label);
    });
  }

  categories.forEach(category => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "complaint-product-filter";
    button.textContent = category.label;
    button.setAttribute("aria-pressed", String(category.value === activeCategory));
    button.addEventListener("click", () => {
      activeCategory = category.value;
      filters.querySelectorAll(".complaint-product-filter").forEach(filter => {
        filter.setAttribute("aria-pressed", String(filter === button));
      });
      renderProducts();
    });
    filters.appendChild(button);
  });

  renderProducts();
  return {
    selectedProducts,
    clear() {
      selectedProducts.clear();
      renderSelectedProducts();
      renderProducts();
    }
  };
}

function initializeProductImageFallbacks() {
  document.addEventListener("error", event => {
    const image = event.target;
    if (!(image instanceof HTMLImageElement) || image.dataset.productFallback !== "true") return;

    const fallback = document.createElement("div");
    fallback.className = "product-image-fallback";
    fallback.setAttribute("role", "img");
    fallback.setAttribute("aria-label", `Foto produk tidak tersedia: ${image.alt}`);

    const label = document.createElement("span");
    label.textContent = image.alt || "Foto produk tidak tersedia";
    fallback.append(label);
    image.replaceWith(fallback);
  }, true);
}

initializeProductImageFallbacks();

document.addEventListener("DOMContentLoaded", () => {
  initializeCart();
  initializeMobileMenu();
  renderFeaturedProducts();
  renderProductDetail();
  initializeArticles();
  initializeTestimonialProductGallery();
  initializeTestimonialFeature();
  const productPicker = initializeComplaintProductPicker();
  initializeComplaintForm(productPicker);
});