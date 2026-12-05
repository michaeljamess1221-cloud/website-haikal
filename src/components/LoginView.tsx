import {FormEvent, useState} from 'react';
import {
  AlertCircle,
  ArrowLeft,
  CheckCircle2,
  Eye,
  EyeOff,
  KeyRound,
} from 'lucide-react';
import {ShoeLogo} from './ShoeLogo';

interface LoginViewProps {
  onLoginSuccess: (username: string) => void;
}

type SocialProvider = 'Google' | 'Facebook' | 'Twitter';
type ViewMode =
  | 'login'
  | 'social'
  | 'forgot-request'
  | 'forgot-reset';

const CREDENTIALS_STORAGE_KEY = 'toko_sepatu_james_credentials';

function loadStoredCredentials(): Record<string, string> {
  try {
    const raw = localStorage.getItem(CREDENTIALS_STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch {
    // Ignore storage read errors
  }
  return {};
}

function saveStoredCredential(username: string, password: string) {
  try {
    const current = loadStoredCredentials();
    current[username.toLowerCase()] = password;
    localStorage.setItem(CREDENTIALS_STORAGE_KEY, JSON.stringify(current));
  } catch {
    // Ignore storage write errors
  }
}

function GoogleIcon() {
  return (
    <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="#4285F4"
        d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z"
      />
      <path
        fill="#FBBC05"
        d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z"
      />
      <path
        fill="#EA4335"
        d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z"
      />
    </svg>
  );
}

function FacebookIcon() {
  return (
    <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="#1877F2"
        d="M24 12.073C24 5.405 18.627 0 12 0S0 5.405 0 12.073c0 6.026 4.388 11.022 10.125 11.927v-8.437H7.078v-3.49h3.047V9.41c0-3.025 1.792-4.697 4.533-4.697 1.312 0 2.686.236 2.686.236v2.97h-1.514c-1.491 0-1.956.93-1.956 1.886v2.267h3.328l-.532 3.49h-2.796V24C19.612 23.095 24 18.1 24 12.073Z"
      />
    </svg>
  );
}

function TwitterIcon() {
  return (
    <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="#1DA1F2"
        d="M23.953 4.57a10 10 0 0 1-2.825.775 4.958 4.958 0 0 0 2.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 0 0-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 0 0-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 0 1-2.228-.616v.06a4.923 4.923 0 0 0 3.946 4.827 4.996 4.996 0 0 1-2.212.085 4.936 4.936 0 0 0 4.604 3.417 9.867 9.867 0 0 1-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 0 0 7.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0 0 24 4.59Z"
      />
    </svg>
  );
}

export function LoginView({onLoginSuccess}: LoginViewProps) {
  const [viewMode, setViewMode] = useState<ViewMode>('login');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  // Social login state
  const [activeProvider, setActiveProvider] =
    useState<SocialProvider>('Google');
  const [socialIdentifier, setSocialIdentifier] = useState('');

  // Forgot password state
  const [resetTarget, setResetTarget] = useState('');
  const [generatedCode, setGeneratedCode] = useState('');
  const [verificationCode, setVerificationCode] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmNewPassword, setConfirmNewPassword] = useState('');
  const [showNewPassword, setShowNewPassword] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSuccessMessage('');

    const trimmedUsername = username.trim();
    const trimmedPassword = password.trim();

    if (!trimmedUsername && !trimmedPassword) {
      setErrorMessage('Username dan Password tidak boleh kosong.');
      return;
    }

    if (!trimmedUsername) {
      setErrorMessage('Kolom Username wajib diisi terlebih dahulu.');
      return;
    }

    if (!trimmedPassword) {
      setErrorMessage('Kolom Password wajib diisi terlebih dahulu.');
      return;
    }

    if (trimmedUsername.length < 3) {
      setErrorMessage('Username minimal terdiri dari 3 karakter.');
      return;
    }

    if (trimmedPassword.length < 4) {
      setErrorMessage('Password minimal terdiri dari 4 karakter.');
      return;
    }

    const stored = loadStoredCredentials();
    const existingPass = stored[trimmedUsername.toLowerCase()];
    if (existingPass && existingPass !== trimmedPassword) {
      setErrorMessage(
        'Password tidak sesuai. Silakan coba lagi atau gunakan fitur Lupa password.',
      );
      return;
    }

    if (!existingPass) {
      saveStoredCredential(trimmedUsername, trimmedPassword);
    }

    setErrorMessage('');
    onLoginSuccess(trimmedUsername);
  };

  const handleOpenSocial = (provider: SocialProvider) => {
    setActiveProvider(provider);
    setSocialIdentifier('');
    setErrorMessage('');
    setSuccessMessage('');
    setViewMode('social');
  };

  const handleSubmitSocial = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmed = socialIdentifier.trim();

    if (!trimmed) {
      setErrorMessage(
        activeProvider === 'Twitter'
          ? 'Masukkan username atau email Twitter Anda.'
          : `Masukkan email atau nama akun ${activeProvider} Anda.`,
      );
      return;
    }

    if (activeProvider === 'Google' && !trimmed.includes('@')) {
      setErrorMessage('Masukkan alamat email Google yang valid (contoh: nama@gmail.com).');
      return;
    }

    if (trimmed.length < 3) {
      setErrorMessage('Identitas akun minimal terdiri dari 3 karakter.');
      return;
    }

    setErrorMessage('');
    onLoginSuccess(trimmed);
  };

  const handleOpenForgot = () => {
    setResetTarget(username.trim());
    setVerificationCode('');
    setNewPassword('');
    setConfirmNewPassword('');
    setErrorMessage('');
    setSuccessMessage('');
    setViewMode('forgot-request');
  };

  const handleRequestResetCode = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmedTarget = resetTarget.trim();

    if (!trimmedTarget) {
      setErrorMessage('Masukkan Username atau Email akun Anda terlebih dahulu.');
      return;
    }

    if (trimmedTarget.length < 3) {
      setErrorMessage('Username atau Email minimal terdiri dari 3 karakter.');
      return;
    }

    const code = String(Math.floor(100000 + Math.random() * 900000));
    setGeneratedCode(code);
    setVerificationCode('');
    setNewPassword('');
    setConfirmNewPassword('');
    setErrorMessage('');
    setViewMode('forgot-reset');
  };

  const handleConfirmResetPassword = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!verificationCode.trim()) {
      setErrorMessage('Masukkan kode verifikasi 6 digit terlebih dahulu.');
      return;
    }

    if (verificationCode.trim() !== generatedCode) {
      setErrorMessage('Kode verifikasi tidak cocok. Periksa kembali kode Anda.');
      return;
    }

    if (newPassword.trim().length < 4) {
      setErrorMessage('Password baru minimal terdiri dari 4 karakter.');
      return;
    }

    if (newPassword.trim() !== confirmNewPassword.trim()) {
      setErrorMessage('Konfirmasi password baru tidak sama.');
      return;
    }

    const cleanUser = resetTarget.trim();
    saveStoredCredential(cleanUser, newPassword.trim());

    setUsername(cleanUser);
    setPassword('');
    setErrorMessage('');
    setSuccessMessage(
      `Password untuk akun "${cleanUser}" berhasil diperbarui. Silakan login dengan password baru Anda.`,
    );
    setViewMode('login');
  };

  const handleBackToLogin = () => {
    setErrorMessage('');
    setViewMode('login');
  };

  return (
    <main className="min-h-screen w-full bg-[#f9fafb] flex items-center justify-center px-4 py-10 page-enter">
      <div className="w-full max-w-md bg-white border border-neutral-200 rounded-lg p-8 sm:p-10 shadow-xs">
        {/* Brand Header */}
        <div className="flex flex-col items-center text-center mb-7">
          <ShoeLogo className="w-16 h-11 text-neutral-950 mb-4" />
          <h1 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-neutral-950 leading-tight max-w-[240px]">
            TOKO SEPATU JAMES
          </h1>
        </div>

        {/* Mode 1: Main Login */}
        {viewMode === 'login' && (
          <>
            {successMessage && (
              <div
                role="status"
                className="mb-4 flex items-start gap-2.5 p-3 text-xs sm:text-sm text-neutral-900 bg-neutral-100 border border-neutral-300 rounded-lg"
              >
                <CheckCircle2
                  className="w-4 h-4 shrink-0 mt-0.5 text-neutral-950"
                  aria-hidden="true"
                />
                <span>{successMessage}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              <div>
                <label htmlFor="login-username" className="sr-only">
                  Username
                </label>
                <input
                  id="login-username"
                  type="text"
                  value={username}
                  onChange={(e) => {
                    setUsername(e.target.value);
                    if (errorMessage) setErrorMessage('');
                  }}
                  placeholder="Username"
                  autoComplete="username"
                  className="w-full px-4 py-3 text-sm text-neutral-950 placeholder:text-neutral-400 bg-white border border-neutral-300 rounded-lg transition-colors focus:outline-none focus:border-neutral-950 focus:ring-1 focus:ring-neutral-950"
                />
              </div>

              <div>
                <div className="relative">
                  <label htmlFor="login-password" className="sr-only">
                    Password
                  </label>
                  <input
                    id="login-password"
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => {
                      setPassword(e.target.value);
                      if (errorMessage) setErrorMessage('');
                    }}
                    placeholder="Password"
                    autoComplete="current-password"
                    className="w-full px-4 py-3 pr-11 text-sm text-neutral-950 placeholder:text-neutral-400 bg-white border border-neutral-300 rounded-lg transition-colors focus:outline-none focus:border-neutral-950 focus:ring-1 focus:ring-neutral-950"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={
                      showPassword
                        ? 'Sembunyikan password'
                        : 'Tampilkan password'
                    }
                    className="absolute right-2 top-1/2 -translate-y-1/2 p-2 text-neutral-500 hover:text-neutral-950 rounded-md focus-visible:outline-2 focus-visible:outline-neutral-950"
                  >
                    {showPassword ? (
                      <EyeOff className="w-4 h-4" />
                    ) : (
                      <Eye className="w-4 h-4" />
                    )}
                  </button>
                </div>

                <div className="mt-2 flex justify-end">
                  <button
                    type="button"
                    onClick={handleOpenForgot}
                    className="text-xs font-medium text-neutral-600 hover:text-neutral-950 hover:underline cursor-pointer py-1 focus-visible:outline-2 focus-visible:outline-neutral-950 rounded-sm"
                  >
                    Lupa password?
                  </button>
                </div>
              </div>

              {errorMessage && (
                <div
                  role="alert"
                  className="flex items-start gap-2.5 p-3 text-xs sm:text-sm text-red-700 bg-red-50 border border-red-200 rounded-lg"
                >
                  <AlertCircle
                    className="w-4 h-4 shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>{errorMessage}</span>
                </div>
              )}

              <button
                type="submit"
                className="w-full py-3.5 px-6 bg-neutral-950 text-white font-display text-sm font-semibold tracking-wide rounded-lg hover:bg-neutral-800 active:scale-[0.99] transition-all duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-950"
              >
                LOGIN
              </button>
            </form>

            {/* Divider */}
            <div className="my-6 flex items-center gap-3">
              <div className="h-px flex-1 bg-neutral-200" aria-hidden="true" />
              <span className="text-xs text-neutral-500 whitespace-nowrap">
                atau masuk dengan
              </span>
              <div className="h-px flex-1 bg-neutral-200" aria-hidden="true" />
            </div>

            {/* Social Login Buttons */}
            <div className="space-y-2.5">
              <button
                type="button"
                onClick={() => handleOpenSocial('Google')}
                className="w-full inline-flex items-center justify-center gap-2.5 px-4 py-2.5 min-h-[44px] text-sm font-medium text-neutral-900 bg-white border border-neutral-300 rounded-lg hover:bg-neutral-50 hover:border-neutral-400 transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-neutral-950"
              >
                <GoogleIcon />
                <span>Masuk dengan Google</span>
              </button>

              <button
                type="button"
                onClick={() => handleOpenSocial('Facebook')}
                className="w-full inline-flex items-center justify-center gap-2.5 px-4 py-2.5 min-h-[44px] text-sm font-medium text-neutral-900 bg-white border border-neutral-300 rounded-lg hover:bg-neutral-50 hover:border-neutral-400 transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-neutral-950"
              >
                <FacebookIcon />
                <span>Masuk dengan Facebook</span>
              </button>

              <button
                type="button"
                onClick={() => handleOpenSocial('Twitter')}
                className="w-full inline-flex items-center justify-center gap-2.5 px-4 py-2.5 min-h-[44px] text-sm font-medium text-neutral-900 bg-white border border-neutral-300 rounded-lg hover:bg-neutral-50 hover:border-neutral-400 transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-neutral-950"
              >
                <TwitterIcon />
                <span>Masuk dengan Twitter</span>
              </button>
            </div>
          </>
        )}

        {/* Mode 2: Social Provider Login */}
        {viewMode === 'social' && (
          <form onSubmit={handleSubmitSocial} noValidate className="space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-neutral-200">
              <div className="flex items-center gap-2">
                {activeProvider === 'Google' && <GoogleIcon />}
                {activeProvider === 'Facebook' && <FacebookIcon />}
                {activeProvider === 'Twitter' && <TwitterIcon />}
                <h2 className="font-display text-base font-bold text-neutral-950">
                  Masuk dengan {activeProvider}
                </h2>
              </div>
              <button
                type="button"
                onClick={handleBackToLogin}
                className="inline-flex items-center gap-1 text-xs font-medium text-neutral-600 hover:text-neutral-950 cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Kembali</span>
              </button>
            </div>

            <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed">
              Masukkan akun {activeProvider} Anda untuk melanjutkan ke{' '}
              <span className="font-semibold text-neutral-950">
                Toko Sepatu James
              </span>
              .
            </p>

            <div>
              <label
                htmlFor="social-identifier"
                className="block text-xs font-semibold text-neutral-700 mb-1.5"
              >
                {activeProvider === 'Google'
                  ? 'Email Google'
                  : activeProvider === 'Twitter'
                    ? 'Username (@handle) atau Email Twitter'
                    : 'Email atau Nama Akun Facebook'}
              </label>
              <input
                id="social-identifier"
                type={activeProvider === 'Google' ? 'email' : 'text'}
                value={socialIdentifier}
                onChange={(e) => {
                  setSocialIdentifier(e.target.value);
                  if (errorMessage) setErrorMessage('');
                }}
                placeholder={
                  activeProvider === 'Google'
                    ? 'contoh@gmail.com'
                    : activeProvider === 'Twitter'
                      ? '@username'
                      : 'email@facebook.com'
                }
                className="w-full px-4 py-3 text-sm text-neutral-950 placeholder:text-neutral-400 bg-white border border-neutral-300 rounded-lg focus:outline-none focus:border-neutral-950 focus:ring-1 focus:ring-neutral-950"
              />
            </div>

            {errorMessage && (
              <div
                role="alert"
                className="flex items-start gap-2.5 p-3 text-xs sm:text-sm text-red-700 bg-red-50 border border-red-200 rounded-lg"
              >
                <AlertCircle
                  className="w-4 h-4 shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <span>{errorMessage}</span>
              </div>
            )}

            <button
              type="submit"
              className="w-full py-3.5 px-6 bg-neutral-950 text-white font-display text-sm font-semibold rounded-lg hover:bg-neutral-800 transition-colors cursor-pointer"
            >
              Lanjutkan dengan {activeProvider}
            </button>
          </form>
        )}

        {/* Mode 3: Forgot Password - Request Verification */}
        {viewMode === 'forgot-request' && (
          <form
            onSubmit={handleRequestResetCode}
            noValidate
            className="space-y-4"
          >
            <div className="flex items-center justify-between pb-3 border-b border-neutral-200">
              <div className="flex items-center gap-2">
                <KeyRound
                  className="w-4 h-4 text-neutral-950"
                  aria-hidden="true"
                />
                <h2 className="font-display text-base font-bold text-neutral-950">
                  Lupa Password
                </h2>
              </div>
              <button
                type="button"
                onClick={handleBackToLogin}
                className="inline-flex items-center gap-1 text-xs font-medium text-neutral-600 hover:text-neutral-950 cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Kembali</span>
              </button>
            </div>

            <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed">
              Masukkan username atau email akun Anda untuk mendapatkan kode
              verifikasi pemulihan password.
            </p>

            <div>
              <label
                htmlFor="forgot-target"
                className="block text-xs font-semibold text-neutral-700 mb-1.5"
              >
                Username atau Email
              </label>
              <input
                id="forgot-target"
                type="text"
                value={resetTarget}
                onChange={(e) => {
                  setResetTarget(e.target.value);
                  if (errorMessage) setErrorMessage('');
                }}
                placeholder="Masukkan username atau email"
                className="w-full px-4 py-3 text-sm text-neutral-950 placeholder:text-neutral-400 bg-white border border-neutral-300 rounded-lg focus:outline-none focus:border-neutral-950 focus:ring-1 focus:ring-neutral-950"
              />
            </div>

            {errorMessage && (
              <div
                role="alert"
                className="flex items-start gap-2.5 p-3 text-xs sm:text-sm text-red-700 bg-red-50 border border-red-200 rounded-lg"
              >
                <AlertCircle
                  className="w-4 h-4 shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <span>{errorMessage}</span>
              </div>
            )}

            <button
              type="submit"
              className="w-full py-3.5 px-6 bg-neutral-950 text-white font-display text-sm font-semibold rounded-lg hover:bg-neutral-800 transition-colors cursor-pointer"
            >
              Kirim Kode Verifikasi
            </button>
          </form>
        )}

        {/* Mode 4: Forgot Password - Verify & Set New Password */}
        {viewMode === 'forgot-reset' && (
          <form
            onSubmit={handleConfirmResetPassword}
            noValidate
            className="space-y-4"
          >
            <div className="flex items-center justify-between pb-3 border-b border-neutral-200">
              <div className="flex items-center gap-2">
                <KeyRound
                  className="w-4 h-4 text-neutral-950"
                  aria-hidden="true"
                />
                <h2 className="font-display text-base font-bold text-neutral-950">
                  Buat Password Baru
                </h2>
              </div>
              <button
                type="button"
                onClick={handleBackToLogin}
                className="inline-flex items-center gap-1 text-xs font-medium text-neutral-600 hover:text-neutral-950 cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Batal</span>
              </button>
            </div>

            <div className="p-3 bg-neutral-100 border border-neutral-200 rounded-lg text-xs text-neutral-700 space-y-1">
              <p>
                Akun:{' '}
                <span className="font-semibold text-neutral-950">
                  {resetTarget}
                </span>
              </p>
              <p>
                Kode verifikasi Anda:{' '}
                <span className="font-display font-bold text-neutral-950 tracking-wider tabular-nums">
                  {generatedCode}
                </span>
              </p>
            </div>

            <div>
              <label
                htmlFor="reset-code"
                className="block text-xs font-semibold text-neutral-700 mb-1.5"
              >
                Kode Verifikasi (6 Digit)
              </label>
              <input
                id="reset-code"
                type="text"
                inputMode="numeric"
                maxLength={6}
                value={verificationCode}
                onChange={(e) => {
                  setVerificationCode(e.target.value);
                  if (errorMessage) setErrorMessage('');
                }}
                placeholder="Masukkan 6 digit kode"
                className="w-full px-4 py-3 text-sm text-neutral-950 placeholder:text-neutral-400 bg-white border border-neutral-300 rounded-lg tabular-nums focus:outline-none focus:border-neutral-950 focus:ring-1 focus:ring-neutral-950"
              />
            </div>

            <div>
              <label
                htmlFor="reset-new-password"
                className="block text-xs font-semibold text-neutral-700 mb-1.5"
              >
                Password Baru
              </label>
              <div className="relative">
                <input
                  id="reset-new-password"
                  type={showNewPassword ? 'text' : 'password'}
                  value={newPassword}
                  onChange={(e) => {
                    setNewPassword(e.target.value);
                    if (errorMessage) setErrorMessage('');
                  }}
                  placeholder="Minimal 4 karakter"
                  className="w-full px-4 py-3 pr-11 text-sm text-neutral-950 placeholder:text-neutral-400 bg-white border border-neutral-300 rounded-lg focus:outline-none focus:border-neutral-950 focus:ring-1 focus:ring-neutral-950"
                />
                <button
                  type="button"
                  onClick={() => setShowNewPassword((prev) => !prev)}
                  aria-label={
                    showNewPassword
                      ? 'Sembunyikan password'
                      : 'Tampilkan password'
                  }
                  className="absolute right-2 top-1/2 -translate-y-1/2 p-2 text-neutral-500 hover:text-neutral-950 rounded-md"
                >
                  {showNewPassword ? (
                    <EyeOff className="w-4 h-4" />
                  ) : (
                    <Eye className="w-4 h-4" />
                  )}
                </button>
              </div>
            </div>

            <div>
              <label
                htmlFor="reset-confirm-password"
                className="block text-xs font-semibold text-neutral-700 mb-1.5"
              >
                Konfirmasi Password Baru
              </label>
              <input
                id="reset-confirm-password"
                type={showNewPassword ? 'text' : 'password'}
                value={confirmNewPassword}
                onChange={(e) => {
                  setConfirmNewPassword(e.target.value);
                  if (errorMessage) setErrorMessage('');
                }}
                placeholder="Ulangi password baru"
                className="w-full px-4 py-3 text-sm text-neutral-950 placeholder:text-neutral-400 bg-white border border-neutral-300 rounded-lg focus:outline-none focus:border-neutral-950 focus:ring-1 focus:ring-neutral-950"
              />
            </div>

            {errorMessage && (
              <div
                role="alert"
                className="flex items-start gap-2.5 p-3 text-xs sm:text-sm text-red-700 bg-red-50 border border-red-200 rounded-lg"
              >
                <AlertCircle
                  className="w-4 h-4 shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <span>{errorMessage}</span>
              </div>
            )}

            <button
              type="submit"
              className="w-full py-3.5 px-6 bg-neutral-950 text-white font-display text-sm font-semibold rounded-lg hover:bg-neutral-800 transition-colors cursor-pointer"
            >
              Simpan Password Baru
            </button>
          </form>
        )}
      </div>
    </main>
  );
}
