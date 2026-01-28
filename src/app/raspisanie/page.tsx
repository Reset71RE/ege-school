// src/app/raspisanie/page.tsx

export default function RaspisaniePage() {
  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <h1 className="text-3xl font-bold mb-6">Расписание занятий</h1>
      <p className="text-lg">Добро пожаловать! Здесь будет ваше персональное расписание.</p>
      
      <div className="mt-8 bg-white p-6 rounded-xl shadow">
        <h2 className="text-xl font-semibold mb-4">Ближайшие уроки:</h2>
        <ul className="space-y-3">
          <li className="border-l-4 border-indigo-500 pl-4 py-1">
            <strong>Математика</strong> — 28 января, 16:00
          </li>
          <li className="border-l-4 border-green-500 pl-4 py-1">
            <strong>Русский язык</strong> — 29 января, 17:30
          </li>
        </ul>
      </div>
    </div>
  );
}