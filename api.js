const API_URL = 'https://bolt-endponits.onrender.com';

async function fetchGraphQL(query, variables = {}) {
  const response = await fetch(API_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      ...(localStorage.getItem('token') ? { 'Authorization': `Bearer ${localStorage.getItem('token')}` } : {}),
    },
    body: JSON.stringify({ query, variables }),
  });
  const { data, errors } = await response.json();
  if (errors) {
    throw new Error(errors[0].message);
  }
  return data;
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
  const data = await fetchGraphQL(query, variables);
  return data.login;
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
  const data = await fetchGraphQL(query, variables);
  return data.signupDriver;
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
  const data = await fetchGraphQL(query, variables);
  return data.signupCourier;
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
  const data = await fetchGraphQL(query, variables);
  return data.signupRestaurant;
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
  const data = await fetchGraphQL(query, variables);
  return data.signupFleetOwner;
}

async function forgotPassword(email) {
  const query = `
    mutation ForgotPassword($email: String!) {
      forgotPassword(email: $email)
    }
  `;
  const variables = { email };
  const data = await fetchGraphQL(query, variables);
  return data.forgotPassword;
}

async function resetPassword(otp, newPassword) {
  const query = `
    mutation ResetPassword($otp: String!, $newPassword: String!) {
      resetPassword(otp: $otp, newPassword: $newPassword)
    }
  `;
  const variables = { otp, newPassword };
  const data = await fetchGraphQL(query, variables);
  return data.resetPassword;
}