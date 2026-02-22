---
description: How to deploy UmarHealth to Vercel
---

# Deployment Guide: UmarHealth on Vercel

Follow these steps to deploy your health tracker to the web.

## 1. Prepare for Deployment
- Ensure you have a [GitHub](https://github.com) account.
- Initialize a git repository if you haven't (locally):
  ```powershell
  git init
  git add .
  git commit -m "UmarHealth: Initial Release"
  ```
- Create a new repository on GitHub and push your code:
  ```powershell
  git remote add origin https://github.com/your-username/sugar-bp-tracker.git
  git branch -M main
  git push -u origin main
  ```

## 2. Deploy on Vercel
- Go to [Vercel](https://vercel.com) and sign up with GitHub.
- Click **Add New** > **Project**.
- **Import** your `sugar-bp-tracker` repository.
- In the **Environment Variables** section, add the following (from your `.env.local`):
  | Key | Value |
  | :--- | :--- |
  | `MONGO_URI` | *Your MongoDB Atlas Connection String* |
  | `JWT_SECRET` | *A random secure string* |
- Click **Deploy**.

## 3. Post-Deployment
- Vercel will provide a `.vercel.app` URL. 
- You can now access **UmarHealth** from any device!

> [!IMPORTANT]
> Make sure your MongoDB Atlas cluster has "Network Access" configured to allow access from anywhere (`0.0.0.0/0`) since Vercel uses dynamic IP addresses.
