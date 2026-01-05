'use server';

import { redirect } from 'next/navigation';

export async function login(formData: FormData) {
  // In a real app, you'd validate credentials here.
  // For this scaffold, we'll just redirect to the dashboard.
  redirect('/dashboard');
}

export async function clientLogin(formData: FormData) {
  // In a real app, you'd validate credentials here.
  redirect('/client/dashboard');
}

export async function signup(formData: FormData) {
  // In a real app, you would create a new user here.
  console.log("Signup form submitted.");
  // For now, we redirect to the login page after signup.
  redirect('/client/login');
}

export async function submitIntakeForm(formData: FormData) {
  // In a real app, you would process and save the form data here.
  // This could involve saving to a database, uploading files to storage, etc.
  
  // For now, we simulate a successful submission.
  console.log("Intake form submitted.");
  // console.log({
  //   businessName: formData.get('businessName'),
  //   contactEmail: formData.get('contactEmail'),
  //   // ... log other fields
  // });

  redirect('/intake/success');
}
