import { createSlice } from "@reduxjs/toolkit";

export const registeredAccounts = [
  {
    id: "user-admin-01",
    name: "Administrador Central",
    email: "admin@demo.com",
    password: "123",
    role: "admin",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80",
    phone: "+52 33 0000 9999"
  },
  {
    id: "user-seller-01",
    name: "Roberto Gómez (Agente Prime)",
    email: "vendedor@demo.com",
    password: "123",
    role: "seller",
    avatar: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=200&q=80",
    agency: "Lujuria Inmobiliaria Premier",
    phone: "+52 33 1122 3344",
    status: "Activo"
  },
  {
    id: "user-client-01",
    name: "Ana Morales",
    email: "cliente@demo.com",
    password: "123",
    role: "client",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80",
    phone: "+52 33 9876 5432"
  }
];

const authSlice = createSlice({
  name: "auth",
  initialState: {
    currentUser: null,
    isAuthenticated: false,
    authError: null,
    sellersList: registeredAccounts.filter((u) => u.role === "seller"),
    favorites: ["prop-102"],
    appointments: [
      {
        id: "apt-01",
        propertyId: "prop-102",
        propertyTitle: "Residencia Minimalista Las Cumbres",
        clientName: "Ana Morales",
        clientEmail: "cliente@demo.com",
        clientPhone: "+52 33 9876 5432",
        date: "2026-09-08",
        time: "16:00",
        type: "Recorrido Virtual 360° Guiado",
        status: "Confirmada"
      }
    ]
  },
  reducers: {
    login: (state, action) => {
      const { email, password } = action.payload;
      const account = registeredAccounts.find(
        (acc) => acc.email.toLowerCase() === email.toLowerCase() && acc.password === password
      );

      if (account) {
        state.currentUser = account;
        state.isAuthenticated = true;
        state.authError = null;
      } else {
        state.authError = "Credenciales incorrectas. Verifica tu correo y contraseña.";
      }
    },
    loginAsPreset: (state, action) => {
      const role = action.payload;
      const account = registeredAccounts.find((acc) => acc.role === role);
      if (account) {
        state.currentUser = account;
        state.isAuthenticated = true;
        state.authError = null;
      }
    },
    // Solo clientes pueden registrarse públicamente
    registerClient: (state, action) => {
      const newClient = {
        id: "user-client-" + Date.now().toString().slice(-4),
        ...action.payload,
        role: "client",
        avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=200&q=80"
      };
      registeredAccounts.push(newClient);
      state.currentUser = newClient;
      state.isAuthenticated = true;
      state.authError = null;
    },
    // Creación exclusiva de vendedores por el Administrador
    createSellerByAdmin: (state, action) => {
      const newSeller = {
        id: "user-seller-" + Date.now().toString().slice(-4),
        ...action.payload,
        role: "seller",
        status: "Activo",
        avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&q=80"
      };
      registeredAccounts.push(newSeller);
      state.sellersList.push(newSeller);
    },
    deleteSellerByAdmin: (state, action) => {
      const sellerId = action.payload;
      state.sellersList = state.sellersList.filter((s) => s.id !== sellerId);
      const index = registeredAccounts.findIndex((u) => u.id === sellerId);
      if (index !== -1) registeredAccounts.splice(index, 1);
    },
    logout: (state) => {
      state.currentUser = null;
      state.isAuthenticated = false;
      state.authError = null;
    },
    clearAuthError: (state) => {
      state.authError = null;
    },
    toggleFavorite: (state, action) => {
      const propId = action.payload;
      if (state.favorites.includes(propId)) {
        state.favorites = state.favorites.filter((id) => id !== propId);
      } else {
        state.favorites.push(propId);
      }
    },
    addAppointment: (state, action) => {
      state.appointments.unshift({
        id: "apt-" + Date.now(),
        ...action.payload,
        status: "Pendiente"
      });
    },
    updateAppointmentStatus: (state, action) => {
      const { id, status } = action.payload;
      const apt = state.appointments.find((a) => a.id === id);
      if (apt) {
        apt.status = status;
      }
    }
  }
});

export const {
  login,
  loginAsPreset,
  registerClient,
  createSellerByAdmin,
  deleteSellerByAdmin,
  logout,
  clearAuthError,
  toggleFavorite,
  addAppointment,
  updateAppointmentStatus
} = authSlice.actions;

export default authSlice.reducer;
