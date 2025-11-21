import React, { useState } from 'react';

const Login = () => {
  const [isSignUp, setIsSignUp] = useState(false);
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    name: '',
    confirmPassword: ''
  });
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
    // Clear error when user types
    if (errors[e.target.name]) {
      setErrors({ ...errors, [e.target.name]: '' });
    }
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.email.includes('@')) {
      newErrors.email = 'Email invalide';
    }
    if (formData.password.length < 6) {
      newErrors.password = 'Le mot de passe doit contenir au moins 6 caractères';
    }
    if (isSignUp && !formData.name.trim()) {
      newErrors.name = 'Le nom est requis';
    }
    if (isSignUp && formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Les mots de passe ne correspondent pas';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateForm()) {
      console.log('Form submitted:', formData);
      // Logique d'authentification ici
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden">
      {/* Background avec overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1574267432644-f02b77a60c90?q=80&w=2000"
          alt="background"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/80"></div>
      </div>

      {/* Logo */}
      <div className="absolute top-8 left-8 z-20">
        <h1 className="text-4xl font-bold bg-gradient-to-r from-red-600 to-red-400 bg-clip-text text-transparent">
          STREAMFLIX
        </h1>
      </div>

      {/* Login Box */}
      <div className="relative z-10 w-full max-w-md mx-4">
        <div className="bg-black/85 backdrop-blur-lg rounded-2xl p-8 sm:p-12 shadow-2xl">
          <h2 className="text-3xl font-bold text-white mb-8">
            {isSignUp ? "S'inscrire" : "Se connecter"}
          </h2>

          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Name Field - Only for Sign Up */}
            {isSignUp && (
              <div>
                <input
                  type="text"
                  name="name"
                  placeholder="Nom complet"
                  value={formData.name}
                  onChange={handleChange}
                  className={`w-full px-4 py-4 bg-zinc-800/90 border ${
                    errors.name ? 'border-orange-500' : 'border-gray-600'
                  } rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-red-600 focus:border-transparent transition duration-200`}
                />
                {errors.name && (
                  <p className="mt-1 text-sm text-orange-500">{errors.name}</p>
                )}
              </div>
            )}

            {/* Email Field */}
            <div>
              <input
                type="email"
                name="email"
                placeholder="Email"
                value={formData.email}
                onChange={handleChange}
                className={`w-full px-4 py-4 bg-zinc-800/90 border ${
                  errors.email ? 'border-orange-500' : 'border-gray-600'
                } rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-red-600 focus:border-transparent transition duration-200`}
              />
              {errors.email && (
                <p className="mt-1 text-sm text-orange-500">{errors.email}</p>
              )}
            </div>

            {/* Password Field */}
            <div>
              <input
                type="password"
                name="password"
                placeholder="Mot de passe"
                value={formData.password}
                onChange={handleChange}
                className={`w-full px-4 py-4 bg-zinc-800/90 border ${
                  errors.password ? 'border-orange-500' : 'border-gray-600'
                } rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-red-600 focus:border-transparent transition duration-200`}
              />
              {errors.password && (
                <p className="mt-1 text-sm text-orange-500">{errors.password}</p>
              )}
            </div>

            {/* Confirm Password - Only for Sign Up */}
            {isSignUp && (
              <div>
                <input
                  type="password"
                  name="confirmPassword"
                  placeholder="Confirmer le mot de passe"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  className={`w-full px-4 py-4 bg-zinc-800/90 border ${
                    errors.confirmPassword ? 'border-orange-500' : 'border-gray-600'
                  } rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-red-600 focus:border-transparent transition duration-200`}
                />
                {errors.confirmPassword && (
                  <p className="mt-1 text-sm text-orange-500">{errors.confirmPassword}</p>
                )}
              </div>
            )}

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full py-4 bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white font-semibold rounded-lg transform hover:scale-[1.02] transition duration-300 shadow-lg hover:shadow-red-500/50"
            >
              {isSignUp ? "S'inscrire" : "Se connecter"}
            </button>

            {/* Remember Me & Forgot Password */}
            {!isSignUp && (
              <div className="flex items-center justify-between text-sm">
                <label className="flex items-center gap-2 text-gray-400 cursor-pointer hover:text-gray-300">
                  <input
                    type="checkbox"
                    className="w-4 h-4 rounded border-gray-600 bg-zinc-800 text-red-600 focus:ring-2 focus:ring-red-600"
                  />
                  <span>Se souvenir de moi</span>
                </label>
                <a href="#" className="text-gray-400 hover:text-white transition">
                  Mot de passe oublié ?
                </a>
              </div>
            )}
          </form>

          {/* Divider */}
          <div className="relative my-8">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-700"></div>
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-4 text-gray-500 bg-transparent">OU</span>
            </div>
          </div>

          {/* Social Login */}
          <div className="space-y-3">
            <button className="w-full flex items-center justify-center gap-3 py-3 px-4 border border-gray-600 rounded-lg text-white hover:bg-white/10 transition duration-200">
              <svg className="w-5 h-5" viewBox="0 0 24 24">
                <path
                  fill="currentColor"
                  d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                />
                <path
                  fill="currentColor"
                  d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                />
                <path
                  fill="currentColor"
                  d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                />
                <path
                  fill="currentColor"
                  d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                />
              </svg>
              Continuer avec Google
            </button>

            <button className="w-full flex items-center justify-center gap-3 py-3 px-4 border border-gray-600 rounded-lg text-white hover:bg-white/10 transition duration-200">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
              </svg>
              Continuer avec Facebook
            </button>
          </div>

          {/* Toggle Form */}
          <div className="mt-8 text-center text-gray-400 text-sm">
            <p>
              {isSignUp ? "Déjà membre ? " : "Nouveau sur StreamFlix ? "}
              <button
                onClick={() => setIsSignUp(!isSignUp)}
                className="text-white font-semibold hover:text-red-500 transition"
              >
                {isSignUp ? "Se connecter" : "S'inscrire maintenant"}
              </button>
            </p>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-6 text-center text-gray-500 text-xs">
          <p>Ce site est protégé par reCAPTCHA</p>
        </div>
      </div>
    </div>
  );
};

export default Login;
