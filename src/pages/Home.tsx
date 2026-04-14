import { BookOpen, Search } from "lucide-react";

export default function Home({ navigate }: { navigate: (page: string) => void }) {
  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-bold tracking-tight text-gray-900">
          Belajar Informatika: Spreadsheet
        </h1>
        <p className="text-lg text-gray-600">
          Pelajari fungsi lanjutan spreadsheet seperti SUMIFS, COUNTIFS, VLOOKUP, HLOOKUP, dan Pivot Table. 
          Dilengkapi dengan materi dan latihan soal interaktif.
        </p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div 
          onClick={() => navigate('sumifs')}
          className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 hover:shadow-md transition cursor-pointer"
        >
          <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-lg flex items-center justify-center mb-4">
            <BookOpen size={24} />
          </div>
          <h2 className="text-xl font-semibold mb-2">Materi SUMIFS</h2>
          <p className="text-gray-600">
            Pelajari cara menjumlahkan data dengan banyak kriteria.
          </p>
        </div>

        <div 
          onClick={() => navigate('countifs')}
          className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 hover:shadow-md transition cursor-pointer"
        >
          <div className="w-12 h-12 bg-green-100 text-green-600 rounded-lg flex items-center justify-center mb-4">
            <BookOpen size={24} />
          </div>
          <h2 className="text-xl font-semibold mb-2">Materi COUNTIFS</h2>
          <p className="text-gray-600">
            Pelajari cara menghitung data dengan banyak kriteria.
          </p>
        </div>

        <div 
          onClick={() => navigate('vlookup')}
          className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 hover:shadow-md transition cursor-pointer"
        >
          <div className="w-12 h-12 bg-yellow-100 text-yellow-600 rounded-lg flex items-center justify-center mb-4">
            <Search size={24} />
          </div>
          <h2 className="text-xl font-semibold mb-2">Materi VLOOKUP</h2>
          <p className="text-gray-600">
            Pelajari cara mencari data secara vertikal.
          </p>
        </div>

        <div 
          onClick={() => navigate('hlookup')}
          className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 hover:shadow-md transition cursor-pointer"
        >
          <div className="w-12 h-12 bg-red-100 text-red-600 rounded-lg flex items-center justify-center mb-4">
            <Search size={24} />
          </div>
          <h2 className="text-xl font-semibold mb-2">Materi HLOOKUP</h2>
          <p className="text-gray-600">
            Pelajari cara mencari data secara horizontal.
          </p>
        </div>

        <div 
          onClick={() => navigate('pivot1d')}
          className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 hover:shadow-md transition cursor-pointer"
        >
          <div className="w-12 h-12 bg-purple-100 text-purple-600 rounded-lg flex items-center justify-center mb-4">
            <BookOpen size={24} />
          </div>
          <h2 className="text-xl font-semibold mb-2">Pivot Table 1D</h2>
          <p className="text-gray-600">
            Pelajari cara meringkas data berdasarkan satu kategori.
          </p>
        </div>

        <div 
          onClick={() => navigate('pivot2d')}
          className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 hover:shadow-md transition cursor-pointer"
        >
          <div className="w-12 h-12 bg-orange-100 text-orange-600 rounded-lg flex items-center justify-center mb-4">
            <BookOpen size={24} />
          </div>
          <h2 className="text-xl font-semibold mb-2">Pivot Table 2D</h2>
          <p className="text-gray-600">
            Pelajari cara membuat tabulasi silang dari dua kategori.
          </p>
        </div>
      </div>
    </div>
  );
}
