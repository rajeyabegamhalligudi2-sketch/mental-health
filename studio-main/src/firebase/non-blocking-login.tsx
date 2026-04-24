'use client';
import {
  Auth,
  signInAnonymously,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  UserCredential,
} from 'firebase/auth';

/** 
 * Initiate anonymous sign-in (non-blocking). 
 * Optional callbacks for success or failure.
 */
export function initiateAnonymousSignIn(
  authInstance: Auth, 
  onSuccess?: (cred: UserCredential) => void,
  onError?: (error: any) => void
): void {
  signInAnonymously(authInstance)
    .then(onSuccess)
    .catch(onError);
}

/** 
 * Initiate email/password sign-up (non-blocking). 
 */
export function initiateEmailSignUp(
  authInstance: Auth, 
  email: string, 
  password: string,
  onSuccess?: (cred: UserCredential) => void,
  onError?: (error: any) => void
): void {
  createUserWithEmailAndPassword(authInstance, email, password)
    .then(onSuccess)
    .catch(onError);
}

/** 
 * Initiate email/password sign-in (non-blocking). 
 */
export function initiateEmailSignIn(
  authInstance: Auth, 
  email: string, 
  password: string,
  onSuccess?: (cred: UserCredential) => void,
  onError?: (error: any) => void
): void {
  signInWithEmailAndPassword(authInstance, email, password)
    .then(onSuccess)
    .catch(onError);
}
