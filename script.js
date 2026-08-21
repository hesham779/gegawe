// ELEMENTS
const form = document.getElementById("loginForm");
const cardInput = document.getElementById("cardNumber");
const passInput = document.getElementById("password");
const loginBtn = document.getElementById("loginBtn");
const togglePass = document.getElementById("togglePass");
const toast = document.getElementById("toast");

// ARABIC DIGITS -> ENGLISH DIGITS
const arabicDigits = {
    "٠": "0", "١": "1", "٢": "2", "٣": "3", "٤": "4",
    "٥": "5", "٦": "6", "٧": "7", "٨": "8", "٩": "9",
};

// SHOW / HIDE PASSWORD
togglePass.addEventListener("click", () => {
    const showPassword = passInput.type === "password";
    passInput.type = showPassword ? "text" : "password";
    togglePass.setAttribute(
        "aria-label",
        showPassword ? "إخفاء كلمة المرور" : "إظهار كلمة المرور"
    );
    togglePass.style.color = showPassword ? "var(--blue)" : "";
});

// CARD NUMBER INPUT (تحويل الأرقام للإنجليزية)
cardInput.addEventListener("input", () => {
    cardInput.value = cardInput.value
        .replace(/[٠-٩]/g, (digit) => arabicDigits[digit])
        .replace(/[^0-9]/g, "");
    clearError(cardInput);
});

// PASSWORD INPUT
passInput.addEventListener("input", () => {
    clearError(passInput);
});

// ERRORS
function setError(input, message) {
    const box = input.closest(".input-box");
    const error = document.querySelector(`[data-error-for="${input.id}"]`);
    box.classList.add("invalid");
    if (error) error.textContent = message;
}

function clearError(input) {
    const box = input.closest(".input-box");
    const error = document.querySelector(`[data-error-for="${input.id}"]`);
    box.classList.remove("invalid");
    if (error) error.textContent = "";
}

// TOAST
function showToast(message, type = "") {
    toast.textContent = message;
    toast.className = `toast show ${type}`;
    clearTimeout(showToast.timer);
    showToast.timer = setTimeout(() => {
        toast.className = `toast ${type}`;
    }, 3000);
}

// LOGIN
form.addEventListener("submit", (event) => {
    event.preventDefault();

    const card = cardInput.value.trim();
    const password = passInput.value;
    let valid = true;

    // CARD VALIDATION
    if (!card) {
        setError(cardInput, "برجاء إدخال رقم الكارت");
        valid = false;
    } else if (card.length < 4) {
        setError(cardInput, "رقم الكارت غير صحيح");
        valid = false;
    }

    // PASSWORD VALIDATION
    if (!password) {
        setError(passInput, "برجاء إدخال كلمة المرور");
        valid = false;
    }

    if (!valid) {
        showToast("راجع البيانات المدخلة", "error");
        return;
    }

    // LOADING
    loginBtn.classList.add("loading");
    loginBtn.disabled = true;

    // DEMO LOGIN
    setTimeout(() => {
        loginBtn.classList.remove("loading");
        loginBtn.disabled = false;
        showToast("تم تسجيل الدخول بنجاح ✓", "success");
        form.reset();
    }, 1600);
});