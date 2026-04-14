import { useState } from "react";

export default function Countifs() {
  const [showAnswer, setShowAnswer] = useState(false);

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <h1 className="text-3xl font-bold text-gray-900">Fungsi COUNTIFS</h1>
      
      <div className="prose prose-blue max-w-none">
        <p className="text-lg text-gray-700">
          Fungsi <strong>COUNTIFS</strong> digunakan untuk menghitung jumlah sel yang memenuhi <strong>satu atau beberapa kriteria</strong> dalam rentang yang ditentukan.
        </p>

        <div className="bg-gray-50 p-4 rounded-lg border border-gray-200 my-6">
          <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-2">Sintaks</h3>
          <code className="text-blue-600 font-mono text-lg">
            =COUNTIFS(criteria_range1, criteria1, [criteria_range2, criteria2], ...)
          </code>
        </div>

        <h3 className="text-xl font-semibold mt-8 mb-4">Penjelasan Argumen:</h3>
        <ul className="space-y-2 list-disc pl-5 text-gray-700">
          <li><strong>criteria_range1</strong>: Rentang sel pertama yang akan dievaluasi.</li>
          <li><strong>criteria1</strong>: Kriteria yang menentukan sel mana yang akan dihitung.</li>
          <li><strong>criteria_range2, criteria2, ...</strong>: (Opsional) Rentang dan kriteria tambahan.</li>
        </ul>

        <h3 className="text-xl font-semibold mt-8 mb-4">Contoh Penggunaan</h3>
        <p className="text-gray-700 mb-4">
          Misalkan Anda memiliki data nilai siswa. Anda ingin menghitung berapa banyak siswa di kelas "10A" yang mendapatkan nilai lebih dari 80.
        </p>
        
        <div className="overflow-x-auto">
          <table className="min-w-full bg-white border border-gray-200 rounded-lg">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-4 py-2 border-b text-left text-sm font-semibold text-gray-600">Nama</th>
                <th className="px-4 py-2 border-b text-left text-sm font-semibold text-gray-600">Kelas</th>
                <th className="px-4 py-2 border-b text-left text-sm font-semibold text-gray-600">Nilai</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              <tr><td className="px-4 py-2">Siti</td><td className="px-4 py-2">10A</td><td className="px-4 py-2">85</td></tr>
              <tr><td className="px-4 py-2">Budi</td><td className="px-4 py-2">10B</td><td className="px-4 py-2">90</td></tr>
              <tr><td className="px-4 py-2">Andi</td><td className="px-4 py-2">10A</td><td className="px-4 py-2">75</td></tr>
              <tr><td className="px-4 py-2">Dewi</td><td className="px-4 py-2">10A</td><td className="px-4 py-2">95</td></tr>
            </tbody>
          </table>
        </div>

        <div className="bg-blue-50 p-4 rounded-lg border border-blue-100 mt-6">
          <p className="font-mono text-sm text-blue-800 mb-2">Rumus:</p>
          <code className="text-blue-900 font-semibold">=COUNTIFS(B2:B5, "10A", C2:C5, "&gt;80")</code>
          <p className="mt-2 text-blue-800"><strong>Hasil:</strong> 2 (Siti dan Dewi)</p>
        </div>
      </div>

      <div className="mt-10 border-t border-gray-200 pt-8">
        <h3 className="text-2xl font-bold text-gray-900 mb-4">Latihan Soal</h3>
        <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm">
          <p className="text-gray-800 font-medium mb-4">
            Soal: Berdasarkan tabel data di atas, tuliskan rumus untuk menghitung jumlah siswa di kelas "10A" yang mendapatkan nilai kurang dari atau sama dengan 80!
          </p>
          <button 
            onClick={() => setShowAnswer(!showAnswer)}
            className="bg-blue-100 text-blue-700 px-4 py-2 rounded-md font-medium hover:bg-blue-200 transition"
          >
            {showAnswer ? "Sembunyikan Jawaban" : "Lihat Jawaban"}
          </button>
          {showAnswer && (
            <div className="mt-4 p-4 bg-green-50 border border-green-200 rounded-md">
              <p className="font-mono text-green-800 font-semibold mb-1">=COUNTIFS(B2:B5, "10A", C2:C5, "&lt;=80")</p>
              <p className="text-green-700">Hasilnya adalah 1 (hanya Andi).</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
