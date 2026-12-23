const isLocalSeparateServer =
  window.location.protocol === "file:" ||
  (["localhost", "127.0.0.1"].includes(window.location.hostname) &&
    window.location.port !== "8000");

const API_BASE = isLocalSeparateServer
  ? "http://localhost:8000"
  : window.location.origin;

const inputTextEl = document.getElementById("inputText");
const outputTextEl = document.getElementById("outputText");
const convertBtn = document.getElementById("convertBtn");
const copyBtn = document.getElementById("copyBtn");
const loadingEl = document.getElementById("loadingIndicator");
const statusEl = document.getElementById("statusMessage");
const targetButtons = document.querySelectorAll(".target-btn");

function setStatus(message) {
  statusEl.textContent = message;
}

function setLoading(isLoading) {
  loadingEl.hidden = !isLoading;
  convertBtn.disabled = isLoading;
  convertBtn.textContent = isLoading ? "변환 중..." : "변환하기";
}

targetButtons.forEach((button) => {
  button.addEventListener("click", () => {
    targetButtons.forEach((btn) => {
      btn.classList.remove("active");
      btn.setAttribute("aria-pressed", "false");
    });
    button.classList.add("active");
    button.setAttribute("aria-pressed", "true");
    setStatus("");
  });
});

async function convertTone() {
  const text = inputTextEl.value.trim();
  const activeTarget = document.querySelector(".target-btn.active")?.dataset.target;

  if (!text) {
    setStatus("변환할 내용을 입력해주세요.");
    inputTextEl.focus();
    return;
  }

  if (!activeTarget) {
    setStatus("수신 대상을 선택해주세요.");
    return;
  }

  setStatus("");
  setLoading(true);

  try {
    const response = await fetch(`${API_BASE}/api/convert`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text, target_audience: activeTarget }),
    });

    const data = await response.json();
    if (!response.ok) {
      throw new Error(data.detail || "변환 요청에 실패했습니다.");
    }

    outputTextEl.value = data.converted_text;
  } catch (error) {
    setStatus(error.message || "변환 중 오류가 발생했습니다. 잠시 후 다시 시도해주세요.");
  } finally {
    setLoading(false);
  }
}

async function copyResult() {
  const resultText = outputTextEl.value.trim();
  if (!resultText) {
    setStatus("복사할 변환 결과가 없습니다.");
    return;
  }

  try {
    await navigator.clipboard.writeText(resultText);
  } catch {
    outputTextEl.select();
    document.execCommand("copy");
  }

  setStatus("");
  copyBtn.textContent = "복사 완료!";
  copyBtn.classList.add("copied");
  setTimeout(() => {
    copyBtn.textContent = "복사하기";
    copyBtn.classList.remove("copied");
  }, 2000);
}

convertBtn.addEventListener("click", convertTone);
copyBtn.addEventListener("click", copyResult);
