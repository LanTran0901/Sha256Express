const crypto = require("crypto");

function validateInputText(inputText) {
  if (!inputText || !inputText.trim()) {
    throw new Error("Vui lòng nhập văn bản để băm SHA-256.");
  }
}

function normalizeHash(hash) {
  return (hash || "").trim().toLowerCase();
}

function createHashSource(inputText, salt) {
  const normalizedSalt = salt || "";

  // Demo này dùng cách nối văn bản với salt trước khi băm.
  return `${inputText}${normalizedSalt}`;
}

function hashText(inputText, salt = "") {
  validateInputText(inputText);

  return crypto
    .createHash("sha256")
    .update(createHashSource(inputText, salt), "utf8")
    .digest("hex");
}

function verifyHash(inputText, expectedHash, salt = "") {
  validateInputText(inputText);

  const normalizedHash = normalizeHash(expectedHash);

  if (!normalizedHash) {
    throw new Error("Vui lòng nhập giá trị SHA-256 cần đối chiếu.");
  }

  if (!/^[a-f0-9]{64}$/.test(normalizedHash)) {
    throw new Error("Giá trị SHA-256 hợp lệ phải gồm đúng 64 ký tự hexa.");
  }

  return hashText(inputText, salt) === normalizedHash;
}

module.exports = {
  hashText,
  verifyHash
};
