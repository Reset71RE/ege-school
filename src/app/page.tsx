// src/app/page.tsx
import Link from 'next/link';

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white flex flex-col">
      {/* Шапка */}
      <header className="py-6 text-center">
        <h1 className="text-4xl font-bold text-gray-900">Умный Путь</h1>
        <p className="text-lg text-gray-600 mt-2">Подготовка к ОГЭ и ЕГЭ с гарантией результата</p>
        
        <nav className="mt-4 space-x-4">
          <Link href="/register" className="text-indigo-600 hover:underline font-medium">
            Регистрация
          </Link>
          <Link href="/login" className="text-indigo-600 hover:underline font-medium">
            Вход
          </Link>
        </nav>
      </header>

      {/* Контент */}
      <main className="max-w-4xl mx-auto px-6 py-8 flex-grow">
        <section className="text-center mb-12">
          <h2 className="text-3xl font-semibold text-gray-800 mb-6">Почему нас выбирают?</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { title: "Высокие баллы", desc: "Средний результат — 82 балла на ЕГЭ" },
              { title: "Опытные педагоги", desc: "Преподаватели — эксперты ЕГЭ" },
              { title: "Индивидуальный подход", desc: "Программа под уровень ученика" }
            ].map((item, i) => (
              <div key={i} className="bg-white p-6 rounded-xl shadow-sm border">
                <h3 className="font-bold text-lg text-indigo-700">{item.title}</h3>
                <p className="text-gray-600 mt-2">{item.desc}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-semibold text-center mb-6">Готовим по всем предметам</h2>
          <div className="flex flex-wrap justify-center gap-3">
            {["Математика", "Русский язык", "Физика", "Информатика", "Обществознание", "Химия", "Биология", "История"].map((subj, i) => (
              <span key={i} className="bg-indigo-100 text-indigo-800 px-4 py-2 rounded-full font-medium">
                {subj}
              </span>
            ))}
          </div>
        </section>

        <section className="text-center bg-indigo-50 rounded-2xl p-8 border border-indigo-100">
          <h2 className="text-2xl font-bold text-gray-900 mb-3">Запишитесь на бесплатный пробный урок!</h2>
          <p className="text-gray-700 mb-6 max-w-2xl mx-auto">
            За 60 минут вы поймёте, как мы помогаем школьникам сдать экзамены на отлично.
          </p>
          <Link
            href="/register"
            className="inline-block bg-green-600 hover:bg-green-700 text-white font-bold py-3 px-8 rounded-lg transition shadow-md hover:shadow-lg"
          >
            Начать обучение
          </Link>
        </section>
      </main>

      <footer className="py-6 text-center text-gray-500 text-sm border-t border-gray-200 mt-8">
        © {new Date().getFullYear()} Умный Путь. Подготовка к ОГЭ и ЕГЭ.
      </footer>
    </div>
  );
}