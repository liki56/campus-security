// src/lib/auth.ts

export function login(username: string, password: string): boolean {
  // Simple mock login
  if (username === "admin" && password === "admin123") {
    localStorage.setItem("auth", "true");
    return true;
  }
  return false;
}

export function logout() {
  localStorage.removeItem("auth");
}

export function isAuthenticated(): boolean {
  return localStorage.getItem("auth") === "true";
}
