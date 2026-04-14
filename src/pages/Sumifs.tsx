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
          Misalkan Anda memiliki data penjualan buah. Anda ingin menjumlahkan total penjualan "Apel" yang dilakukan oleh "Budi".
        </p>
        
        <div className="overflow-x-auto">
          <table className="min-w-full bg-white border border-gray-200 rounded-lg">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-4 py-2 border-b text-left text-sm font-semibold text-gray-600">Penjual</th>
                <th className="px-4 py-2 border-b text-left text-sm font-semibold text-gray-600">Buah</th>
                <th className="px-4 py-2 border-b text-left text-sm font-semibold text-gray-600">Jumlah (Kg)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              <tr><td className="px-4 py-2">Budi</td><td className="px-4 py-2">Apel</td><td className="px-4 py-2">10</td></tr>
              <tr><td className="px-4 py-2">Andi</td><td className="px-4 py-2">Jeruk</td><td className="px-4 py-2">15</td></tr>
              <tr><td className="px-4 py-2">Budi</td><td className="px-4 py-2">Jeruk</td><td className="px-4 py-2">5</td></tr>
              <tr><td className="px-4 py-2">Budi</td><td className="px-4 py-2">Apel</td><td className="px-4 py-2">20</td></tr>
            </tbody>
          </table>
        </div>

        <div className="bg-blue-50 p-4 rounded-lg border border-blue-100 mt-6">
          <p className="font-mono text-sm text-blue-800 mb-2">Rumus:</p>
          <code className="text-blue-900 font-semibold">=SUMIFS(C2:C5, A2:A5, "Budi", B2:B5, "Apel")</code>
          <p className="mt-2 text-blue-800"><strong>Hasil:</strong> 30 (10 + 20)</p>
        </div>
      </div>

      <div className="mt-10 border-t border-gray-200 pt-8">
        <h3 className="text-2xl font-bold text-gray-900 mb-4">Latihan Soal</h3>
        <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm">
          <p className="text-gray-800 font-medium mb-4">
            Soal: Berdasarkan tabel data di atas, tuliskan rumus untuk menghitung total penjualan "Jeruk" yang dilakukan oleh "Budi"!
          </p>
          <button 
            onClick={() => setShowAnswer(!showAnswer)}
            className="bg-blue-100 text-blue-700 px-4 py-2 rounded-md font-medium hover:bg-blue-200 transition"
          >
            {showAnswer ? "Sembunyikan Jawaban" : "Lihat Jawaban"}
          </button>
          {showAnswer && (
            <div className="mt-4 p-4 bg-green-50 border border-green-200 rounded-md">
              <p className="font-mono text-green-800 font-semibold mb-1">=SUMIFS(C2:C5, A2:A5, "Budi", B2:B5, "Jeruk")</p>
              <p className="text-green-700">Hasilnya adalah 5.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
