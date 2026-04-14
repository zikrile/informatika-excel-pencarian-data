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
          Kita memiliki data penjualan barang di beberapa cabang toko. Kita ingin melihat total penjualan setiap jenis barang di masing-masing cabang.
        </p>

        <div className="space-y-6">
          <div>
            <h4 className="font-semibold text-gray-700 mb-2">Data Awal:</h4>
            <table className="min-w-full bg-white border border-gray-200 rounded-lg text-sm">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-3 py-2 border-b text-left">Cabang</th>
                  <th className="px-3 py-2 border-b text-left">Barang</th>
                  <th className="px-3 py-2 border-b text-left">Jumlah</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                <tr><td className="px-3 py-2">Jakarta</td><td className="px-3 py-2">Buku</td><td className="px-3 py-2">10</td></tr>
                <tr><td className="px-3 py-2">Jakarta</td><td className="px-3 py-2">Pensil</td><td className="px-3 py-2">20</td></tr>
                <tr><td className="px-3 py-2">Bandung</td><td className="px-3 py-2">Buku</td><td className="px-3 py-2">15</td></tr>
                <tr><td className="px-3 py-2">Bandung</td><td className="px-3 py-2">Pensil</td><td className="px-3 py-2">5</td></tr>
                <tr><td className="px-3 py-2">Jakarta</td><td className="px-3 py-2">Buku</td><td className="px-3 py-2">5</td></tr>
              </tbody>
            </table>
          </div>

          <div>
            <h4 className="font-semibold text-gray-700 mb-2">Hasil Pivot Table 2D:</h4>
            <table className="min-w-full bg-purple-50 border border-purple-200 rounded-lg text-sm">
              <thead className="bg-purple-100">
                <tr>
                  <th className="px-3 py-2 border-b border-purple-200 text-left">Sum of Jumlah</th>
                  <th className="px-3 py-2 border-b border-purple-200 text-left">Bandung (Columns)</th>
                  <th className="px-3 py-2 border-b border-purple-200 text-left">Jakarta (Columns)</th>
                  <th className="px-3 py-2 border-b border-purple-200 text-left">Grand Total</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-purple-200">
                <tr>
                  <td className="px-3 py-2 font-semibold">Buku (Rows)</td>
                  <td className="px-3 py-2">15</td>
                  <td className="px-3 py-2">15</td>
                  <td className="px-3 py-2 font-semibold">30</td>
                </tr>
                <tr>
                  <td className="px-3 py-2 font-semibold">Pensil (Rows)</td>
                  <td className="px-3 py-2">5</td>
                  <td className="px-3 py-2">20</td>
                  <td className="px-3 py-2 font-semibold">25</td>
                </tr>
                <tr className="bg-purple-100 font-semibold">
                  <td className="px-3 py-2">Grand Total</td>
                  <td className="px-3 py-2">20</td>
                  <td className="px-3 py-2">35</td>
                  <td className="px-3 py-2">55</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <h3 className="text-xl font-semibold mt-8 mb-4">Cara Membuat:</h3>
        <ol className="list-decimal pl-5 space-y-2 text-gray-700">
          <li>Blok seluruh data awal Anda.</li>
          <li>Pilih menu <strong>Insert</strong> &gt; <strong>PivotTable</strong>.</li>
          <li>Tarik field <strong>Barang</strong> ke area <strong>Rows</strong> (Baris).</li>
          <li>Tarik field <strong>Cabang</strong> ke area <strong>Columns</strong> (Kolom).</li>
          <li>Tarik field <strong>Jumlah</strong> ke area <strong>Values</strong> (Nilai).</li>
        </ol>
      </div>

      <div className="mt-10 border-t border-gray-200 pt-8">
        <h3 className="text-2xl font-bold text-gray-900 mb-4">Latihan Soal</h3>
        <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm">
          <p className="text-gray-800 font-medium mb-4">
            Soal: Menggunakan data awal di atas, bagaimana pengaturan Pivot Table jika kita ingin melihat total penjualan per "Tanggal" (sebagai baris) dan per "Cabang" (sebagai kolom)?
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
                <li>Tarik field <strong>Tanggal</strong> ke area <strong>Rows</strong> (Baris).</li>
                <li>Tarik field <strong>Cabang</strong> ke area <strong>Columns</strong> (Kolom).</li>
                <li>Tarik field <strong>Jumlah</strong> ke area <strong>Values</strong> (Nilai) dengan agregasi <em>Sum</em>.</li>
              </ul>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
