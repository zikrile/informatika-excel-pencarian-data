import { useState } from "react";

export default function Vlookup() {
  const [showAnswer, setShowAnswer] = useState(false);

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <h1 className="text-3xl font-bold text-gray-900">Fungsi VLOOKUP</h1>
      
      <div className="prose prose-blue max-w-none">
        <p className="text-lg text-gray-700">
          Fungsi <strong>VLOOKUP</strong> (Vertical Lookup) digunakan untuk mencari nilai tertentu di kolom paling kiri dari sebuah tabel, kemudian mengembalikan nilai di baris yang sama dari kolom yang Anda tentukan.
        </p>

        <div className="bg-gray-50 p-4 rounded-lg border border-gray-200 my-6">
          <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-2">Sintaks</h3>
          <code className="text-blue-600 font-mono text-lg">
            =VLOOKUP(lookup_value, table_array, col_index_num, [range_lookup])
          </code>
        </div>

        <h3 className="text-xl font-semibold mt-8 mb-4">Penjelasan Argumen:</h3>
        <ul className="space-y-2 list-disc pl-5 text-gray-700">
          <li><strong>lookup_value</strong>: Nilai yang ingin Anda cari (harus berada di kolom paling kiri tabel referensi).</li>
          <li><strong>table_array</strong>: Rentang tabel referensi yang berisi data.</li>
          <li><strong>col_index_num</strong>: Nomor kolom dalam tabel referensi yang berisi nilai yang ingin Anda ambil (kolom pertama adalah 1).</li>
          <li><strong>range_lookup</strong>: (Opsional) <code>FALSE</code> untuk pencarian persis (exact match), atau <code>TRUE</code> untuk pencarian mendekati (approximate match). Biasanya kita menggunakan <code>FALSE</code>.</li>
        </ul>

        <h3 className="text-xl font-semibold mt-8 mb-4">Contoh Penggunaan</h3>
        <p className="text-gray-700 mb-4">
          Berdasarkan tabel di bawah, kita ingin mencari tahu <strong>Harga</strong> dari item dengan <strong>Kode "K04"</strong>.
        </p>
        
        <div className="overflow-x-auto">
          <table className="min-w-full bg-white border border-gray-200 rounded-lg text-center">
            <thead className="bg-blue-500 text-white">
              <tr>
                <th className="px-4 py-2 border border-gray-300">Kode (A)</th>
                <th className="px-4 py-2 border border-gray-300">Nama Makanan (B)</th>
                <th className="px-4 py-2 border border-gray-300">Jenis (C)</th>
                <th className="px-4 py-2 border border-gray-300">Jumlah Terjual (D)</th>
                <th className="px-4 py-2 border border-gray-300">Harga (E)</th>
                <th className="px-4 py-2 border border-gray-300">Total (F)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              <tr>
                <td className="px-4 py-2 border border-gray-300">K01</td>
                <td className="px-4 py-2 border border-gray-300">Keripik</td>
                <td className="px-4 py-2 border border-gray-300">Makanan</td>
                <td className="px-4 py-2 border border-gray-300">7</td>
                <td className="px-4 py-2 border border-gray-300">3,000</td>
                <td className="px-4 py-2 border border-gray-300">21,000</td>
              </tr>
              <tr>
                <td className="px-4 py-2 border border-gray-300">K02</td>
                <td className="px-4 py-2 border border-gray-300">Biskuit</td>
                <td className="px-4 py-2 border border-gray-300">Makanan</td>
                <td className="px-4 py-2 border border-gray-300">5</td>
                <td className="px-4 py-2 border border-gray-300">4,000</td>
                <td className="px-4 py-2 border border-gray-300">20,000</td>
              </tr>
              <tr>
                <td className="px-4 py-2 border border-gray-300">K03</td>
                <td className="px-4 py-2 border border-gray-300">Wafer</td>
                <td className="px-4 py-2 border border-gray-300">Makanan</td>
                <td className="px-4 py-2 border border-gray-300">6</td>
                <td className="px-4 py-2 border border-gray-300">2,000</td>
                <td className="px-4 py-2 border border-gray-300">12,000</td>
              </tr>
              <tr>
                <td className="px-4 py-2 border border-gray-300 bg-yellow-100 font-bold">K04</td>
                <td className="px-4 py-2 border border-gray-300 bg-yellow-50">Es Jeruk</td>
                <td className="px-4 py-2 border border-gray-300 bg-yellow-50">Minuman</td>
                <td className="px-4 py-2 border border-gray-300 bg-yellow-50">4</td>
                <td className="px-4 py-2 border border-gray-300 bg-yellow-200 font-bold text-blue-700">4,000</td>
                <td className="px-4 py-2 border border-gray-300 bg-yellow-50">16,000</td>
              </tr>
              <tr>
                <td className="px-4 py-2 border border-gray-300">K05</td>
                <td className="px-4 py-2 border border-gray-300">Teh Botol</td>
                <td className="px-4 py-2 border border-gray-300">Minuman</td>
                <td className="px-4 py-2 border border-gray-300">5</td>
                <td className="px-4 py-2 border border-gray-300">5,000</td>
                <td className="px-4 py-2 border border-gray-300">25,000</td>
              </tr>
              <tr>
                <td className="px-4 py-2 border border-gray-300">K06</td>
                <td className="px-4 py-2 border border-gray-300">Air Mineral</td>
                <td className="px-4 py-2 border border-gray-300">Minuman</td>
                <td className="px-4 py-2 border border-gray-300">8</td>
                <td className="px-4 py-2 border border-gray-300">2,000</td>
                <td className="px-4 py-2 border border-gray-300">16,000</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="bg-blue-50 p-4 rounded-lg border border-blue-100 mt-6">
          <p className="font-mono text-sm text-blue-800 mb-2">Rumus:</p>
          <code className="text-blue-900 font-semibold">=VLOOKUP("K04", A2:F7, 5, FALSE)</code>
          <p className="mt-2 text-blue-800"><strong>Hasil:</strong> 4,000</p>
          <p className="mt-1 text-sm text-blue-700">
            <em>Penjelasan: Cari "K04" di kolom pertama (A), lalu ambil nilai dari kolom ke-5 (Harga).</em>
          </p>
        </div>
      </div>

      <div className="mt-10 border-t border-gray-200 pt-8">
        <h3 className="text-2xl font-bold text-gray-900 mb-4">Latihan Soal</h3>
        <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm">
          <p className="text-gray-800 font-medium mb-4">
            Soal: Berdasarkan tabel data di atas, tuliskan rumus untuk mencari <strong>Nama Makanan</strong> dari item dengan <strong>Kode "K06"</strong>!
          </p>
          <button 
            onClick={() => setShowAnswer(!showAnswer)}
            className="bg-blue-100 text-blue-700 px-4 py-2 rounded-md font-medium hover:bg-blue-200 transition"
          >
            {showAnswer ? "Sembunyikan Jawaban" : "Lihat Jawaban"}
          </button>
          {showAnswer && (
            <div className="mt-4 p-4 bg-green-50 border border-green-200 rounded-md">
              <p className="font-mono text-green-800 font-semibold mb-1">=VLOOKUP("K06", A2:F7, 2, FALSE)</p>
              <p className="text-green-700">Hasilnya adalah "Air Mineral". Kolom Nama Makanan berada di urutan ke-2.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
