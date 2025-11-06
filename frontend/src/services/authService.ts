/**
 * Authentication Service – httponly-Cookie-basiertes JWT
 * - Keine Token-Speicherung im localStorage
 * - Browser sendet Http-Only-Cookies automatisch (axios withCredentials)
 * - Logout löscht Cookies serverseitig
 */

import { apiClient } from "./config";

// --- Typen ---

interface UserData {
  date_joined: string;
  email: string;
  first_name: string;
  force_password_change: boolean;
  full_name: string;
  /** Unique user identifier */
  user_id: number;
  is_active: boolean;

  /** Staff permission flag for admin access */
  is_staff?: boolean;
  /** Superuser permission flag for full admin access */
  is_superuser?: boolean;
  last_login: string;
  last_name: string;
  /** Username for display and identification */
  username: string;
}

export interface LoginCredentials {
  username: string;
  password: string;
}

// --- Authentication Service ---

export const authService = {
  /**
   * Benutzer anmelden und JWT-Token erhalten
   *
   * @param username - Benutzername
   * @param password - Passwort
   * @returns Promise mit Token-Response
   */
  async login(username: string, password: string): Promise<void> {
    try {
      await apiClient.post(
        "/elearning/token/",
        { username, password, },
        { withCredentials: true }
      );
      console.log("✅ Login erfolgreich (Cookies gesetzt)");
    } catch (error) {
      console.error("Login error:", error);
      throw error;
    }
  },

  /**
   * Benutzer abmelden und Token entfernen
   */
  async logout(): Promise<void> {
    try {
      await apiClient.post("/elearning/users/logout/", {}, { withCredentials: true });
    } finally {
      // optional: clientseitiger Cleanup (App-States o. Router)
      console.log("Logged out");
    }
  },

  /**
   * Prüfen ob Benutzer authentifiziert ist
   * erfolgreicher users/me Aufruf bedeutet Authentifizierung
   */
  async isAuthenticated(): Promise<boolean> {
    try {
      console.trace()
      await apiClient.get("/elearning/users/me", { withCredentials: true });
      return true;
    } catch {
      return false;
    }
  },

  async getCurrentUser(): Promise<UserData> {
    const res = await apiClient.get<UserData>("/elearning/users/me");
    return res.data;
  },

  /**
   * Access-Token refreshen
   */
  async refresh(): Promise<void> {
    await apiClient.post("/elearning/refresh/", {}, { withCredentials: true });
  },
};
