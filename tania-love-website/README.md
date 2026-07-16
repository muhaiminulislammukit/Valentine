# 💕 Romantic Website for Dr. Tania Afroge

A beautiful, premium, and emotionally touching romantic website created with love.

## 🌟 Features

- 🔐 **Romantic Login Page** - Password-protected with beautiful animations
- ❤️ **Home Section** - Animated glowing title with floating hearts
- 👧 **Childhood Memories** - Emotional storytelling with smooth animations
- 💑 **Our Relationship** - Love pillars with elegant typography
- 😔 **Missing Her Section** - Night theme with rain effect
- 💓 **My Feelings** - Heartbeat animation and emotional cards
- 📸 **Photo Gallery** - Responsive grid with lightbox popup
- 💕 **Floating Hearts** - Continuous romantic animation
- 🎵 **Background Music** - With play/pause control
- 📱 **Fully Responsive** - Works on all devices

## 🔑 Default Password

The default password is: `iloveyou`

(You can change this in `script.js` - look for `CONFIG.password`)

## 📁 Project Structure

```
tania-love-website/
├── index.html      # Main HTML file
├── style.css       # All styles and animations
├── script.js       # JavaScript functionality
└── README.md       # This file
```

## 🎨 Customization

### Change Password
Open `script.js` and modify:
```javascript
const CONFIG = {
    password: 'your-new-password',  // Change this
    ...
};
```

### Add Real Photos
In `index.html`, find the gallery section and replace placeholder images:
```html
<div class="gallery-image placeholder-image me">
```
Replace with:
```html
<img src="your-photo.jpg" alt="Description" class="gallery-image">
```

### Change Background Music
In `index.html`, find the audio element and replace the source:
```html
<audio id="bg-music" loop>
    <source src="your-romantic-song.mp3" type="audio/mpeg">
</audio>
```

### Customize Colors
In `style.css`, modify the CSS variables at the top:
```css
:root {
    --primary-pink: #ff6b9d;
    --secondary-pink: #ff8fab;
    --deep-red: #c9184a;
    /* ... more colors */
}
```

---

# 🌐 Live Hosting Instructions

## Option 1: GitHub Pages (Free & Easy)

### Step 1: Create a GitHub Account
1. Go to [github.com](https://github.com)
2. Click **"Sign up"**
3. Enter your email, create a password, and choose a username
4. Verify your email address

### Step 2: Create a New Repository
1. Click the **"+"** icon in the top right corner
2. Select **"New repository"**
3. Name it: `tania-love-website` (or any name you prefer)
4. Make sure **"Public"** is selected
5. Click **"Create repository"**

### Step 3: Upload Your Files
1. On your new repository page, click **"uploading an existing file"**
2. Drag and drop all your files:
   - `index.html`
   - `style.css`
   - `script.js`
   - Any images or music files
3. Write a commit message: "Initial upload"
4. Click **"Commit changes"**

### Step 4: Enable GitHub Pages
1. Go to your repository **Settings** (tab at the top)
2. Scroll down to **"Pages"** in the left sidebar
3. Under **"Source"**, select **"main"** branch
4. Click **"Save"**
5. Wait 1-2 minutes for deployment

### Step 5: Get Your Live Link
Your website will be live at:
```
https://YOUR-USERNAME.github.io/tania-love-website/
```

---

## Option 2: Netlify (Drag & Drop - Super Easy!)

### Method A: Drag & Drop (Easiest)
1. Go to [netlify.com](https://netlify.com)
2. Sign up for free (you can use GitHub, Gmail, or email)
3. Once logged in, you'll see **"Sites"** tab
4. Scroll down to find **"Drag and drop your site output folder here"**
5. Create a folder on your computer with all your files
6. Drag that folder onto Netlify
7. **Done!** You'll get a random URL like `random-name-123.netlify.app`

### Method B: Connect GitHub Repository
1. Sign in to Netlify with your GitHub account
2. Click **"New site from Git"**
3. Choose **"GitHub"**
4. Select your `tania-love-website` repository
5. Click **"Deploy site"**
6. Wait for deployment (usually less than a minute)

### Customize Your URL
1. Go to **Site settings**
2. Click **"Change site name"**
3. Enter something like: `tania-love` 
4. Your new URL: `tania-love.netlify.app`

---

## Option 3: Vercel (Also Free)

1. Go to [vercel.com](https://vercel.com)
2. Sign up with GitHub
3. Click **"New Project"**
4. Import your GitHub repository
5. Click **"Deploy"**
6. Get your live URL!

---

## 🔧 Troubleshooting

### Music Not Playing Automatically
Modern browsers block autoplay. The website handles this by:
- Showing a music control button
- Users need to click to start music

### Images Not Loading
- Make sure image file names have no spaces
- Use lowercase file extensions (`.jpg`, not `.JPG`)
- Check file paths are correct

### Website Not Updating After Changes
- Clear your browser cache (Ctrl + Shift + R)
- Wait a few minutes for hosting to update

---

## 💖 Made With Love

This website is a token of love, designed to express the deepest feelings for someone special. Every animation, every word, every design choice was made with love in mind.

**For Dr. Tania Afroge - My Queen, My Forever 👑❤️**

---

## 📝 License

This project is created with love and is free to use and customize for personal romantic purposes. Spread love! 💕
