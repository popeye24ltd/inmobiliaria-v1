import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { Lock, Mail, User, Phone, Key, ShieldCheck, UserPlus, Info } from "lucide-react";
import { login, registerClient, loginAsPreset, clearAuthError } from "../store/authSlice";
import styles from "./Login.module.css";

export const Login = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { authError, isAuthenticated, currentUser } = useSelector((state) => state.auth);

  const [mode, setMode] = useState("login"); // "login" | "register"
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();
    dispatch(login({ email, password }));
  };

  const handleRegister = (e) => {
    e.preventDefault();
    dispatch(
      registerClient({
        name,
        email,
        password,
        phone
      })
    );
  };

  const handleQuickLogin = (presetRole) => {
    dispatch(loginAsPreset(presetRole));
  };

  // Redirigir según rol tras iniciar sesión
  React.useEffect(() => {
    if (isAuthenticated && currentUser) {
      if (currentUser.role === "admin") {
        navigate("/admin");
      } else if (currentUser.role === "seller") {
        navigate("/seller/dashboard");
      } else {
        navigate("/client/dashboard");
      }
    }
  }, [isAuthenticated, currentUser, navigate]);

  return (
    <div className={styles.container}>
      <div className={styles.loginCard}>
        <div className={styles.header}>
          <div className={styles.iconCircle}>
            <Lock size={26} />
          </div>
          <h1 className={styles.title}>
            {mode === "login" ? "Acceso a la Plataforma" : "Registro de Clientes"}
          </h1>
          <p className={styles.subtitle}>
            {mode === "login"
              ? "Ingresa con tu cuenta de Cliente, Vendedor o Administrador"
              : "Crea tu cuenta de comprador/inquilino para guardar favoritos y agendar citas 360°"}
          </p>
        </div>

        <div className={styles.tabs}>
          <button
            type="button"
            className={`${styles.tabBtn} ${mode === "login" ? styles.tabBtnActive : ""}`}
            onClick={() => {
              setMode("login");
              dispatch(clearAuthError());
            }}
          >
            Iniciar Sesión
          </button>
          <button
            type="button"
            className={`${styles.tabBtn} ${mode === "register" ? styles.tabBtnActive : ""}`}
            onClick={() => {
              setMode("register");
              dispatch(clearAuthError());
            }}
          >
            Registrarse (Clientes)
          </button>
        </div>

        {authError && <div className={styles.errorMessage}>{authError}</div>}

        {mode === "login" ? (
          <form className={styles.form} onSubmit={handleLogin}>
            <div className={styles.field}>
              <label>Correo Electrónico</label>
              <div className={styles.inputWrapper}>
                <Mail size={18} color="#94a3b8" />
                <input
                  type="email"
                  placeholder="ejemplo@correo.com"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
            </div>

            <div className={styles.field}>
              <label>Contraseña</label>
              <div className={styles.inputWrapper}>
                <Key size={18} color="#94a3b8" />
                <input
                  type="password"
                  placeholder="••••••••"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>
            </div>

            <button type="submit" className={styles.submitBtn}>
              Entrar
            </button>
          </form>
        ) : (
          <form className={styles.form} onSubmit={handleRegister}>
            <div style={{ background: "#eff6ff", border: "1px solid #bfdbfe", padding: "0.75rem 1rem", borderRadius: "8px", fontSize: "0.85rem", color: "#1e40af", display: "flex", gap: "0.5rem", alignItems: "flex-start" }}>
              <Info size={18} style={{ flexShrink: 0, marginTop: "2px" }} />
              <span>
                <strong>Nota:</strong> Este registro es exclusivo para <strong>Clientes</strong>. Las cuentas de <strong>Vendedores</strong> son creadas y autorizadas únicamente por el Administrador.
              </span>
            </div>

            <div className={styles.field}>
              <label>Nombre Completo</label>
              <div className={styles.inputWrapper}>
                <User size={18} color="#94a3b8" />
                <input
                  type="text"
                  placeholder="Ej. Sofía Ramírez"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>
            </div>

            <div className={styles.field}>
              <label>Correo Electrónico</label>
              <div className={styles.inputWrapper}>
                <Mail size={18} color="#94a3b8" />
                <input
                  type="email"
                  placeholder="sofia@correo.com"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
            </div>

            <div className={styles.field}>
              <label>Teléfono</label>
              <div className={styles.inputWrapper}>
                <Phone size={18} color="#94a3b8" />
                <input
                  type="tel"
                  placeholder="+52 33 0000 0000"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                />
              </div>
            </div>

            <div className={styles.field}>
              <label>Contraseña</label>
              <div className={styles.inputWrapper}>
                <Key size={18} color="#94a3b8" />
                <input
                  type="password"
                  placeholder="Crea tu contraseña"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>
            </div>

            <button type="submit" className={styles.submitBtn}>
              <UserPlus size={18} /> Crear Cuenta de Cliente
            </button>
          </form>
        )}

        <div className={styles.demoSection}>
          <span style={{ fontSize: "0.85rem", color: "var(--text-muted)", fontWeight: 600 }}>
            ⚡ Acceso Rápido con 1 Clic (Cuentas Demo):
          </span>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "0.5rem", marginTop: "1rem" }}>
            <button
              type="button"
              className={styles.demoBtn}
              onClick={() => handleQuickLogin("client")}
            >
              <strong>👤 Cliente</strong>
              <span>cliente@demo.com</span>
            </button>
            <button
              type="button"
              className={styles.demoBtn}
              onClick={() => handleQuickLogin("seller")}
            >
              <strong>🏢 Vendedor</strong>
              <span>vendedor@demo.com</span>
            </button>
            <button
              type="button"
              className={styles.demoBtn}
              onClick={() => handleQuickLogin("admin")}
              style={{ borderColor: "#818cf8" }}
            >
              <strong>🛡️ Admin</strong>
              <span>admin@demo.com</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
