const hashService = require("../services/hashService");

function createDefaultModel() {
  return {
    inputText: "",
    salt: "",
    expectedHash: "",
    resultHash: "",
    verifyMessage: "",
    verifyAlertClass: "",
    message: "",
    error: "",
    originalLength: 0,
    hashLength: 64
  };
}

function normalizeViewModel(overrides = {}) {
  return {
    ...createDefaultModel(),
    ...overrides
  };
}

function renderIndex(res, model = {}) {
  res.render("index", normalizeViewModel(model));
}

function showHome(req, res) {
  renderIndex(res);
}

function handleSubmit(req, res) {
  const actionType = req.body.actionType || "hash";

  if (actionType === "verify") {
    return verifyHash(req, res);
  }

  return hashText(req, res);
}

function hashText(req, res) {
  const inputText = req.body.inputText || "";
  const salt = req.body.salt || "";
  const expectedHash = req.body.expectedHash || "";

  try {
    const resultHash = hashService.hashText(inputText, salt);

    renderIndex(res, {
      inputText,
      salt,
      expectedHash,
      resultHash,
      message: "Băm SHA-256 thành công.",
      originalLength: inputText.length
    });
  } catch (error) {
    renderIndex(res, {
      inputText,
      salt,
      expectedHash,
      error: error.message
    });
  }
}

function verifyHash(req, res) {
  const inputText = req.body.inputText || "";
  const salt = req.body.salt || "";
  const expectedHash = req.body.expectedHash || "";
  let resultHash = "";

  try {
    resultHash = hashService.hashText(inputText, salt);
    const isMatch = hashService.verifyHash(inputText, expectedHash, salt);

    renderIndex(res, {
      inputText,
      salt,
      expectedHash,
      resultHash,
      originalLength: inputText.length,
      verifyAlertClass: isMatch ? "alert-success" : "alert-error",
      verifyMessage: isMatch
        ? "Hash khớp: chuỗi đầu vào tạo ra đúng giá trị SHA-256 đã nhập."
        : "Hash không khớp: chuỗi đầu vào không tạo ra giá trị SHA-256 đã nhập."
    });
  } catch (error) {
    renderIndex(res, {
      inputText,
      salt,
      expectedHash,
      resultHash,
      error: error.message
    });
  }
}

function downloadHash(req, res) {
  const resultHash = req.body.resultHash || "";

  if (!resultHash.trim()) {
    return res.redirect("/");
  }

  res.setHeader("Content-Type", "text/plain; charset=utf-8");
  res.setHeader("Content-Disposition", 'attachment; filename="sha256-result.txt"');
  return res.send(resultHash);
}

module.exports = {
  showHome,
  handleSubmit,
  hashText,
  verifyHash,
  downloadHash
};
