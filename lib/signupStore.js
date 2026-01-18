
// src/lib/signupStore.js
let signUpData = null;

export const storeSignUpData = (data) => {
  signUpData = data;
  // Also store in sessionStorage for persistence across page reloads
  if (data?.emailAddress) {
    sessionStorage.setItem('signup_email', data.emailAddress);
  }
  if (data?.id) {
    sessionStorage.setItem('signup_id', data.id);
  }
};

export const getSignUpData = () => {
  return signUpData;
};

export const clearSignUpData = () => {
  signUpData = null;
  sessionStorage.removeItem('signup_email');
  sessionStorage.removeItem('signup_id');
};