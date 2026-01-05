import { redirect } from 'next/navigation';

export default function DeprecatedSignupPage() {
  // This page is deprecated and redirects to the new client signup page.
  redirect('/client/signup');
}
