import { useAuth, useHabits } from '../hooks/useLocalStorage';
import { Droplet, Sun, Shield, CheckCircle, AlertCircle } from 'lucide-react';

export default function Dashboard() {
  const { currentUser: user } = useAuth();
  const { habits, getHabitByDate } = useHabits();
  const today = new Date().toISOString().split('T')[0];
  const todayHabit = getHabitByDate(today);

  // Calcular estadísticas de la última semana
  const last7Days = Array.from({ length: 7 }, (_, i) => {
    const date = new Date();
    date.setDate(date.getDate() - i);
    return date.toISOString().split('T')[0];
  }).reverse();

  const weekHabits = last7Days.map(date => getHabitByDate(date)).filter(Boolean);
  
  const avgWater = weekHabits.length > 0
    ? Math.round(weekHabits.reduce((sum, h) => sum + (h.agua || 0), 0) / weekHabits.length)
    : 0;
  
  const avgSun = weekHabits.length > 0
    ? Math.round(weekHabits.reduce((sum, h) => sum + (h.exposicionSolar || 0), 0) / weekHabits.length)
    : 0;
  
  const sunscreenDays = weekHabits.filter(h => h.protectorSolar).length;
  const routineDays = weekHabits.filter(h => h.rutinaCompleta).length;

  // Alertas
  const alerts = [];
  if (todayHabit) {
    if (todayHabit.agua < 6) {
      alerts.push({ type: 'warning', message: 'Has tomado poca agua hoy. Intenta beber más.' });
    }
    if (todayHabit.exposicionSolar > 60 && !todayHabit.protectorSolar) {
      alerts.push({ type: 'danger', message: 'Te expusiste al sol sin protector solar. ¡Recuerda usarlo siempre!' });
    }
    if (!todayHabit.rutinaCompleta) {
      alerts.push({ type: 'info', message: 'No has completado tu rutina de cuidado hoy.' });
    }
  } else {
    alerts.push({ type: 'info', message: '¡Registra tus hábitos de hoy para comenzar a trackear!' });
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
      {/* Saludo */}
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-800 mb-1">
          ¡Hola, {user?.nombre}! 👋
        </h2>
        <p className="text-gray-600">
          Aquí está el resumen de tu cuidado de la piel
        </p>
      </div>

      {/* Alertas */}
      {alerts.length > 0 && (
        <div className="mb-6 space-y-2">
          {alerts.map((alert, idx) => (
            <div
              key={idx}
              className={`p-4 rounded-lg border-l-4 ${
                alert.type === 'danger'
                  ? 'bg-red-50 border-red-400 text-red-800'
                  : alert.type === 'warning'
                  ? 'bg-yellow-50 border-yellow-400 text-yellow-800'
                  : 'bg-blue-50 border-blue-400 text-blue-800'
              }`}
            >
              <div className="flex items-start">
                <AlertCircle className="mr-2 mt-0.5" size={20} />
                <p className="text-sm font-medium">{alert.message}</p>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Tarjetas de Resumen */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
        <div className="bg-white/80 backdrop-blur-sm rounded-xl p-5 shadow-md border border-blue-100">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center">
              <div className="bg-blue-100 p-2 rounded-lg">
                <Droplet className="text-blue-600" size={24} />
              </div>
              <h3 className="ml-3 font-semibold text-gray-700">Hidratación</h3>
            </div>
          </div>
          <p className="text-3xl font-bold text-blue-600 mb-1">
            {todayHabit?.agua || 0}
          </p>
          <p className="text-sm text-gray-500">vasos hoy</p>
          <p className="text-xs text-gray-400 mt-2">
            Promedio semanal: {avgWater} vasos
          </p>
        </div>

        <div className="bg-white/80 backdrop-blur-sm rounded-xl p-5 shadow-md border border-blue-100">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center">
              <div className="bg-yellow-100 p-2 rounded-lg">
                <Sun className="text-yellow-600" size={24} />
              </div>
              <h3 className="ml-3 font-semibold text-gray-700">Exposición Solar</h3>
            </div>
          </div>
          <p className="text-3xl font-bold text-yellow-600 mb-1">
            {todayHabit?.exposicionSolar || 0}
          </p>
          <p className="text-sm text-gray-500">minutos hoy</p>
          <p className="text-xs text-gray-400 mt-2">
            Promedio semanal: {avgSun} min
          </p>
        </div>

        <div className="bg-white/80 backdrop-blur-sm rounded-xl p-5 shadow-md border border-blue-100">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center">
              <div className="bg-orange-100 p-2 rounded-lg">
                <Shield className="text-orange-600" size={24} />
              </div>
              <h3 className="ml-3 font-semibold text-gray-700">Protector Solar</h3>
            </div>
          </div>
          <p className="text-3xl font-bold text-orange-600 mb-1">
            {sunscreenDays}
          </p>
          <p className="text-sm text-gray-500">días esta semana</p>
          <p className="text-xs text-gray-400 mt-2">
            {todayHabit?.protectorSolar ? '✅ Usado hoy' : '❌ No usado hoy'}
          </p>
        </div>

        <div className="bg-white/80 backdrop-blur-sm rounded-xl p-5 shadow-md border border-blue-100">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center">
              <div className="bg-green-100 p-2 rounded-lg">
                <CheckCircle className="text-green-600" size={24} />
              </div>
              <h3 className="ml-3 font-semibold text-gray-700">Rutina Completa</h3>
            </div>
          </div>
          <p className="text-3xl font-bold text-green-600 mb-1">
            {routineDays}
          </p>
          <p className="text-sm text-gray-500">días esta semana</p>
          <p className="text-xs text-gray-400 mt-2">
            {todayHabit?.rutinaCompleta ? '✅ Completada hoy' : '❌ Pendiente hoy'}
          </p>
        </div>
      </div>

      {/* Información del Usuario */}
      <div className="bg-white/80 backdrop-blur-sm rounded-xl p-5 shadow-md border border-blue-100">
        <h3 className="font-semibold text-gray-700 mb-3">Tu Perfil</h3>
        <div className="space-y-2 text-sm">
          <p className="text-gray-600">
            <span className="font-medium">Tipo de piel:</span>{' '}
            <span className="capitalize">{user?.tipoPiel}</span>
          </p>
          <p className="text-gray-600">
            <span className="font-medium">Edad:</span> {user?.edad} años
          </p>
        </div>
      </div>
    </div>
  );
}
