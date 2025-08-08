let data = [];
let editIndex = -1;
let lastDeleted = null;

function openModal() {
  document.getElementById("entryModal").style.display = "flex";
  document.getElementById("modalTitle").innerText = "Add Entry";
  clearForm();
}

function closeModal() {
  document.getElementById("entryModal").style.display = "none";
}

function clearForm() {
  document.getElementById("name").value = "";
  document.getElementById("email").value = "";
  document.getElementById("job").value = "";
  document.getElementById("location").value = "";
}

function addOrUpdate() {
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const job = document.getElementById("job").value.trim();
  const location = document.getElementById("location").value.trim();

  if (!name || !email || !job || !location) {
    alert("Please fill all fields.");
    return;
  }

  const entry = { name, email, job, location };

  if (editIndex === -1) {
    data.push(entry);
    alert("Added successfully!");
  } else {
    data[editIndex] = entry;
    editIndex = -1;
    alert("Updated successfully!");
  }

  closeModal();
  displayTable();
}

function displayTable(filteredData = data) {
  const tbody = document.getElementById("tableBody");
  tbody.innerHTML = "";

  filteredData.forEach((item, index) => {
    let row = `<tr>
      <td><input type="checkbox" class="row-check"></td>
      <td>${index + 1}</td>
      <td>${item.name}</td>
      <td>${item.email}</td>
      <td>${item.job}</td>
      <td>${item.location}</td>
      <td>
        <button class="view-btn" onclick="view(${index})" title="View">
          <i class="fa fa-eye"></i>
        </button>
        <button class="edit-btn" onclick="edit(${index})" title="Edit">
          <i class="fa fa-pen-to-square"></i>
        </button>
        <button class="delete-btn" onclick="deleteItem(${index})" title="Delete">
          <i class="fa fa-trash-alt"></i>
        </button>
      </td>
    </tr>`;
    tbody.innerHTML += row;
  });
}

function edit(index) {
  const item = data[index];
  document.getElementById("name").value = item.name;
  document.getElementById("email").value = item.email;
  document.getElementById("job").value = item.job;
  document.getElementById("location").value = item.location;
  editIndex = index;
  document.getElementById("modalTitle").innerText = "Edit Entry";
  openModal();
}

function deleteItem(index) {
  lastDeleted = {
    entry: data[index],
    position: index
  };
  data.splice(index, 1);
  displayTable();
  alert("Deleted! You can undo.");
}

function undo() {
  if (lastDeleted) {
    data.splice(lastDeleted.position, 0, lastDeleted.entry);
    lastDeleted = null;
    displayTable();
    alert("Undo successful!");
  } else {
    alert("Nothing to undo.");
  }
}

function view(index) {
  const item = data[index];
  alert(`Name: ${item.name}\nEmail: ${item.email}\nJob: ${item.job}\nLocation: ${item.location}`);
}

function selectAll(master) {
  document.querySelectorAll(".row-check").forEach(cb => cb.checked = master.checked);
}

function searchTable() {
  const keyword = document.getElementById("searchInput").value.toLowerCase();
  const filtered = data.filter(item =>
    item.name.toLowerCase().includes(keyword) ||
    item.email.toLowerCase().includes(keyword) ||
    item.job.toLowerCase().includes(keyword) ||
    item.location.toLowerCase().includes(keyword)
  );
  displayTable(filtered);
}
