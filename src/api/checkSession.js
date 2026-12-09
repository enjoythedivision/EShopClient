export function checkSession(response, token) {
  if (response.status !== 401) return;

  if (sessionStorage.getItem("accessToken") === token) {
    sessionStorage.removeItem("accessToken");
    window.location.assign("/login");
  }

  throw new Error("Your session has expired. Please sign in again.");
}
