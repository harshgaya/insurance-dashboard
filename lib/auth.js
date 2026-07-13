// Hardcoded credentials for now. Later this moves to a real DB check.
export const VALID_USER = {
  id: "IP134942",
  password: "insurance123",
  name: "pavan kumar m r",
  code: "IP134942",
};

export const SESSION_COOKIE = "app_session";
export const SESSION_VALUE = "authenticated-IP134942";

export function checkCredentials(id, password) {
  return id === VALID_USER.id && password === VALID_USER.password;
}
