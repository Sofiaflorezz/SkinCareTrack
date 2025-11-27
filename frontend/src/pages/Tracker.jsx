import { useState, useEffect } from 'react';
import { useHabits } from '../hooks/useLocalStorage';
import { Save, CheckCircle } from 'lucide-react';

export default function Tracker() {
  const { habits, addHabit, updateHabit, getHabitByDate } = useHabits();
  const today = new Date().toISOString().split('T')[0];
  const existingHabit = getHabitByDate(today);
  
  const [formData, setFormData] = useState({
    agua: existingHabit?.agua || 0,
    exposicionSolar: existingHabit?.exposicionSolar || 0,
    protectorSolar: existingHabit?.protectorSolar || false,
    limpiador: existingHabit?.limpiador || false,
    crema: existingHabit?.crema || false,
    serum: existingHabit?.serum || false,
    exfoliante: existingHabit?.exfoliante || false,
  });
  
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    if (existingHabit) {
      setFormData({
        agua: existingHabit.agua || 0,
        exposicionSolar: existingHabit.exposicionSolar || 0,
        protectorSolar: existingHabit.protectorSolar || false,
        limpiador: existingHabit.limpiador || false,
        crema: existingHabit.crema || false,
        serum: existingHabit.serum || false,
        exfoliante: existingHabit.exfoliante || false,
      });
    }
  }, [existingHabit]);

  const handleSubmit = (e) => {
    e.preventDefault();
    
    const habitData = {
      ...formData,
      rutinaCompleta: formData.limpiador && formData.crema,
      date: today,
    };

    if (existingHabit) {
      updateHabit(existingHabit.id, habitData);
    } else {
      addHabit(habitData);
    }
    
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  const rutinaCompleta = formData.limpiador && formData.crema;

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-800 mb-1">
          Registro Diario
        </h2>
        <p className="text-gray-600">
          {new Date().toLocaleDateString('es-ES', { 
            weekday: 'long', 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric' 
          })}
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Hidratación */}
        <div className="bg-white/80 backdrop-blur-sm rounded-xl p-5 shadow-md border border-blue-100">
          <label className="block text-lg font-semibold text-gray-700 mb-3">
            💧 Hidratación
          </label>
          <div className="flex items-center space-x-4">
            <input
              type="range"
              min="0"
              max="12"
              value={formData.agua}
              onChange={(e) => setFormData({ ...formData, agua: parseInt(e.target.value) })}
              className="flex-1"
            />
            <div className="w-20 text-center">
              <span className="text-2xl font-bold text-blue-600">{formData.agua}</span>
              <p className="text-xs text-gray-500">vasos</p>
            </div>
          </div>
        </div>

        {/* Exposición Solar */}
        <div className="bg-white/80 backdrop-blur-sm rounded-xl p-5 shadow-md border border-blue-100">
          <label className="block text-lg font-semibold text-gray-700 mb-3">
            ☀️ Exposición Solar
          </label>
          <div className="flex items-center space-x-4">
            <input
              type="range"
              min="0"
              max="480"
              step="15"
              value={formData.exposicionSolar}
              onChange={(e) => setFormData({ ...formData, exposicionSolar: parseInt(e.target.value) })}
              className="flex-1"
            />
            <div className="w-24 text-center">
              <span className="text-2xl font-bold text-yellow-600">
                {Math.floor(formData.exposicionSolar / 60)}h {formData.exposicionSolar % 60}m
              </span>
            </div>
          </div>
        </div>

        {/* Protector Solar */}
        <div className="bg-white/80 backdrop-blur-sm rounded-xl p-5 shadow-md border border-blue-100">
          <label className="block text-lg font-semibold text-gray-700 mb-3">
            🛡️ Protector Solar
          </label>
          <div className="flex items-center space-x-4">
            <button
              type="button"
              onClick={() => setFormData({ ...formData, protectorSolar: true })}
              className={`flex-1 py-3 rounded-lg font-semibold transition-all ${
                formData.protectorSolar
                  ? 'bg-green-500 text-white shadow-lg'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              Sí
            </button>
            <button
              type="button"
              onClick={() => setFormData({ ...formData, protectorSolar: false })}
              className={`flex-1 py-3 rounded-lg font-semibold transition-all ${
                !formData.protectorSolar
                  ? 'bg-red-500 text-white shadow-lg'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              No
            </button>
          </div>
        </div>

        {/* Rutina de Productos */}
        <div className="bg-white/80 backdrop-blur-sm rounded-xl p-5 shadow-md border border-blue-100">
          <label className="block text-lg font-semibold text-gray-700 mb-3">
            🧴 Rutina de Productos
          </label>
          <div className="space-y-3">
            {[
              { key: 'limpiador', label: 'Limpiador', emoji: '🧼' },
              { key: 'crema', label: 'Crema Hidratante', emoji: '💧' },
              { key: 'serum', label: 'Sérum', emoji: '✨' },
              { key: 'exfoliante', label: 'Exfoliante', emoji: '🌿' },
            ].map((product) => (
              <label
                key={product.key}
                className="flex items-center p-3 rounded-lg border border-blue-100 hover:bg-blue-50 cursor-pointer transition-all"
              >
                <input
                  type="checkbox"
                  checked={formData[product.key]}
                  onChange={(e) =>
                    setFormData({ ...formData, [product.key]: e.target.checked })
                  }
                  className="w-5 h-5 text-blue-600 rounded focus:ring-blue-500"
                />
                <span className="ml-3 text-gray-700 font-medium">
                  {product.emoji} {product.label}
                </span>
              </label>
            ))}
          </div>
          {rutinaCompleta && (
            <div className="mt-3 p-3 bg-green-50 border border-green-200 rounded-lg">
              <p className="text-sm text-green-700 font-medium flex items-center">
                <CheckCircle className="mr-2" size={16} />
                Rutina básica completada
              </p>
            </div>
          )}
        </div>

        {/* Botón Guardar */}
        <button
          type="submit"
          className={`w-full py-4 rounded-lg font-semibold text-white transition-all shadow-lg ${
            saved
              ? 'bg-green-500'
              : 'bg-gradient-to-r from-blue-500 to-pink-500 hover:from-blue-600 hover:to-pink-600'
          } flex items-center justify-center space-x-2`}
        >
          {saved ? (
            <>
              <CheckCircle size={20} />
              <span>¡Guardado!</span>
            </>
          ) : (
            <>
              <Save size={20} />
              <span>Guardar Registro</span>
            </>
          )}
        </button>
      </form>
    </div>
  );
}


