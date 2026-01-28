// Remember this it is asked in interview:

// 🔹 package.json

// The blueprint of your Node.js project.

// Stores:

// Project name, version, description

// Scripts (npm start, npm run dev, etc.)

// Dependencies (e.g., "express": "^4.18.2")

// 👉 It’s what you (and other devs) look at to know what your project needs.

// 🔹 package-lock.json

// The exact dependency map of your project.

// Stores:

// The precise version of every package installed (even sub-dependencies).

// Ensures everyone installing your project gets the same versions (avoids "works on my machine" problems).

// 👉 It’s what npm uses to make sure installs are reproducible and consistent.

// ✅ In short:

// package.json → What you asked for

// package-lock.json → What you actually got


console.log("Express installed successfully...");