import 'dotenv/config';
import mongoose from 'mongoose';
import Batik from './models/Batik';
import connectDB from './config/db';

const dummyBatiks = [
    {
        name: 'Kemeja Batik Parang Kusumo',
        motif: 'Parang',
        origin: 'Yogyakarta',
        price: 350000,
        stock: 20,
        category: 'Kemeja',
        description: 'Kemeja batik dengan motif Parang Kusumo yang melambangkan kekuasaan dan kekuatan.',
        image: 'https://down-id.img.susercontent.com/file/id-11134207-7ra0h-mddasvqm7ucjb2.webp'
    },
    {
        name: 'Kain Batik Megamendung Biru',
        motif: 'Megamendung',
        origin: 'Cirebon',
        price: 450000,
        stock: 15,
        category: 'Kain',
        description: 'Kain batik motif awan Megamendung khas Cirebon dengan warna biru gradasi yang menenangkan.',
        image: 'https://down-id.img.susercontent.com/file/sg-11134201-7rbkd-lmt6pjy3i4bd9a.webp'
    },
    {
        name: 'Gaun Batik Pekalongan Floral',
        motif: 'Tujuh Rupa',
        origin: 'Pekalongan',
        price: 550000,
        stock: 10,
        category: 'Gaun',
        description: 'Gaun malam dengan motif bunga Tujuh Rupa khas Pekalongan yang berwarna-warni ceria.',
        image: 'https://down-id.img.susercontent.com/file/id-11134207-7rasi-m5p7w59tf0tkbb.webp'
    },
    {
        name: 'Batik Sidomukti Solo Sutra',
        motif: 'Sidomukti',
        origin: 'Solo',
        price: 850000,
        stock: 5,
        category: 'Kain',
        description: 'Batik tulis bahan sutra dengan motif Sidomukti yang sering digunakan untuk upacara adat.',
        image: 'https://down-id.img.susercontent.com/file/id-11134207-7ra0k-mchim1pie7fr31.webp'
    },
    {
        name: 'Kemeja Batik Gentongan Merah',
        motif: 'Gentongan',
        origin: 'Madura',
        price: 320000,
        stock: 12,
        category: 'Kemeja',
        description: 'Batik Madura dengan warna merah berani dan motif Gentongan yang unik.',
        image: 'https://down-id.img.susercontent.com/file/id-11134207-8224y-ml71li8eja4hed.webp'
    },
    {
        name: 'Aksesori Selendang Batik Kawung',
        motif: 'Kawung',
        origin: 'Jawa Tengah',
        price: 150000,
        stock: 50,
        category: 'Aksesori',
        description: 'Selendang cantik dengan motif Kawung yang klasik dan geometris.',
        image: 'https://down-id.img.susercontent.com/file/fd04072392af1fe55c216fc2b4152632.webp'
    },
    {
        name: 'Blouse Batik Lasem Tiga Negeri',
        motif: 'Tiga Negeri',
        origin: 'Rembang',
        price: 380000,
        stock: 18,
        category: 'Blouse',
        description: 'Blouse modern perpaduan budaya Jawa, Cina, dan Belanda dengan warna khas yang kuat.',
        image: 'https://down-id.img.susercontent.com/file/3582329ea3e94f5120992a70ab06037d@resize_w900_nl.webp'
    },
    {
        name: 'Kemeja Slimfit Batik Sogan',
        motif: 'Sogan',
        origin: 'Solo',
        price: 290000,
        stock: 25,
        category: 'Kemeja',
        description: 'Kemeja pria potongan slimfit bermotif Sogan klasik dengan dominasi warna cokelat tanah.',
        image: 'https://down-id.img.susercontent.com/file/1d52675604b283b730cab010e445d612@resize_w900_nl.webp'
    },
    {
        name: 'Tote Bag Batik Tambal Modern',
        motif: 'Tambal',
        origin: 'Yogyakarta',
        price: 120000,
        stock: 40,
        category: 'Aksesori',
        description: 'Tas jinjing kain tebal dengan kombinasi berbagai motif batik tambal yang estetik.',
        image: 'https://down-id.img.susercontent.com/file/sg-11134201-820le-mnxufbpeyr5ue4.webp'
    },
    {
        name: 'Outer Obi Belt Batik Sekar Jagad',
        motif: 'Sekar Jagad',
        origin: 'Sleman',
        price: 95000,
        stock: 60,
        category: 'Aksesori',
        description: 'Ikat pinggang lebar gaya Jepang instan menggunakan kain batik bermotif Sekar Jagad.',
        image: 'https://down-id.img.susercontent.com/file/id-11134207-7rash-m16dfvxc0vlu00.webp'
    },
    {
        name: 'Tunik Batik Truntum Klasik',
        motif: 'Truntum',
        origin: 'Surakarta',
        price: 340000,
        stock: 15,
        category: 'Tunik',
        description: 'Tunik wanita dengan motif Truntum yang melambangkan cinta yang tumbuh kembali.',
        image: 'https://down-id.img.susercontent.com/file/id-11134207-81ztl-mex2j0l0yvid5c.webp'
    },
    {
        name: 'Kemeja Anak Batik Ceplok',
        motif: 'Ceplok',
        origin: 'Yogyakarta',
        price: 180000,
        stock: 30,
        category: 'Kemeja',
        description: 'Kemeja lengan pendek untuk anak-anak dengan motif geometris ceplok yang rapi.',
        image: 'https://down-id.img.susercontent.com/file/id-11134207-7rbk6-mabfl6ahoa19ba.webp'
    },
    {
        name: 'Dress Batik Simetris Modern',
        motif: 'Asimetris',
        origin: 'Pekalongan',
        price: 490000,
        stock: 14,
        category: 'Gaun',
        description: 'Dress kasual dengan potongan modern dan perpaduan pola batik kontemporer.',
        image: 'https://down-id.img.susercontent.com/file/d390cfc3b5c936894551478d499c1d8e.webp'
    },
    {
        name: 'Kain Batik Buketan Tulis',
        motif: 'Buketan',
        origin: 'Pekalongan',
        price: 750000,
        stock: 8,
        category: 'Kain',
        description: 'Kain batik tulis premium dengan motif rangkaian bunga buketan pengaruh budaya Eropa.',
        image: 'https://down-id.img.susercontent.com/file/id-11134207-822ws-mndu6hsmkn486c@resize_w900_nl.webp'
    },
    {
        name: 'Scarf Sutra Batik Pring Sedapur',
        motif: 'Pring Sedapur',
        origin: 'Magetan',
        price: 250000,
        stock: 22,
        category: 'Aksesori',
        description: 'Syal leher berbahan sutra lembut bermotif rumpun bambu yang anggun dan minimalis.',
        image: 'https://down-id.img.susercontent.com/file/d24f86f50a27eba7623edce5119aecf2.webp'
    },
    {
        name: 'Kemeja Batik Ulamsari Mas',
        motif: 'Ulamsari',
        origin: 'Bali',
        price: 310000,
        stock: 17,
        category: 'Kemeja',
        description: 'Kemeja pantai formal bermotif ikan dan udang yang menunjukkan kekayaan laut Bali.',
        image: 'https://down-id.img.susercontent.com/file/id-11134207-822wu-mlibkygrhszka0.webp'
    },
    {
        name: 'Cardigan Batik Parang Rusak',
        motif: 'Parang Rusak',
        origin: 'Surakarta',
        price: 275000,
        stock: 19,
        category: 'Outer',
        description: 'Outerwear model cardigan tanpa kancing dengan pola parang besar yang elegan.',
        image: 'https://down-id.img.susercontent.com/file/id-11134207-822wu-mmzuxj14sphg18.webp'
    },
    {
        name: 'Kain Jumputan Batik Pelangi',
        motif: 'Jumputan',
        origin: 'Palembang',
        price: 220000,
        stock: 35,
        category: 'Kain',
        description: 'Kain tradisional teknik ikat celup jumputan dengan warna-warni cerah menyerupai pelangi.',
        image: 'https://down-id.img.susercontent.com/file/50abd03801d1f18e912857e4ef6daa90.webp'
    },
    {
        name: 'Blouse Batik Simetris Cuwiri',
        motif: 'Cuwiri',
        origin: 'Surakarta',
        price: 260000,
        stock: 20,
        category: 'Blouse',
        description: 'Atasan wanita motif Cuwiri menggunakan pewarna alam soga yang aman di kulit.',
        image: 'https://down-id.img.susercontent.com/file/id-11134207-822wp-mncvl2091csgdf@resize_w900_nl.webp'
    },
    {
        name: 'Kemeja Batik Kamasan Gold',
        motif: 'Kamasan',
        origin: 'Klungkung',
        price: 365000,
        stock: 11,
        category: 'Kemeja',
        description: 'Kemeja premium bermotif lukisan wayang Kamasan khas Bali dengan sentuhan tinta emas.',
        image: 'https://down-id.img.susercontent.com/file/id-11134207-8224p-ml075kxqtjwk7f.webp'
    }
];

const seedData = async () => {
    try {
        await connectDB();
        
        // Hapus data lama agar tidak duplikat (Opsional, silakan komen jika tidak mau hapus)
        // await Batik.deleteMany();
        // console.log('Data lama dibersihkan...');

        await Batik.insertMany(dummyBatiks);
        console.log('✅ Data Batik Dummy berhasil ditambahkan!');
        process.exit();
    } catch (error) {
        console.error('❌ Gagal memasukkan data:', error);
        process.exit(1);
    }
};

seedData();
