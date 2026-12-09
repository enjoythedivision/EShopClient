// A 401 means this token is no longer accepted by the API.
export function checkSession(response, token) {
  if (response.status !== 401) return;

  // Do not clear a newer login because an older request failed.
  if (sessionStorage.getItem("accessToken") === token) {
    sessionStorage.removeItem("accessToken");
    window.location.assign("/login");
  }

  throw new Error("Your session has expired. Please sign in again.");
}
