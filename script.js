function scrollToAbout() {
  document.getElementById("about").scrollIntoView({ behavior: "smooth" });
}

window.addEventListener("scroll", function () {
  const nav = document.getElementById("scrollNav");
  window.scrollY > 50
    ? nav.classList.add("scroll-small")
    : nav.classList.remove("scroll-small");
});

function submitComment() {
  const name = document.getElementById("commentName").value.trim();
  const msg = document.getElementById("commentMsg").value.trim();
  const list = document.getElementById("commentItems");

  if (!name || !msg) {
    alert("Nama dan komentar tidak boleh kosong!");
    return;
  }

  const li = document.createElement("li");
  li.className = "list-group-item d-flex justify-content-between align-items-center";

  li.innerHTML = `
    <span><strong>${name}:</strong> ${msg}</span>
    <button class="btn btn-danger btn-sm" onclick="deleteComment(this)">Hapus</button>
  `;

  list.appendChild(li);

  document.getElementById("commentName").value = "";
  document.getElementById("commentMsg").value = "";
}

function deleteComment(button) {
  button.parentElement.remove();
}
