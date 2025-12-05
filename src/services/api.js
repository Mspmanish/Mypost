// src/services/api.js

import { BASE_DB_URL } from "../config/firebaseConfig";

const jsonHeaders = { "Content-Type": "application/json" };

/* --------------------------------------------------------------------------
   USER MANAGEMENT
----------------------------------------------------------------------------*/

/**
 * Email/Password Signup - create user in realtime DB
 */
export async function createUser(userObj) {
  // userObj = { uid, name, email, passwordHash, createdAt }
  const res = await fetch(`${BASE_DB_URL}/users/${userObj.uid}.json`, {
    method: "PUT",
    headers: jsonHeaders,
    body: JSON.stringify(userObj),
  });
  return res.json();
}

/**
 * Fetch user by scanning all users (used for email/password login)
 */
export async function getUserByEmail(email) {
  if (!email) return null;

  const res = await fetch(`${BASE_DB_URL}/users.json`);
  const users = await res.json();

  if (!users) return null;

  return (
    Object.values(users).find(
      (u) => u.email?.toLowerCase() === email.toLowerCase()
    ) || null
  );
}

/**
 * Google/Firebase Auth user insertion or update
 */
export async function upsertUserFromFirebase(userObj) {
  // userObj = { uid, name, email, photoURL, provider, createdAt }

  const res = await fetch(`${BASE_DB_URL}/users/${userObj.uid}.json`, {
    method: "PATCH",
    headers: jsonHeaders,
    body: JSON.stringify(userObj),
  });

  return res.json();
}

/* --------------------------------------------------------------------------
   POSTS MANAGEMENT
----------------------------------------------------------------------------*/

/**
 * Create a new blog post
 * POST /posts.json generates an auto-id
 */
export async function createPost(post) {
  // post = { title, body, authorUid, authorName, createdAt }
  const res = await fetch(`${BASE_DB_URL}/posts.json`, {
    method: "POST",
    headers: jsonHeaders,
    body: JSON.stringify(post),
  });
  return res.json(); // returns { name: "<auto-id>" }
}

/**
 * Fetch all posts sorted by "createdAt desc"
 */
export async function fetchPosts() {
  const res = await fetch(`${BASE_DB_URL}/posts.json`);
  const data = await res.json();

  if (!data) return [];

  return Object.entries(data)
    .map(([id, val]) => ({ id, ...val }))
    .sort((a, b) => b.createdAt - a.createdAt);
}

/**
 * Fetch a single post by ID
 */
export async function fetchPostById(id) {
  const res = await fetch(`${BASE_DB_URL}/posts/${id}.json`);
  return res.json();
}

/**
 * Update a post (PATCH update)
 */
export async function updatePost(id, updateObj) {
  const res = await fetch(`${BASE_DB_URL}/posts/${id}.json`, {
    method: "PATCH",
    headers: jsonHeaders,
    body: JSON.stringify(updateObj),
  });

  return res.json();
}
