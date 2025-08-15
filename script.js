// document.addEventListener('DOMContentLoaded', () => {
//     // Hamburger Menu Functionality
//     const hamburger = document.querySelector('.hamburger');
//     const navLinks = document.querySelector('.nav-links');
//     const registerButton = document.querySelector('.register');
    
//     // Create mobile menu container
//     const mobileMenu = document.createElement('div');
//     mobileMenu.className = 'mobile-menu';
//     mobileMenu.style.display = 'none';
//     mobileMenu.innerHTML = `
//         <div class="mobile-menu-content">
//             <button class="mobile-menu-close">&times;</button>
//             <div class="mobile-nav-links">
//                 <a href="#driver-login" class="support">Support</a>
//                 <a href="#driver-login" class="register mobile-register">Register</a>
//             </div>
//         </div>
//     `;
//     document.body.appendChild(mobileMenu);

//     // Hamburger menu toggle
//     hamburger.addEventListener('click', () => {
//         mobileMenu.style.display = mobileMenu.style.display === 'none' ? 'block' : 'none';
//     });

//     // Close mobile menu
//     const closeMenuButton = mobileMenu.querySelector('.mobile-menu-close');
//     closeMenuButton.addEventListener('click', () => {
//         mobileMenu.style.display = 'none';
//     });

//     // Create register options dropdown/modal
//     const registerOptions = document.createElement('div');
//     registerOptions.className = 'register-options';
//     registerOptions.style.display = 'none';
//     registerOptions.innerHTML = `
//         <div class="register-options-content">
//             <button class="register-options-close">&times;</button>
//             <h2>Join Bolt</h2>
//             <div class="register-grid">
//                 <a href="login.html?type=driver" class="register-option" data-type="driver">
//                     <h3>Drive and earn</h3>
//                     <p>Become a Bolt driver and earn money on your schedule</p>
//                 </a>
//                 <a href="login.html?type=courier" class="register-option" data-type="courier">
//                     <h3>Deliver with Bolt Food</h3>
//                     <p>Earn money delivering food as a courier</p>
//                 </a>
//                 <a href="login.html?type=merchant" class="register-option" data-type="merchant">
//                     <h3>Partner as a merchant</h3>
//                     <p>Increase your sales with Bolt Food</p>
//                 </a>
//                 <a href="login.html?type=fleet" class="register-option" data-type="fleet">
//                     <h3>Grow your fleet</h3>
//                     <p>Manage your transport business with Bolt</p>
//                 </a>
//             </div>
//         </div>
//     `;
//     document.body.appendChild(registerOptions);

//     // Register button functionality
//     const showRegisterOptions = (e) => {
//         e.preventDefault();
//         registerOptions.style.display = registerOptions.style.display === 'none' ? 'block' : 'none';
//     };

//     registerButton.addEventListener('click', showRegisterOptions);
    
//     // Add event listener for mobile register button
//     const mobileRegister = mobileMenu.querySelector('.mobile-register');
//     mobileRegister.addEventListener('click', showRegisterOptions);

//     // Close register options
//     const closeRegisterButton = registerOptions.querySelector('.register-options-close');
//     closeRegisterButton.addEventListener('click', () => {
//         registerOptions.style.display = 'none';
//     });

//     // Close modals when clicking outside
//     document.addEventListener('click', (e) => {
//         if (!registerOptions.contains(e.target) && !registerButton.contains(e.target) && 
//             !mobileRegister.contains(e.target)) {
//             registerOptions.style.display = 'none';
//         }
//         if (!mobileMenu.contains(e.target) && !hamburger.contains(e.target)) {
//             mobileMenu.style.display = 'none';
//         }
//     });

//     // Close register options when clicking a register option
//     const registerOptionLinks = registerOptions.querySelectorAll('.register-option');
//     registerOptionLinks.forEach(link => {
//         link.addEventListener('click', () => {
//             registerOptions.style.display = 'none';
//         });
//     });
// });




const API_URL = 'https://bolt-endponits.onrender.com/graphql';

console.log('script.js loaded');

async function fetchGraphQL(query, variables = {}) {
  console.log('Sending GraphQL request:', { query, variables });
  try {
    const response = await fetch(API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...(localStorage.getItem('token') ? { 'Authorization': `Bearer ${localStorage.getItem('token')}` } : {}),
      },
      body: JSON.stringify({ query, variables }),
    });
    console.log('Response status:', response.status, 'URL:', API_URL);
    const { data, errors } = await response.json();
    if (errors) {
      console.error('GraphQL errors:', errors);
      throw new Error(errors[0].message);
    }
    console.log('GraphQL response:', data);
    return data;
  } catch (error) {
    console.error('Fetch error:', error.message);
    throw error;
  }
}

async function login({ email, password }) {
  const query = `
    mutation Login($email: String!, $password: String!) {
      login(email: $email, password: $password) {
        token
        user {
          id
          email
          role
        }
      }
    }
  `;
  const variables = { email, password };
  return await fetchGraphQL(query, variables);
}

async function signupDriver({ email, password, name, phone, licenseDetails }) {
  const query = `
    mutation SignupDriver($email: String!, $password: String!, $name: String!, $phone: String!, $licenseDetails: String!) {
      signupDriver(email: $email, password: $password, name: $name, phone: $phone, licenseDetails: $licenseDetails) {
        token
        user {
          id
          email
          role
          name
        }
      }
    }
  `;
  const variables = { email, password, name, phone, licenseDetails };
  return await fetchGraphQL(query, variables);
}

async function signupCourier({ email, password, name, phone, vehicleType }) {
  const query = `
    mutation SignupCourier($email: String!, $password: String!, $name: String!, $phone: String!, $vehicleType: String!) {
      signupCourier(email: $email, password: $password, name: $name, phone: $phone, vehicleType: $vehicleType) {
        token
        user {
          id
          email
          role
          name
        }
      }
    }
  `;
  const variables = { email, password, name, phone, vehicleType };
  return await fetchGraphQL(query, variables);
}

async function signupRestaurant({ email, password, name, phone, businessName }) {
  const query = `
    mutation SignupRestaurant($email: String!, $password: String!, $name: String!, $phone: String!, $businessName: String!) {
      signupRestaurant(email: $email, password: $password, name: $name, phone: $phone, businessName: $businessName) {
        token
        user {
          id
          email
          role
          name
        }
      }
    }
  `;
  const variables = { email, password, name, phone, businessName };
  return await fetchGraphQL(query, variables);
}

async function signupStore({ email, password, name, phone, businessName }) {
  const query = `
    mutation SignupStore($email: String!, $password: String!, $name: String!, $phone: String!, $businessName: String!) {
      signupStore(email: $email, password: $password, name: $name, phone: $phone, businessName: $businessName) {
        token
        user {
          id
          email
          role
          name
        }
      }
    }
  `;
  const variables = { email, password, name, phone, businessName };
  return await fetchGraphQL(query, variables);
}

async function signupFleetOwner({ email, password, name, phone, fleetDetails }) {
  const query = `
    mutation SignupFleetOwner($email: String!, $password: String!, $name: String!, $phone: String!, $fleetDetails: String!) {
      signupFleetOwner(email: $email, password: $password, name: $name, phone: $phone, fleetDetails: $fleetDetails) {
        token
        user {
          id
          email
          role
          name
        }
      }
    }
  `;
  const variables = { email, password, name, phone, fleetDetails };
  return await fetchGraphQL(query, variables);
}

async function forgotPassword({ email }) {
  const query = `
    mutation ForgotPassword($email: String!) {
      forgotPassword(email: $email)
    }
  `;
  const variables = { email };
  return await fetchGraphQL(query, variables);
}

async function resetPassword({ otp, newPassword }) {
  const query = `
    mutation ResetPassword($otp: String!, $newPassword: String!) {
      resetPassword(otp: $otp, newPassword: $newPassword)
    }
  `;
  const variables = { otp, newPassword };
  return await fetchGraphQL(query, variables);
}

document.addEventListener('DOMContentLoaded', () => {
  console.log('DOM loaded, attaching event listeners');

  const hamburger = document.querySelector('.hamburger');
  const navLinks = document.querySelector('.nav-links');
  const registerButton = document.querySelector('.register');
  
  if (hamburger && navLinks) {
    console.log('Hamburger menu found');
    const mobileMenu = document.createElement('div');
    mobileMenu.className = 'mobile-menu';
    mobileMenu.style.display = 'none';
    mobileMenu.innerHTML = `
        <div class="mobile-menu-content">
            <button class="mobile-menu-close">&times;</button>
            <div class="mobile-nav-links">
                <a href="#driver-login" class="support">Support</a>
                <a href="#driver-login" class="register mobile-register">Register</a>
            </div>
        </div>
    `;
    document.body.appendChild(mobileMenu);

    hamburger.addEventListener('click', () => {
      console.log('Hamburger clicked');
      mobileMenu.style.display = mobileMenu.style.display === 'none' ? 'block' : 'none';
    });

    const closeMenuButton = mobileMenu.querySelector('.mobile-menu-close');
    if (closeMenuButton) {
      closeMenuButton.addEventListener('click', () => {
        console.log('Close menu clicked');
        mobileMenu.style.display = 'none';
      });
    }
  }

  if (registerButton) {
    console.log('Register button found');
    const registerOptions = document.createElement('div');
    registerOptions.className = 'register-options';
    registerOptions.style.display = 'none';
    registerOptions.innerHTML = `
        <div class="register-options-content">
            <button class="register-options-close">&times;</button>
            <h2>Join Bolt</h2>
            <div class="register-grid">
                <a href="signup.html?type=driver" class="register-option" data-type="driver">
                    <h3>Drive and earn</h3>
                    <p>Become a Bolt driver and earn money on your schedule</p>
                </a>
                <a href="signup.html?type=courier" class="register-option" data-type="courier">
                    <h3>Deliver with Bolt Food</h3>
                    <p>Earn money delivering food as a courier</p>
                </a>
                <a href="signup.html?type=merchant" class="register-option" data-type="merchant">
                    <h3>Partner as a merchant</h3>
                    <p>Increase your sales with Bolt Food</p>
                </a>
                <a href="signup.html?type=fleet" class="register-option" data-type="fleet">
                    <h3>Grow your fleet</h3>
                    <p>Manage your transport business with Bolt</p>
                </a>
            </div>
        </div>
    `;
    document.body.appendChild(registerOptions);

    const showRegisterOptions = (e) => {
      e.preventDefault();
      console.log('Register button clicked');
      registerOptions.style.display = registerOptions.style.display === 'none' ? 'block' : 'none';
    };

    registerButton.addEventListener('click', showRegisterOptions);
    
    const mobileRegister = mobileMenu.querySelector('.mobile-register');
    if (mobileRegister) {
      mobileRegister.addEventListener('click', showRegisterOptions);
    }

    const closeRegisterButton = registerOptions.querySelector('.register-options-close');
    if (closeRegisterButton) {
      closeRegisterButton.addEventListener('click', () => {
        console.log('Close register options clicked');
        registerOptions.style.display = 'none';
      });
    }

    document.addEventListener('click', (e) => {
      if (!registerOptions.contains(e.target) && !registerButton?.contains(e.target) && 
          !mobileRegister?.contains(e.target)) {
        registerOptions.style.display = 'none';
      }
      if (!mobileMenu.contains(e.target) && !hamburger?.contains(e.target)) {
        mobileMenu.style.display = 'none';
      }
    });

    const registerOptionLinks = registerOptions.querySelectorAll('.register-option');
    registerOptionLinks.forEach(link => {
      link.addEventListener('click', () => {
        console.log('Register option clicked:', link.dataset.type);
        registerOptions.style.display = 'none';
      });
    });
  }

  const loginForm = document.querySelector('.login-form form');
  if (loginForm) {
    console.log('Login form found');
    loginForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const email = document.querySelector('#email').value;
      const password = document.querySelector('#password').value;
      console.log('Login form submitted:', { email, password });
      if (!email || !password) {
        console.error('Email or password is empty');
        alert('Please enter both email and password.');
        return;
      }
      try {
        const result = await login({ email, password });
        console.log('Login successful:', result);
        localStorage.setItem('token', result.login.token);
        alert('Login successful! Token stored.');
        const role = result.login.user.role;
        console.log('Redirecting to dashboard for role:', role);
        window.location.href = `dashboard.html?role=${role}`;
      } catch (error) {
        console.error('Login failed:', error.message);
        alert('Login failed: ' + error.message);
      }
    });
  } else {
    console.log('Login form not found');
  }

  const forgotPasswordLink = document.querySelector('.forgot-password');
  if (forgotPasswordLink) {
    console.log('Forgot password link found');
    forgotPasswordLink.addEventListener('click', async (e) => {
      e.preventDefault();
      const email = document.querySelector('#email').value;
      if (!email) {
        console.error('Email is empty for forgot password');
        alert('Please enter your email address.');
        return;
      }
      console.log('Forgot password attempt:', { email });
      try {
        const result = await forgotPassword({ email });
        console.log('Forgot password result:', result);
        alert('Password reset OTP sent to your email.');
        
        const loginFormDiv = document.querySelector('.login-form');
        const existingOtpForm = document.querySelector('.otp-form');
        if (!existingOtpForm) {
          const otpForm = document.createElement('div');
          otpForm.className = 'otp-form';
          otpForm.innerHTML = `
            <div class="form-group">
                <label for="otp">Enter OTP</label>
                <input type="text" id="otp" name="otp" placeholder="Enter OTP">
            </div>
            <div class="form-group">
                <label for="newPassword">New Password</label>
                <input type="password" id="newPassword" name="newPassword" placeholder="New Password">
            </div>
            <button type="button" class="cta-button reset-password">Reset Password</button>
          `;
          loginFormDiv.appendChild(otpForm);

          const resetPasswordButton = document.querySelector('.reset-password');
          if (resetPasswordButton) {
            resetPasswordButton.addEventListener('click', async () => {
              const otp = document.querySelector('#otp').value;
              const newPassword = document.querySelector('#newPassword').value;
              if (!otp || !newPassword) {
                console.error('OTP or new password is empty');
                alert('Please enter OTP and new password.');
                return;
              }
              console.log('Reset password attempt:', { otp, newPassword });
              try {
                const result = await resetPassword({ otp, newPassword });
                console.log('Reset password result:', result);
                alert('Password reset successful! Please log in.');
                otpForm.remove();
              } catch (error) {
                console.error('Reset password failed:', error.message);
                alert('Reset password failed: ' + error.message);
              }
            });
          }
        }
      } catch (error) {
        console.error('Forgot password failed:', error.message);
        alert('Failed to send OTP: ' + error.message);
      }
    });
  } else {
    console.log('Forgot password link not found');
  }

  const emailLoginButton = document.querySelector('.email-link');
  if (emailLoginButton) {
    console.log('Email login button found');
    emailLoginButton.addEventListener('click', async () => {
      const email = document.querySelector('#email').value;
      if (!email) {
        console.error('Email is empty for email login link');
        alert('Please enter your email address.');
        return;
      }
      console.log('Email login link attempt:', { email });
      try {
        const result = await forgotPassword({ email });
        console.log('Email login link result:', result);
        alert('Login link/OTP sent to your email.');
      } catch (error) {
        console.error('Email login link failed:', error.message);
        alert('Failed to send login link: ' + error.message);
      }
    });
  } else {
    console.log('Email login button not found');
  }

  // Signup form handling
  const signupForm = document.querySelector('#signup-form');
  if (signupForm) {
    console.log('Signup form found');
    signupForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const email = document.querySelector('#email').value;
      const password = document.querySelector('#password').value;
      const name = document.querySelector('#name').value;
      const phone = document.querySelector('#phone').value;
      const urlParams = new URLSearchParams(window.location.search);
      const type = urlParams.get('type')?.toLowerCase();
      console.log('Signup form submitted:', { email, password, name, phone, type });

      if (!email || !password || !name || !phone) {
        console.error('Required fields are empty');
        alert('Please fill in all required fields.');
        return;
      }

      try {
        let result;
        switch (type) {
          case 'driver':
            const licenseDetails = document.querySelector('#licenseDetails')?.value;
            if (!licenseDetails) {
              console.error('License details missing');
              alert('Please enter driver’s license details.');
              return;
            }
            result = await signupDriver({ email, password, name, phone, licenseDetails });
            console.log('Driver signup successful:', result);
            break;
          case 'courier':
            const vehicleType = document.querySelector('#vehicleType')?.value;
            if (!vehicleType) {
              console.error('Vehicle type missing');
              alert('Please enter vehicle type.');
              return;
            }
            result = await signupCourier({ email, password, name, phone, vehicleType });
            console.log('Courier signup successful:', result);
            break;
          case 'merchant':
          case 'store':
            const businessName = document.querySelector('#businessName')?.value;
            if (!businessName) {
              console.error('Business name missing');
              alert('Please enter business name.');
              return;
            }
            result = type === 'merchant' 
              ? await signupRestaurant({ email, password, name, phone, businessName })
              : await signupStore({ email, password, name, phone, businessName });
            console.log(`${type.charAt(0).toUpperCase() + type.slice(1)} signup successful:`, result);
            break;
          case 'fleet':
            const fleetDetails = document.querySelector('#fleetDetails')?.value;
            if (!fleetDetails) {
              console.error('Fleet details missing');
              alert('Please enter fleet details.');
              return;
            }
            result = await signupFleetOwner({ email, password, name, phone, fleetDetails });
            console.log('Fleet owner signup successful:', result);
            break;
          default:
            console.error('Invalid signup type');
            alert('Invalid signup type. Please select a valid option.');
            return;
        }
        localStorage.setItem('token', result[type === 'merchant' ? 'signupRestaurant' : type === 'store' ? 'signupStore' : `signup${type.charAt(0).toUpperCase() + type.slice(1)}`].token);
        alert('Signup successful! Token stored.');
        const role = result[type === 'merchant' ? 'signupRestaurant' : type === 'store' ? 'signupStore' : `signup${type.charAt(0).toUpperCase() + type.slice(1)}`].user.role;
        console.log('Redirecting to dashboard for role:', role);
        window.location.href = `dashboard.html?role=${role}`;
      } catch (error) {
        console.error('Signup failed:', error.message);
        alert('Signup failed: ' + error.message);
      }
    });
  } else {
    console.log('Signup form not found');
  }
});