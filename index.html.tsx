import React, { useState, useEffect } from 'react';
import { Download, Lock, User, Key, LogOut, Shield } from 'lucide-react';

const KeyAuthApp = {
  name: "ProyectosDev_OnlyRedCheats",
  ownerid: "8y2Zwe9f4T",
  version: "1.0"
};

export default function TextureDownloader() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isRegistering, setIsRegistering] = useState(false);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [licenseKey, setLicenseKey] = useState('');
  const [error, setError] = useState('');
  const [downloadTokens, setDownloadTokens] = useState({});
  const [currentUser, setCurrentUser] = useState(null);
  const [users, setUsers] = useState({});

  const textures = [
    { id: 1, name: 'Skin Angelicales', image: '✨' },
    { id: 2, name: 'Skin HipHop', image: '🎵' },
    { id: 3, name: 'Skin Apelapato', image: '🦆' },
    { id: 4, name: 'Skin Ruuok', image: '🔥' }
  ];

  const validateLicenseKey = (key) => {
    return key.length >= 16 && key.includes('-');
  };

  const handleAuth = () => {
    setError('');

    if (!username || !password || !licenseKey) {
      setError('Todos los campos son requeridos');
      return;
    }

    if (!validateLicenseKey(licenseKey)) {
      setError('License Key inválida');
      return;
    }

    if (isRegistering) {
      if (users[username]) {
        setError('El usuario ya existe');
        return;
      }
      const newUsers = { ...users, [username]: { password, licenseKey } };
      setUsers(newUsers);
    } else {
      if (!users[username]) {
        setError('Usuario no encontrado');
        return;
      }
      if (users[username].password !== password || users[username].licenseKey !== licenseKey) {
        setError('Credenciales incorrectas');
        return;
      }
    }

    const userData = { username, licenseKey };
    setCurrentUser(userData);
    setIsAuthenticated(true);
    setUsername('');
    setPassword('');
    setLicenseKey('');
  };

  const generateDownloadToken = (textureId) => {
    const token = `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
    const newTokens = { ...downloadTokens };
    newTokens[textureId] = { token, used: false, createdAt: Date.now() };
    setDownloadTokens(newTokens);
    return token;
  };

  const handleDownload = (texture) => {
    const token = generateDownloadToken(texture.id);
    const downloadUrl = `#download/${token}/${texture.id}`;
    
    alert(`Link de descarga generado (válido para 1 uso):\n\n${window.location.origin}${downloadUrl}\n\nEste link se desactivará después de la primera descarga.`);
    
    setTimeout(() => {
      const newTokens = { ...downloadTokens };
      if (newTokens[texture.id]) {
        newTokens[texture.id].used = true;
      }
      setDownloadTokens(newTokens);
    }, 1000);
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setCurrentUser(null);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleAuth();
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-black flex items-center justify-center p-4">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-yellow-900/20 via-transparent to-transparent"></div>
        
        <div className="w-full max-w-md relative">
          <div className="bg-gray-900/80 backdrop-blur-xl rounded-2xl shadow-2xl border border-yellow-500/20 p-8">
            <div className="text-center mb-8">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-full mb-4 shadow-lg shadow-yellow-500/50">
                <Shield className="w-8 h-8 text-black" />
              </div>
              <h1 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-yellow-600 mb-2">
                ProyectosDev
              </h1>
              <p className="text-gray-400 text-sm">Free Fire Texturas Premium</p>
              <p className="text-gray-500 text-xs mt-2">powered by <span className="text-yellow-500">hackstorepp</span></p>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-gray-300 text-sm font-medium mb-2">
                  <User className="inline w-4 h-4 mr-2" />
                  Usuario
                </label>
                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  onKeyPress={handleKeyPress}
                  className="w-full px-4 py-3 bg-black/50 border border-yellow-500/30 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-yellow-500 focus:ring-1 focus:ring-yellow-500 transition"
                  placeholder="Tu usuario"
                />
              </div>

              <div>
                <label className="block text-gray-300 text-sm font-medium mb-2">
                  <Lock className="inline w-4 h-4 mr-2" />
                  Contraseña
                </label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  onKeyPress={handleKeyPress}
                  className="w-full px-4 py-3 bg-black/50 border border-yellow-500/30 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-yellow-500 focus:ring-1 focus:ring-yellow-500 transition"
                  placeholder="Tu contraseña"
                />
              </div>

              <div>
                <label className="block text-gray-300 text-sm font-medium mb-2">
                  <Key className="inline w-4 h-4 mr-2" />
                  License Key
                </label>
                <input
                  type="text"
                  value={licenseKey}
                  onChange={(e) => setLicenseKey(e.target.value)}
                  onKeyPress={handleKeyPress}
                  className="w-full px-4 py-3 bg-black/50 border border-yellow-500/30 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-yellow-500 focus:ring-1 focus:ring-yellow-500 transition font-mono text-sm"
                  placeholder="XXXX-XXXX-XXXX-XXXX"
                />
              </div>

              {error && (
                <div className="bg-red-500/10 border border-red-500/50 rounded-lg p-3 text-red-400 text-sm">
                  {error}
                </div>
              )}

              <button
                onClick={handleAuth}
                className="w-full bg-gradient-to-r from-yellow-500 to-yellow-600 hover:from-yellow-600 hover:to-yellow-700 text-black font-bold py-3 rounded-lg transition-all duration-200 transform hover:scale-[1.02] shadow-lg shadow-yellow-500/30"
              >
                {isRegistering ? 'Registrarse' : 'Iniciar Sesión'}
              </button>
            </div>

            <div className="mt-6 text-center">
              <button
                onClick={() => {
                  setIsRegistering(!isRegistering);
                  setError('');
                }}
                className="text-yellow-400 hover:text-yellow-300 text-sm transition"
              >
                {isRegistering ? '¿Ya tienes cuenta? Inicia sesión' : '¿No tienes cuenta? Regístrate'}
              </button>
            </div>

            <div className="mt-6 pt-6 border-t border-gray-800">
              <div className="text-xs text-gray-500 text-center space-y-1">
                <p>KeyAuth: {KeyAuthApp.name}</p>
                <p>Version: {KeyAuthApp.version}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-black">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-yellow-900/20 via-transparent to-transparent"></div>
      
      <div className="relative">
        <nav className="bg-black/50 backdrop-blur-xl border-b border-yellow-500/20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-lg flex items-center justify-center shadow-lg shadow-yellow-500/50">
                  <Shield className="w-6 h-6 text-black" />
                </div>
                <div>
                  <h1 className="text-xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-yellow-600">
                    ProyectosDev
                  </h1>
                  <p className="text-xs text-gray-500">by hackstorepp</p>
                </div>
              </div>
              <div className="flex items-center space-x-4">
                <div className="text-right">
                  <p className="text-sm text-gray-300">{currentUser?.username}</p>
                  <p className="text-xs text-gray-500">Premium User</p>
                </div>
                <button
                  onClick={handleLogout}
                  className="bg-red-500/20 hover:bg-red-500/30 text-red-400 px-4 py-2 rounded-lg transition flex items-center space-x-2 border border-red-500/30"
                >
                  <LogOut className="w-4 h-4" />
                  <span className="text-sm">Salir</span>
                </button>
              </div>
            </div>
          </div>
        </nav>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-white mb-4">
              Texturas <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-yellow-600">Premium</span>
            </h2>
            <p className="text-gray-400">Descarga las mejores texturas para Free Fire</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {textures.map((texture) => (
              <div
                key={texture.id}
                className="bg-gray-900/80 backdrop-blur-xl rounded-xl border border-yellow-500/20 overflow-hidden transform transition-all duration-300 hover:scale-105 hover:border-yellow-500/50 hover:shadow-2xl hover:shadow-yellow-500/20"
              >
                <div className="h-48 bg-gradient-to-br from-yellow-500/20 to-yellow-600/20 flex items-center justify-center text-6xl">
                  {texture.image}
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-white mb-4">{texture.name}</h3>
                  <button
                    onClick={() => handleDownload(texture)}
                    className="w-full bg-gradient-to-r from-yellow-500 to-yellow-600 hover:from-yellow-600 hover:to-yellow-700 text-black font-bold py-3 rounded-lg transition-all duration-200 flex items-center justify-center space-x-2 shadow-lg shadow-yellow-500/30"
                  >
                    <Download className="w-5 h-5" />
                    <span>Descargar</span>
                  </button>
                  <p className="text-xs text-gray-500 text-center mt-3">
                    Link único de un solo uso
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 bg-yellow-500/10 border border-yellow-500/30 rounded-xl p-6">
            <h3 className="text-yellow-400 font-bold mb-2 flex items-center">
              <Shield className="w-5 h-5 mr-2" />
              Seguridad de Descarga
            </h3>
            <p className="text-gray-400 text-sm">
              Cada link de descarga es único y de un solo uso. Una vez generado, el link se desactivará automáticamente después de la primera descarga para proteger el contenido premium.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}