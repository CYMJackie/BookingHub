const STORAGE_KEY = "bookinghub_user";

function getUser() {
    const raw = sessionStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    try {
        const data = JSON.parse(raw);
        return data && typeof data === "object" ? data : null;
    } catch {
        return null;
    }
}

function saveUser(data) {
    if (!data || typeof data !== "object") return;
    const user = {
        uid: data.uid,
        username: data.username,
        name: data.name,
        role: data.role,
        image: data.image ?? null
    }
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(user));
}

function clearUser() {
    sessionStorage.removeItem(STORAGE_KEY);
}

function setupLoginButton(btn, openPopup) {
    if (!btn) return;

    const user = getUser();
    if (!user) {
        btn.textContent = "Login";
        btn.dataset.authState = "logged-out";
        btn.onclick = () => {
            if (typeof openPopup === "function") openPopup();
        }
        return;
    }

    btn.textContent = "Logout";
    btn.dataset.authState = "logged-in";
    btn.onclick = () => {
        clearUser();
        location.reload();
    }
}

function access(openPopup, onAccess) {
    const user = getUser();
    if (!user) {
        if (typeof openPopup === "function") openPopup();
        return null;
    }

    if (typeof onAccess === "function") onAccess(user);
    return user;
}