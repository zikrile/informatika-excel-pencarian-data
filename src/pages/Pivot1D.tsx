import { useState } from "react";

export default function Pivot1D() {
  const [showAnswer, setShowAnswer] = useState(false);

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <h1 className="text-3xl font-bold text-gray-900">Pivot Table 1 Dimensi</h1>
      
      <div className="prose prose-blue max-w-none">
        <p className="text-lg text-gray-700">
          <strong>Pivot Table</strong> adalah fitur canggih di spreadsheet (seperti Excel atau Google Sheets) yang digunakan untuk meringkas, menganalisis, mengeksplorasi, dan menyajikan ringkasan data.
        </p>
        <p className="text-lg text-gray-700">
          <strong>Pivot Table 1 Dimensi</strong> berarti kita hanya meringkas data berdasarkan <strong>satu kategori</strong> (biasanya diletakkan di bagian <em>Rows</em> atau Baris).
        </p>

        <h3 className="text-xl font-semibold mt-8 mb-4">Contoh Kasus</h3>
        <p className="text-gray-700 mb-4">
          Kita memiliki data penjualan berbagai jenis barang. Kita ingin mengetahui total penjualan untuk setiap jenis barang.
        </p>

        <div className="grid md:grid-cols-2 gap-8 items-start">
          <div>
            <h4 className="font-semibold text-gray-700 mb-2">Data Awal:</h4>
            <table className="min-w-full bg-white border border-gray-200 rounded-lg text-sm">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-3 py-2 border-b text-left">Tanggal</th>
                  <th className="px-3 py-2 border-b text-left">Barang</th>
                  <th className="px-3 py-2 border-b text-left">Jumlah</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                <tr><td className="px-3 py-2">1 Jan</td><td className="px-3 py-2">Buku</td><td className="px-3 py-2">10</td></tr>
                <tr><td className="px-3 py-2">1 Jan</td><td className="px-3 py-2">Pensil</td><td className="px-3 py-2">20</td></tr>
                <tr><td className="px-3 py-2">2 Jan</td><td className="px-3 py-2">Buku</td><td className="px-3 py-2">15</td></tr>
                <tr><td className="px-3 py-2">2 Jan</td><td className="px-3 py-2">Penghapus</td><td className="px-3 py-2">5</td></tr>
              </tbody>
            </table>
          </div>

          <div>
            <h4 className="font-semibold text-gray-700 mb-2">Hasil Pivot Table 1D:</h4>
            <table className="min-w-full bg-blue-50 border border-blue-200 rounded-lg text-sm">
              <thead className="bg-blue-100">
                <tr>
                  <th className="px-3 py-2 border-b border-blue-200 text-left">Barang (Rows)</th>
                  <th className="px-3 py-2 border-b border-blue-200 text-left">Sum of Jumlah (Values)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-blue-200">
                <tr><td className="px-3 py-2">Buku</td><td className="px-3 py-2">25</td></tr>
                <tr><td className="px-3 py-2">Penghapus</td><td className="px-3 py-2">5</td></tr>
                <tr><td className="px-3 py-2">Pensil</td><td className="px-3 py-2">20</td></tr>
                <tr className="bg-blue-100 font-semibold"><td className="px-3 py-2">Grand Total</td><td className="px-3 py-2">50</td></tr>
              </tbody>
            </table>
          </div>
        </div>

        <h3 className="text-xl font-semibold mt-8 mb-4">Cara Membuat:</h3>
        <ol className="list-decimal pl-5 space-y-2 text-gray-700">
          <li>Blok seluruh data awal Anda.</li>
          <li>Pilih menu <strong>Insert</strong> &gt; <strong>PivotTable</strong>.</li>
          <li>Pada pengaturan PivotTable, tarik field <strong>Barang</strong> ke area <strong>Rows</strong> (Baris).</li>
          <li>Tarik field <strong>Jumlah</strong> ke area <strong>Values</strong> (Nilai). Pastikan pengaturannya adalah <em>Sum</em> (Jumlah).</li>
        </ol>
      </div>

      <div className="mt-10 border-t border-gray-200 pt-8">
        <h3 className="text-2xl font-bold text-gray-900 mb-4">Latihan Soal</h3>
        <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm">
          <p className="text-gray-800 font-medium mb-4">
            Soal: Jika kita ingin melihat total jumlah barang yang terjual per "Tanggal" menggunakan data di atas, field apa yang harus ditarik ke area Rows dan Values?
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
                <li>Tarik field <strong>Jumlah</strong> ke area <strong>Values</strong> (Nilai) dengan pengaturan agregasi <em>Sum</em>.</li>
              </ul>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
