import { useState } from "react";

export default function Sumifs() {
  const [showAnswer, setShowAnswer] = useState(false);

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <h1 className="text-3xl font-bold text-gray-900">Fungsi SUMIFS</h1>
      
      <div className="prose prose-blue max-w-none">
        <p className="text-lg text-gray-700">
          Fungsi <strong>SUMIFS</strong> digunakan untuk menjumlahkan nilai dalam suatu rentang yang memenuhi <strong>beberapa kriteria</strong>.
        </p>

        <div className="bg-gray-50 p-4 rounded-lg border border-gray-200 my-6">
          <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-2">Sintaks</h3>
          <code className="text-blue-600 font-mono text-lg">
            =SUMIFS(sum_range, criteria_range1, criteria1, [criteria_range2, criteria2], ...)
          </code>
        </div>

        <h3 className="text-xl font-semibold mt-8 mb-4">Penjelasan Argumen:</h3>
        <ul className="space-y-2 list-disc pl-5 text-gray-700">
          <li><strong>sum_range</strong>: Rentang sel yang akan dijumlahkan.</li>
          <li><strong>criteria_range1</strong>: Rentang sel yang akan dievaluasi menggunakan <em>criteria1</em>.</li>
          <li><strong>criteria1</strong>: Kriteria yang menentukan sel mana di <em>criteria_range1</em> yang akan ditambahkan.</li>
          <li><strong>criteria_range2, criteria2, ...</strong>: (Opsional) Rentang dan kriteria tambahan.</li>
        </ul>

        <h3 className="text-xl font-semibold mt-8 mb-4">Contoh Penggunaan</h3>
        <p className="text-gray-700 mb-4">
          Berdasarkan tabel penjualan di bawah, kita ingin menjumlahkan <strong>Total</strong> pendapatan untuk item dengan <strong>Jenis "Makanan"</strong> yang <strong>Harga-nya lebih dari 2.000</strong>.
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
                <td className="px-4 py-2 border border-gray-300">K04</td>
                <td className="px-4 py-2 border border-gray-300">Es Jeruk</td>
                <td className="px-4 py-2 border border-gray-300">Minuman</td>
                <td className="px-4 py-2 border border-gray-300">4</td>
                <td className="px-4 py-2 border border-gray-300">4,000</td>
                <td className="px-4 py-2 border border-gray-300">16,000</td>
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
          <code className="text-blue-900 font-semibold">=SUMIFS(F2:F7, C2:C7, "Makanan", E2:E7, "&gt;2000")</code>
          <p className="mt-2 text-blue-800"><strong>Hasil:</strong> 41,000 (Keripik 21,000 + Biskuit 20,000)</p>
        </div>
      </div>

      <div className="mt-10 border-t border-gray-200 pt-8">
        <h3 className="text-2xl font-bold text-gray-900 mb-4">Latihan Soal</h3>
        <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm">
          <p className="text-gray-800 font-medium mb-4">
            Soal: Berdasarkan tabel data di atas, tuliskan rumus untuk menghitung <strong>Total</strong> pendapatan dari <strong>"Minuman"</strong> yang <strong>Jumlah Terjualnya lebih dari atau sama dengan 5</strong>!
          </p>
          <button 
            onClick={() => setShowAnswer(!showAnswer)}
            className="bg-blue-100 text-blue-700 px-4 py-2 rounded-md font-medium hover:bg-blue-200 transition"
          >
            {showAnswer ? "Sembunyikan Jawaban" : "Lihat Jawaban"}
          </button>
          {showAnswer && (
            <div className="mt-4 p-4 bg-green-50 border border-green-200 rounded-md">
              <p className="font-mono text-green-800 font-semibold mb-1">=SUMIFS(F2:F7, C2:C7, "Minuman", D2:D7, "&gt;=5")</p>
              <p className="text-green-700">Hasilnya adalah 41,000 (Teh Botol 25,000 + Air Mineral 16,000).</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
