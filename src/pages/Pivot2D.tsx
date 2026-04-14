import { useState } from "react";

export default function Pivot2D() {
  const [showAnswer, setShowAnswer] = useState(false);

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <h1 className="text-3xl font-bold text-gray-900">Pivot Table 2 Dimensi</h1>
      
      <div className="prose prose-blue max-w-none">
        <p className="text-lg text-gray-700">
          <strong>Pivot Table 2 Dimensi</strong> (atau Tabulasi Silang / Crosstab) digunakan untuk meringkas data berdasarkan <strong>dua kategori yang berbeda</strong> secara bersamaan. Satu kategori diletakkan di <em>Rows</em> (Baris) dan kategori lainnya di <em>Columns</em> (Kolom).
        </p>

        <h3 className="text-xl font-semibold mt-8 mb-4">Contoh Kasus</h3>
        <p className="text-gray-700 mb-4">
          Berdasarkan tabel penjualan di bawah, kita ingin melihat <strong>Total Jumlah Terjual</strong> berdasarkan <strong>Jenis</strong> (sebagai baris) dan tingkat <strong>Harga</strong> (sebagai kolom).
        </p>

        <div className="space-y-6">
          <div className="overflow-x-auto">
            <h4 className="font-semibold text-gray-700 mb-2">Data Awal:</h4>
            <table className="min-w-full bg-white border border-gray-200 rounded-lg text-xs text-center">
              <thead className="bg-blue-500 text-white">
                <tr>
                  <th className="px-2 py-2 border border-gray-300">Kode</th>
                  <th className="px-2 py-2 border border-gray-300">Nama Makanan</th>
                  <th className="px-2 py-2 border border-gray-300">Jenis</th>
                  <th className="px-2 py-2 border border-gray-300">Jumlah Terjual</th>
                  <th className="px-2 py-2 border border-gray-300">Harga</th>
                  <th className="px-2 py-2 border border-gray-300">Total</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                <tr>
                  <td className="px-2 py-2 border border-gray-300">K01</td>
                  <td className="px-2 py-2 border border-gray-300">Keripik</td>
                  <td className="px-2 py-2 border border-gray-300">Makanan</td>
                  <td className="px-2 py-2 border border-gray-300">7</td>
                  <td className="px-2 py-2 border border-gray-300">3,000</td>
                  <td className="px-2 py-2 border border-gray-300">21,000</td>
                </tr>
                <tr>
                  <td className="px-2 py-2 border border-gray-300">K02</td>
                  <td className="px-2 py-2 border border-gray-300">Biskuit</td>
                  <td className="px-2 py-2 border border-gray-300">Makanan</td>
                  <td className="px-2 py-2 border border-gray-300">5</td>
                  <td className="px-2 py-2 border border-gray-300">4,000</td>
                  <td className="px-2 py-2 border border-gray-300">20,000</td>
                </tr>
                <tr>
                  <td className="px-2 py-2 border border-gray-300">K03</td>
                  <td className="px-2 py-2 border border-gray-300">Wafer</td>
                  <td className="px-2 py-2 border border-gray-300">Makanan</td>
                  <td className="px-2 py-2 border border-gray-300">6</td>
                  <td className="px-2 py-2 border border-gray-300">2,000</td>
                  <td className="px-2 py-2 border border-gray-300">12,000</td>
                </tr>
                <tr>
                  <td className="px-2 py-2 border border-gray-300">K04</td>
                  <td className="px-2 py-2 border border-gray-300">Es Jeruk</td>
                  <td className="px-2 py-2 border border-gray-300">Minuman</td>
                  <td className="px-2 py-2 border border-gray-300">4</td>
                  <td className="px-2 py-2 border border-gray-300">4,000</td>
                  <td className="px-2 py-2 border border-gray-300">16,000</td>
                </tr>
                <tr>
                  <td className="px-2 py-2 border border-gray-300">K05</td>
                  <td className="px-2 py-2 border border-gray-300">Teh Botol</td>
                  <td className="px-2 py-2 border border-gray-300">Minuman</td>
                  <td className="px-2 py-2 border border-gray-300">5</td>
                  <td className="px-2 py-2 border border-gray-300">5,000</td>
                  <td className="px-2 py-2 border border-gray-300">25,000</td>
                </tr>
                <tr>
                  <td className="px-2 py-2 border border-gray-300">K06</td>
                  <td className="px-2 py-2 border border-gray-300">Air Mineral</td>
                  <td className="px-2 py-2 border border-gray-300">Minuman</td>
                  <td className="px-2 py-2 border border-gray-300">8</td>
                  <td className="px-2 py-2 border border-gray-300">2,000</td>
                  <td className="px-2 py-2 border border-gray-300">16,000</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="overflow-x-auto">
            <h4 className="font-semibold text-gray-700 mb-2">Hasil Pivot Table 2D:</h4>
            <table className="min-w-full bg-purple-50 border border-purple-200 rounded-lg text-sm text-center">
              <thead className="bg-purple-100">
                <tr>
                  <th className="px-3 py-2 border border-purple-200">Sum of Jumlah Terjual</th>
                  <th className="px-3 py-2 border border-purple-200">2,000 (Columns)</th>
                  <th className="px-3 py-2 border border-purple-200">3,000 (Columns)</th>
                  <th className="px-3 py-2 border border-purple-200">4,000 (Columns)</th>
                  <th className="px-3 py-2 border border-purple-200">5,000 (Columns)</th>
                  <th className="px-3 py-2 border border-purple-200">Grand Total</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-purple-200">
                <tr>
                  <td className="px-3 py-2 border border-purple-200 font-semibold bg-purple-100">Makanan (Rows)</td>
                  <td className="px-3 py-2 border border-purple-200">6</td>
                  <td className="px-3 py-2 border border-purple-200">7</td>
                  <td className="px-3 py-2 border border-purple-200">5</td>
                  <td className="px-3 py-2 border border-purple-200"></td>
                  <td className="px-3 py-2 border border-purple-200 font-semibold bg-purple-100">18</td>
                </tr>
                <tr>
                  <td className="px-3 py-2 border border-purple-200 font-semibold bg-purple-100">Minuman (Rows)</td>
                  <td className="px-3 py-2 border border-purple-200">8</td>
                  <td className="px-3 py-2 border border-purple-200"></td>
                  <td className="px-3 py-2 border border-purple-200">4</td>
                  <td className="px-3 py-2 border border-purple-200">5</td>
                  <td className="px-3 py-2 border border-purple-200 font-semibold bg-purple-100">17</td>
                </tr>
                <tr className="bg-purple-200 font-semibold">
                  <td className="px-3 py-2 border border-purple-300">Grand Total</td>
                  <td className="px-3 py-2 border border-purple-300">14</td>
                  <td className="px-3 py-2 border border-purple-300">7</td>
                  <td className="px-3 py-2 border border-purple-300">9</td>
                  <td className="px-3 py-2 border border-purple-300">5</td>
                  <td className="px-3 py-2 border border-purple-300">35</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <h3 className="text-xl font-semibold mt-8 mb-4">Cara Membuat:</h3>
        <ol className="list-decimal pl-5 space-y-2 text-gray-700">
          <li>Blok seluruh data awal Anda.</li>
          <li>Pilih menu <strong>Insert</strong> &gt; <strong>PivotTable</strong>.</li>
          <li>Tarik field <strong>Jenis</strong> ke area <strong>Rows</strong> (Baris).</li>
          <li>Tarik field <strong>Harga</strong> ke area <strong>Columns</strong> (Kolom).</li>
          <li>Tarik field <strong>Jumlah Terjual</strong> ke area <strong>Values</strong> (Nilai).</li>
        </ol>
      </div>

      <div className="mt-10 border-t border-gray-200 pt-8">
        <h3 className="text-2xl font-bold text-gray-900 mb-4">Latihan Soal</h3>
        <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm">
          <p className="text-gray-800 font-medium mb-4">
            Soal: Menggunakan data awal di atas, bagaimana pengaturan Pivot Table jika kita ingin melihat <strong>Total Pendapatan (Total)</strong> per <strong>"Nama Makanan"</strong> (sebagai baris) dan per <strong>"Jenis"</strong> (sebagai kolom)?
          </p>
          <button 
            onClick={() => setShowAnswer(!showAnswer)}
            className="bg-blue-100 text-blue-700 px-4 py-2 rounded-md font-medium hover:bg-blue-200 transition"
          >
            {showAnswer ? "Sembunyikan Jawaban" : "Lihat Jawaban"}
          </button>
          {showAnswer && (
            <div className="mt-4 p-4 bg-green-50 border border-green-200 rounded-md">
              <p className="text-green-800 font-semibold mb-1">Jawaban:</p>
              <ul className="list-disc pl-5 text-green-700">
                <li>Tarik field <strong>Nama Makanan</strong> ke area <strong>Rows</strong> (Baris).</li>
                <li>Tarik field <strong>Jenis</strong> ke area <strong>Columns</strong> (Kolom).</li>
                <li>Tarik field <strong>Total</strong> ke area <strong>Values</strong> (Nilai) dengan agregasi <em>Sum</em>.</li>
              </ul>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
