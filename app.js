async function loadPortfolio() {
  const token = localStorage.getItem("token");

  const res = await fetch("http://localhost:5000/api/portfolio", {
    headers: {
      Authorization: token
    }
  });

  const data = await res.json();

  document.getElementById("fullName").value = data?.fullName || "";
  document.getElementById("phone").value = data?.phone || "";
  document.getElementById("location").value = data?.location || "";
  document.getElementById("about").value = data?.about || "";
  document.getElementById("linkedin").value = data?.linkedin || "";
  document.getElementById("github").value = data?.github || "";
}