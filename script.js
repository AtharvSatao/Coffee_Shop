// script.js
/*
// === Example: Simple Category Filter for Menu Products (if you use categories) ===
document.addEventListener("DOMContentLoaded", function() {
  const categorySelect = document.querySelector('.category-select select');
  if (categorySelect) {
    categorySelect.addEventListener('change', function() {
      const selected = this.value;
      document.querySelectorAll('.product').forEach(product => {
        if (selected === "all" || product.dataset.category === selected) {
          product.style.display = "";
        } else {
          product.style.display = "none";
        }
      });
    });
  }
});

// === Example: Simple Login & Register Form Validation ===
function validateEmail(email) {
  return /\S+@\S+\.\S+/.test(email);
}

document.addEventListener("DOMContentLoaded", function() {
  // Login form validation
  const loginForm = document.getElementById('login-form');
  if (loginForm) {
    loginForm.addEventListener('submit', function(e) {
      const username = document.getElementById('login-username').value.trim();
      const password = document.getElementById('login-password').value.trim();
      if (!username || !password) {
        alert("Please fill in both fields.");
        e.preventDefault();
      }
    });
  }

  // Register form validation
  const registerForm = document.getElementById('register-form');
  if (registerForm) {
    registerForm.addEventListener('submit', function(e) {
      const username = document.getElementById('register-username').value.trim();
      const email = document.getElementById('register-email').value.trim();
      const password = document.getElementById('register-password').value.trim();
      if (!username || !email || !password) {
        alert("Please complete all fields.");
        e.preventDefault();
      } else if (!validateEmail(email)) {
        alert("Please enter a valid email address.");
        e.preventDefault();
      }
    });
  }
});

// === Example: Contact Form Submission (Fake/Alert) ===
document.addEventListener("DOMContentLoaded", function() {
  const contactForm = document.querySelector('.form-box form');
  if (contactForm && contactForm.querySelector('textarea')) {
    contactForm.addEventListener('submit', function(e) {
      e.preventDefault();
      alert("Thank you for contacting us! We'll get back to you soon.");
      contactForm.reset();
    });
  }
});

// === Example: Smooth Scroll for Navigation (Optional) ===
document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', function(e) {
    const href = this.getAttribute('href');
    if (href.startsWith('#')) {
      e.preventDefault();
      document.querySelector(href).scrollIntoView({ behavior: 'smooth' });
    }
  });
});

*/



// // Register
// document.getElementById('register-form')?.addEventListener('submit', async (e) => {
//   e.preventDefault();
//   const username = document.getElementById('register-username').value;
//   const email = document.getElementById('register-email').value;
//   const password = document.getElementById('register-password').value;

//   const res = await fetch('register.php', {
//     method: 'POST',
//     headers: {'Content-Type': 'application/x-www-form-urlencoded'},
//     body: new URLSearchParams({ username, email, password })
//   });

//   const text = await res.text();
//   alert(text === "success" ? "Registered successfully!" : "Registration failed.");
// });

// // Login
// document.getElementById('login-form')?.addEventListener('submit', async (e) => {
//   e.preventDefault();
//   const user = document.getElementById('login-username').value;
//   const password = document.getElementById('login-password').value;

//   const res = await fetch('login.php', {
//     method: 'POST',
//     headers: {'Content-Type': 'application/x-www-form-urlencoded'},
//     body: new URLSearchParams({ user, password })
//   });

//   const text = await res.text();
//   alert(text === "success" ? "Login successful!" : "Invalid credentials.");
// });

// // Contact
// document.querySelector('form')?.addEventListener('submit', async (e) => {
//   if (document.title.includes("Contact")) {
//     e.preventDefault();
//     const name = e.target[0].value;
//     const email = e.target[1].value;
//     const message = e.target[2].value;

//     const res = await fetch('contact.php', {
//       method: 'POST',
//       headers: {'Content-Type': 'application/x-www-form-urlencoded'},
//       body: new URLSearchParams({ name, email, message })
//     });

//     const text = await res.text();
//     alert(text === "success" ? "Message sent!" : "Error sending message.");
//   }
// });



// Validate Contact Form
function validateContactForm() {
    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let subject = document.getElementById("subject").value.trim();
    let message = document.getElementById("message").value.trim();
    let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!name) {
        alert("Please enter your name.");
        return false;
    }
    if (!email || !emailPattern.test(email)) {
        alert("Please enter a valid email.");
        return false;
    }
    if (!subject) {
        alert("Please enter a subject.");
        return false;
    }
    if (!message) {
        alert("Please enter your message.");
        return false;
    }
    return true;
}

// Optional: Validate Register Form
function validateRegisterForm() {
    let form = document.forms[0]; // Assuming 1st form is register
    if (!form.username.value.trim()) {
        alert("Username is required.");
        return false;
    }
    if (!form.email.value.trim()) {
        alert("Email is required.");
        return false;
    }
    if (!form.password.value) {
        alert("Password is required.");
        return false;
    }
    return true;
}

// Optional: Validate Login Form
function validateLoginForm() {
    let form = document.forms[1]; // Assuming 2nd form is login
    if (!form.login_user.value.trim()) {
        alert("Username or Email is required.");
        return false;
    }
    if (!form.login_pass.value) {
        alert("Password is required.");
        return false;
    }
    return true;
}

