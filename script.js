const form = document.getElementById("studentForm");

async function handleSubmit(event) {
  event.preventDefault();
  
  // Status message dikhane ke liye
  const status = document.getElementById("messageDisplay");
  
  // Form ka data gather karna
  const data = new FormData(event.target);
  
  fetch(event.target.action, {
    method: form.method,
    body: data,
    headers: {
        'Accept': 'application/json'
    }
  })
  .then(response => {
    if (response.ok) {
      status.style.color = "green";
      status.innerHTML = "Thank you! Aapka data successfully submit ho gaya hai.";
      form.reset(); // Form clear ho jaye ga
    } else {
      status.style.color = "red";
      status.innerHTML = "Oops! Kuch galti hui, please dobara koshish karein.";
    }
  })
  .catch(error => {
    status.style.color = "red";
    status.innerHTML = "Oops! Network error, please check your connection.";
  });
}

// Form submit hone par function call karna
form.addEventListener("submit", handleSubmit);