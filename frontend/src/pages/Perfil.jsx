import { useState } from 'react';
import { useAuth } from '../hooks/useLocalStorage';
import { useNavigate } from 'react-router-dom';
import { User, Edit2, LogOut, Save } from 'lucide-react';

export default function Perfil() {
  const { currentUser: user, logout: authLogout } = useAuth();
  const navigate = useNavigate();
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    nombre: user?.nombre || '',
    edad: user?.edad || '',
    tipoPiel: user?.tipoPiel || '',
  });

  const tiposPiel = [
    { value: 'seca', label: 'Seca' },
    { value: 'grasa', label: 'Grasa' },
    { value: 'mixta', label: 'Mixta' },
    { value: 'sensible', label: 'Sensible' },
    { value: 'normal', label: 'Normal' },
  ];

  const handleSave = () => {
    // Actualizar usuario en LocalStorage
    const users = JSON.parse(localStorage.getItem('skincaretrack_users') || '[]');
    const updatedUsers = users.map(u => 
      u.id === user.id 
        ? { ...u, nombre: formData.nombre.trim(), edad: parseInt(formData.edad), tipoPiel: formData.tipoPiel }
        : u
    );
    localStorage.setItem('skincaretrack_users', JSON.stringify(updatedUsers));
    
    // Actualizar usuario actual
    const updatedUser = {
      ...user,
      nombre: formData.nombre.trim(),
      edad: parseInt(formData.edad),
      tipoPiel: formData.tipoPiel,
    };
    localStorage.setItem('skincaretrack_user', JSON.stringify(updatedUser));
    
    setIsEditing(false);
    window.location.reload(); // Recargar para actualizar el estado
  };

  const handleLogout = () => {
    if (window.confirm('¿Estás seguro de que quieres cerrar sesión?')) {
      authLogout();
      navigate('/login');
    }
  };

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-800 mb-1">
          Mi Perfil
        </h2>
        <p className="text-gray-600">
          Gestiona tu información personal
        </p>
      </div>

      <div className="bg-white/80 backdrop-blur-sm rounded-xl p-6 shadow-md border border-blue-100">
        {/* Avatar/Icono */}
        <div className="flex justify-center mb-6">
          <div className="w-24 h-24 bg-gradient-to-br from-blue-400 to-pink-400 rounded-full flex items-center justify-center">
            <User className="text-white" size={48} />
          </div>
        </div>

        {/* Información del Usuario */}
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Nombre
            </label>
            {isEditing ? (
              <input
                type="text"
                value={formData.nombre}
                onChange={(e) => setFormData({ ...formData, nombre: e.target.value })}
                className="w-full px-4 py-2 rounded-lg border border-blue-200 focus:outline-none focus:ring-2 focus:ring-blue-400"
              />
            ) : (
              <p className="px-4 py-2 bg-gray-50 rounded-lg text-gray-800">
                {user?.nombre}
              </p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Edad
            </label>
            {isEditing ? (
              <input
                type="number"
                min="1"
                max="120"
                value={formData.edad}
                onChange={(e) => setFormData({ ...formData, edad: e.target.value })}
                className="w-full px-4 py-2 rounded-lg border border-blue-200 focus:outline-none focus:ring-2 focus:ring-blue-400"
              />
            ) : (
              <p className="px-4 py-2 bg-gray-50 rounded-lg text-gray-800">
                {user?.edad} años
              </p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Tipo de Piel
            </label>
            {isEditing ? (
              <select
                value={formData.tipoPiel}
                onChange={(e) => setFormData({ ...formData, tipoPiel: e.target.value })}
                className="w-full px-4 py-2 rounded-lg border border-blue-200 focus:outline-none focus:ring-2 focus:ring-blue-400 bg-white"
              >
                {tiposPiel.map((tipo) => (
                  <option key={tipo.value} value={tipo.value}>
                    {tipo.label}
                  </option>
                ))}
              </select>
            ) : (
              <p className="px-4 py-2 bg-gray-50 rounded-lg text-gray-800 capitalize">
                {user?.tipoPiel}
              </p>
            )}
          </div>

          {/* Fecha de Registro */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Miembro desde
            </label>
            <p className="px-4 py-2 bg-gray-50 rounded-lg text-gray-800">
              {user?.fechaRegistro
                ? new Date(user.fechaRegistro).toLocaleDateString('es-ES', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                  })
                : 'N/A'}
            </p>
          </div>
        </div>

        {/* Botones de Acción */}
        <div className="mt-6 space-y-3">
          {isEditing ? (
            <button
              onClick={handleSave}
              className="w-full bg-gradient-to-r from-blue-500 to-pink-500 text-white py-3 rounded-lg font-semibold hover:from-blue-600 hover:to-pink-600 transition-all shadow-lg flex items-center justify-center space-x-2"
            >
              <Save size={20} />
              <span>Guardar Cambios</span>
            </button>
          ) : (
            <button
              onClick={() => setIsEditing(true)}
              className="w-full bg-blue-500 text-white py-3 rounded-lg font-semibold hover:bg-blue-600 transition-all shadow-lg flex items-center justify-center space-x-2"
            >
              <Edit2 size={20} />
              <span>Editar Perfil</span>
            </button>
          )}

          {isEditing && (
            <button
              onClick={() => {
                setIsEditing(false);
                setFormData({
                  nombre: user?.nombre || '',
                  edad: user?.edad || '',
                  tipoPiel: user?.tipoPiel || '',
                });
              }}
              className="w-full bg-gray-200 text-gray-700 py-3 rounded-lg font-semibold hover:bg-gray-300 transition-all"
            >
              Cancelar
            </button>
          )}

          <button
            onClick={handleLogout}
            className="w-full bg-red-500 text-white py-3 rounded-lg font-semibold hover:bg-red-600 transition-all shadow-lg flex items-center justify-center space-x-2"
          >
            <LogOut size={20} />
            <span>Cerrar Sesión</span>
          </button>
        </div>
      </div>
    </div>
  );
}
