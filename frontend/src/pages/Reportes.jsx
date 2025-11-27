import { useState } from 'react';
import { useHabits } from '../hooks/useLocalStorage';
import { Trash2, Edit, Calendar } from 'lucide-react';

export default function Reportes() {
  const { habits, deleteHabit } = useHabits();
  const [selectedDate, setSelectedDate] = useState('');
  const [filteredHabits, setFilteredHabits] = useState(habits);

  // Ordenar por fecha (más reciente primero)
  const sortedHabits = [...filteredHabits].sort((a, b) => 
    new Date(b.date) - new Date(a.date)
  );

  const handleDateFilter = (e) => {
    const date = e.target.value;
    setSelectedDate(date);
    
    if (date) {
      setFilteredHabits(habits.filter(h => h.date === date));
    } else {
      setFilteredHabits(habits);
    }
  };

  const handleDelete = (id) => {
    if (window.confirm('¿Estás seguro de que quieres eliminar este registro?')) {
      deleteHabit(id);
      setFilteredHabits(filteredHabits.filter(h => h.id !== id));
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('es-ES', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-800 mb-1">
          Historial y Reportes
        </h2>
        <p className="text-gray-600">
          Revisa tu historial de cuidado de la piel
        </p>
      </div>

      {/* Filtro por Fecha */}
      <div className="bg-white/80 backdrop-blur-sm rounded-xl p-4 shadow-md border border-blue-100 mb-6">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Filtrar por fecha
        </label>
        <div className="flex items-center space-x-2">
          <Calendar className="text-gray-400" size={20} />
          <input
            type="date"
            value={selectedDate}
            onChange={handleDateFilter}
            className="flex-1 px-4 py-2 rounded-lg border border-blue-200 focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
          {selectedDate && (
            <button
              onClick={() => {
                setSelectedDate('');
                setFilteredHabits(habits);
              }}
              className="px-4 py-2 text-sm text-gray-600 hover:text-gray-800"
            >
              Limpiar
            </button>
          )}
        </div>
      </div>

      {/* Lista de Registros */}
      {sortedHabits.length === 0 ? (
        <div className="bg-white/80 backdrop-blur-sm rounded-xl p-8 shadow-md border border-blue-100 text-center">
          <p className="text-gray-500 mb-2">No hay registros aún</p>
          <p className="text-sm text-gray-400">
            {selectedDate 
              ? 'No hay registros para esta fecha'
              : 'Comienza a registrar tus hábitos diarios en la pestaña Tracker'}
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {sortedHabits.map((habit) => (
            <div
              key={habit.id}
              className="bg-white/80 backdrop-blur-sm rounded-xl p-5 shadow-md border border-blue-100"
            >
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="font-semibold text-gray-800 mb-1">
                    {formatDate(habit.date)}
                  </h3>
                  <p className="text-xs text-gray-500">
                    Registrado: {new Date(habit.createdAt).toLocaleTimeString('es-ES', {
                      hour: '2-digit',
                      minute: '2-digit',
                    })}
                  </p>
                </div>
                <button
                  onClick={() => handleDelete(habit.id)}
                  className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-all"
                  title="Eliminar registro"
                >
                  <Trash2 size={18} />
                </button>
              </div>

              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <p className="text-gray-500 mb-1">💧 Hidratación</p>
                  <p className="font-semibold text-gray-800">{habit.agua || 0} vasos</p>
                </div>
                <div>
                  <p className="text-gray-500 mb-1">☀️ Exposición Solar</p>
                  <p className="font-semibold text-gray-800">
                    {Math.floor((habit.exposicionSolar || 0) / 60)}h {(habit.exposicionSolar || 0) % 60}m
                  </p>
                </div>
                <div>
                  <p className="text-gray-500 mb-1">🛡️ Protector Solar</p>
                  <p className={`font-semibold ${habit.protectorSolar ? 'text-green-600' : 'text-red-600'}`}>
                    {habit.protectorSolar ? 'Sí' : 'No'}
                  </p>
                </div>
                <div>
                  <p className="text-gray-500 mb-1">✅ Rutina Completa</p>
                  <p className={`font-semibold ${habit.rutinaCompleta ? 'text-green-600' : 'text-gray-400'}`}>
                    {habit.rutinaCompleta ? 'Sí' : 'No'}
                  </p>
                </div>
              </div>

              {/* Productos Usados */}
              <div className="mt-4 pt-4 border-t border-blue-100">
                <p className="text-xs text-gray-500 mb-2">Productos usados:</p>
                <div className="flex flex-wrap gap-2">
                  {habit.limpiador && (
                    <span className="px-2 py-1 bg-blue-100 text-blue-700 rounded text-xs">
                      🧼 Limpiador
                    </span>
                  )}
                  {habit.crema && (
                    <span className="px-2 py-1 bg-blue-100 text-blue-700 rounded text-xs">
                      💧 Crema
                    </span>
                  )}
                  {habit.serum && (
                    <span className="px-2 py-1 bg-blue-100 text-blue-700 rounded text-xs">
                      ✨ Sérum
                    </span>
                  )}
                  {habit.exfoliante && (
                    <span className="px-2 py-1 bg-blue-100 text-blue-700 rounded text-xs">
                      🌿 Exfoliante
                    </span>
                  )}
                  {!habit.limpiador && !habit.crema && !habit.serum && !habit.exfoliante && (
                    <span className="text-xs text-gray-400">Ninguno</span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Estadísticas Generales */}
      {habits.length > 0 && (
        <div className="mt-6 bg-white/80 backdrop-blur-sm rounded-xl p-5 shadow-md border border-blue-100">
          <h3 className="font-semibold text-gray-800 mb-4">Estadísticas Generales</h3>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-center">
            <div>
              <p className="text-2xl font-bold text-blue-600">{habits.length}</p>
              <p className="text-xs text-gray-500 mt-1">Registros totales</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-green-600">
                {habits.filter(h => h.protectorSolar).length}
              </p>
              <p className="text-xs text-gray-500 mt-1">Días con protector</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-purple-600">
                {habits.filter(h => h.rutinaCompleta).length}
              </p>
              <p className="text-xs text-gray-500 mt-1">Rutinas completas</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-yellow-600">
                {Math.round(habits.reduce((sum, h) => sum + (h.agua || 0), 0) / habits.length) || 0}
              </p>
              <p className="text-xs text-gray-500 mt-1">Promedio agua/día</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}


