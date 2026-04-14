import { useState } from "react";

export default function Hlookup() {
  const [showAnswer, setShowAnswer] = useState(false);

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <h1 className="text-3xl font-bold text-gray-900">Fungsi HLOOKUP</h1>
      
      <div className="prose prose-blue max-w-none">
        <p className="text-lg text-gray-700">
          Fungsi <strong>HLOOKUP</strong> (Horizontal Lookup) mirip dengan VLOOKUP, tetapi digunakan untuk mencari nilai di <strong>baris paling atas</strong> dari sebuah tabel, kemudian mengembalikan nilai di kolom yang sama dari baris yang Anda tentukan.
        </p>

        <div className="bg-gray-50 p-4 rounded-lg border border-gray-200 my-6">
          <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-2">Sintaks</h3>
          <code className="text-blue-600 font-mono text-lg">
            =HLOOKUP(lookup_value, table_array, row_index_num, [range_lookup])
          </code>
        </div>

        <h3 className="text-xl font-semibold mt-8 mb-4">Penjelasan Argumen:</h3>
        <ul className="space-y-2 list-disc pl-5 text-gray-700">
          <li><strong>lookup_value</strong>: Nilai yang ingin Anda cari (harus berada di baris paling atas tabel referensi).</li>
          <li><strong>table_array</strong>: Rentang tabel referensi yang berisi data.</li>
          <li><strong>row_index_num</strong>: Nomor baris dalam tabel referensi yang berisi nilai yang ingin Anda ambil (baris pertama adalah 1).</li>
          <li><strong>range_lookup</strong>: (Opsional) <code>FALSE</code> untuk pencarian persis, atau <code>TRUE</code> untuk pencarian mendekati.</li>
        </ul>

        <h3 className="text-xl font-semibold mt-8 mb-4">Contoh Penggunaan</h3>
        <p className="text-gray-700 mb-4">
          Misalkan tabel referensi kita disusun secara <strong>horizontal</strong> seperti di bawah ini. Kita ingin mencari tahu <strong>Nama Makanan</strong> dari item dengan <strong>Kode "K05"</strong>.
        </p>
        
        <div className="overflow-x-auto">
          <table className="min-w-full bg-white border border-gray-200 rounded-lg text-center text-sm">
            <tbody className="divide-y divide-gray-200">
              <tr>
                <th className="px-3 py-2 border border-gray-300 bg-blue-500 text-white text-left">Kode (Baris 1)</th>
                <td className="px-3 py-2 border border-gray-300 font-bold">K01</td>
                <td className="px-3 py-2 border border-gray-300 font-bold">K02</td>
                <td className="px-3 py-2 border border-gray-300 font-bold">K03</td>
                <td className="px-3 py-2 border border-gray-300 font-bold">K04</td>
                <td className="px-3 py-2 border border-gray-300 bg-yellow-100 font-bold">K05</td>
                <td className="px-3 py-2 border border-gray-300 font-bold">K06</td>
              </tr>
              <tr>
                <th className="px-3 py-2 border border-gray-300 bg-blue-500 text-white text-left">Nama Makanan (Baris 2)</th>
                <td className="px-3 py-2 border border-gray-300">Keripik</td>
                <td className="px-3 py-2 border border-gray-300">Biskuit</td>
                <td className="px-3 py-2 border border-gray-300">Wafer</td>
                <td className="px-3 py-2 border border-gray-300">Es Jeruk</td>
                <td className="px-3 py-2 border border-gray-300 bg-yellow-200 font-bold text-blue-700">Teh Botol</td>
                <td className="px-3 py-2 border border-gray-300">Air Mineral</td>
              </tr>
              <tr>
                <th className="px-3 py-2 border border-gray-300 bg-blue-500 text-white text-left">Harga (Baris 3)</th>
                <td className="px-3 py-2 border border-gray-300">3,000</td>
                <td className="px-3 py-2 border border-gray-300">4,000</td>
                <td className="px-3 py-2 border border-gray-300">2,000</td>
                <td className="px-3 py-2 border border-gray-300">4,000</td>
                <td className="px-3 py-2 border border-gray-300 bg-yellow-50">5,000</td>
                <td className="px-3 py-2 border border-gray-300">2,000</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="bg-blue-50 p-4 rounded-lg border border-blue-100 mt-6">
          <p className="font-mono text-sm text-blue-800 mb-2">Rumus:</p>
          <code className="text-blue-900 font-semibold">=HLOOKUP("K05", B1:G3, 2, FALSE)</code>
          <p className="mt-2 text-blue-800"><strong>Hasil:</strong> Teh Botol</p>
          <p className="mt-1 text-sm text-blue-700">
            <em>Penjelasan: Cari "K05" di baris pertama, lalu ambil nilai dari baris ke-2 (Nama Makanan).</em>
          </p>
        </div>
      </div>

      <div className="mt-10 border-t border-gray-200 pt-8">
        <h3 className="text-2xl font-bold text-gray-900 mb-4">Latihan Soal</h3>
        <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm">
          <p className="text-gray-800 font-medium mb-4">
            Soal: Berdasarkan tabel horizontal di atas, tuliskan rumus untuk mencari <strong>Harga</strong> dari item dengan <strong>Kode "K02"</strong>!
          </p>
          <button 
            onClick={() => setShowAnswer(!showAnswer)}
            className="bg-blue-100 text-blue-700 px-4 py-2 rounded-md font-medium hover:bg-blue-200 transition"
          >
            {showAnswer ? "Sembunyikan Jawaban" : "Lihat Jawaban"}
          </button>
          {showAnswer && (
            <div className="mt-4 p-4 bg-green-50 border border-green-200 rounded-md">
              <p className="font-mono text-green-800 font-semibold mb-1">=HLOOKUP("K02", B1:G3, 3, FALSE)</p>
              <p className="text-green-700">Hasilnya adalah 4,000. Baris Harga berada di urutan ke-3.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
