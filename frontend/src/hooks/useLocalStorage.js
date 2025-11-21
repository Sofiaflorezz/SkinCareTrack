import { useState } from 'react';

/**
 * Hook personalizado para manejar LocalStorage
 * @param {string} key - Clave en LocalStorage
 * @param {any} initialValue - Valor inicial si no existe
 * @returns {[any, function]} - [valor, setValue]
 */
export function useLocalStorage(key, initialValue) {
  const [storedValue, setStoredValue] = useState(() => {
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch (error) {
      console.error(`Error leyendo ${key} de LocalStorage:`, error);
      return initialValue;
    }
  });

  const setValue = (value) => {
    try {
      const valueToStore = value instanceof Function ? value(storedValue) : value;
      setStoredValue(valueToStore);
      window.localStorage.setItem(key, JSON.stringify(valueToStore));
    } catch (error) {
      console.error(`Error guardando ${key} en LocalStorage:`, error);
    }
  };

  return [storedValue, setValue];
}

/**
 * Hook para obtener el usuario actual
 */
export function useUser() {
  const [user, setUser] = useLocalStorage('skincaretrack_user', null);
  return [user, setUser];
}

/**
 * Hook para manejar autenticación con email y contraseña
 */
export function useAuth() {
  const [users, setUsers] = useLocalStorage('skincaretrack_users', []);
  const [currentUser, setCurrentUser] = useLocalStorage('skincaretrack_user', null);
  const [error, setError] = useState(null);

  // Función para hashear contraseña (simulado - en producción usar bcrypt)
  const hashPassword = (password) => {
    // Simulación simple - en producción usar bcrypt
    return btoa(password);
  };

  // Función para verificar contraseña
  const verifyPassword = (password, hashedPassword) => {
    return btoa(password) === hashedPassword;
  };

  const register = async (userData) => {
    try {
      setError(null);
      
      // Verificar si el email ya existe
      const existingUser = users.find(u => u.email === userData.email);
      if (existingUser) {
        setError('El correo electrónico ya está registrado');
        return false;
      }

      // Crear nuevo usuario
      const newUser = {
        id: Date.now().toString(),
        email: userData.email,
        password: hashPassword(userData.password), // En producción, esto se haría en el backend
        nombre: userData.nombre,
        edad: userData.edad,
        tipoPiel: userData.tipoPiel,
        fechaRegistro: new Date().toISOString(),
      };

      // Guardar usuario en la lista de usuarios
      setUsers([...users, newUser]);
      
      // Iniciar sesión automáticamente
      const { password, ...userWithoutPassword } = newUser;
      setCurrentUser(userWithoutPassword);

      return true;
    } catch (err) {
      setError('Error al registrar usuario');
      return false;
    }
  };

  const login = async (email, password) => {
    try {
      setError(null);
      
      const user = users.find(u => u.email === email);
      
      if (!user) {
        setError('Correo o contraseña incorrectos');
        return false;
      }

      if (!verifyPassword(password, user.password)) {
        setError('Correo o contraseña incorrectos');
        return false;
      }

      // Iniciar sesión
      const { password: _, ...userWithoutPassword } = user;
      setCurrentUser(userWithoutPassword);

      return true;
    } catch (err) {
      setError('Error al iniciar sesión');
      return false;
    }
  };

  const logout = () => {
    setCurrentUser(null);
    setError(null);
  };

  return {
    currentUser,
    register,
    login,
    logout,
    error,
  };
}

/**
 * Hook para manejar los registros de hábitos
 */
export function useHabits() {
  // Obtener usuario actual directamente de LocalStorage para evitar dependencia circular
  const [currentUser] = useLocalStorage('skincaretrack_user', null);
  const [allHabits, setAllHabits] = useLocalStorage('skincaretrack_habits', {});
  
  // Obtener hábitos del usuario actual
  const userId = currentUser?.id;
  const habits = userId ? (allHabits[userId] || []) : [];
  
  const updateHabitsForUser = (newHabits) => {
    if (!userId) return;
    setAllHabits({
      ...allHabits,
      [userId]: newHabits,
    });
  };
  
  const addHabit = (habit) => {
    if (!userId) return null;
    
    const newHabit = {
      id: Date.now().toString(),
      userId: userId,
      date: new Date().toISOString().split('T')[0],
      ...habit,
      createdAt: new Date().toISOString(),
    };
    const updatedHabits = [...habits, newHabit];
    updateHabitsForUser(updatedHabits);
    return newHabit;
  };

  const updateHabit = (id, updates) => {
    if (!userId) return;
    const updatedHabits = habits.map(habit => 
      habit.id === id ? { ...habit, ...updates } : habit
    );
    updateHabitsForUser(updatedHabits);
  };

  const deleteHabit = (id) => {
    if (!userId) return;
    const updatedHabits = habits.filter(habit => habit.id !== id);
    updateHabitsForUser(updatedHabits);
  };

  const getHabitByDate = (date) => {
    return habits.find(habit => habit.date === date);
  };

  const getHabitsByDateRange = (startDate, endDate) => {
    return habits.filter(habit => 
      habit.date >= startDate && habit.date <= endDate
    );
  };

  return {
    habits,
    addHabit,
    updateHabit,
    deleteHabit,
    getHabitByDate,
    getHabitsByDateRange,
  };
}
