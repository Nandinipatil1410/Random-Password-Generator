function secureRandomInt(max) {
    const array = new Uint32Array(1);
    const limit = Math.floor(0x100000000 / max) * max;
    let value;
    do {
        window.crypto.getRandomValues(array);
        value = array[0];
    } while (value >= limit);
    return value % max;
}

function generatePassword() {
    const passwordLength = 16;
    const includeLowercase = true;
    const includeUppercase = true;
    const includeNumbers = true;
    const includeSymbols = true;

    const lowerCase = "abcdefghijklmnopqrstuvwxyz";
    const upperCase = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    const numbers = "0123456789";
    const symbols = "!@#$%^&*()_+";

    let allowedChars = "";
    let password = "";

    allowedChars += includeLowercase ? lowerCase : "";
    allowedChars += includeUppercase ? upperCase : "";
    allowedChars += includeNumbers ? numbers : "";
    allowedChars += includeSymbols ? symbols : "";

    for (let i = 0; i < passwordLength; i++) {
        if (i === 0) { // first letter should always be alphabetic
            const randomIndex = secureRandomInt(52);
            password += allowedChars[randomIndex];
        } else {
            const randomIndex = secureRandomInt(allowedChars.length);
            password += allowedChars[randomIndex];
        }
    }

    const result = document.getElementById("result");
    result.textContent = `Password: ${password}`;
}
