# ⏱️ Windows Working Timer

> **A friendly tool to help you set healthy computer schedules, prevent late-night overworking, and get a good night's sleep.**
>
> 🌐 **Live Web App:** [https://thisiskakak.github.io/windows-working-timer/](https://thisiskakak.github.io/windows-working-timer/)

---

## 💡 Why Was This App Created?

When we work or play on the computer, it is very easy to lose track of time—especially late at night. Staying up too late in front of a glowing screen can:
- 😴 **Make us tired and sleepy:** Lack of proper sleep makes our bodies and eyes feel exhausted.
- 🧠 **Cause burnout and stress:** Working without a clear stopping point makes it harder to focus the next day.
- ⚠️ **Make ordinary alarms easy to ignore:** Simple pop-up reminders are easy to snooze when we are in the middle of a task.

**Windows Working Timer** is here to help! It acts as a gentle yet firm helper that automatically turns off your Windows computer at bedtime and keeps it locked until morning. This gives you a clear, healthy boundary so you can close your computer, rest well, and wake up energized.

---

## ✨ Key Features

| Feature | What It Does (In Simple Words) |
|---|---|
| ⏰ **Bedtime & Wake-Up Schedule** | Pick the exact time your computer should turn off at night (e.g. `23:05`) and when you can log back in the next morning (e.g. `06:00`). |
| 🔌 **Power Choices** | Choose what your computer does at bedtime: **Turn Off** completely (Shutdown), **Save & Sleep** (Hibernate), or **Sign Out** (Logout). |
| 🔒 **Bedtime Login Lock** | Automatically locks your Windows user account during the night so you won't be tempted to log back in after hours. |
| 🔔 **Friendly Multi-Stage Reminders** | Gives you gentle notifications at **15 minutes**, **10 minutes**, and **5 minutes** before shutdown so you have plenty of time to save your work. |
| 🔊 **Alarm Sounds & Custom Audio** | Play pleasant built-in chimes (*Gentle Harmonic Chime*, *Digital Alarm*, *Warning Siren*) or upload your favorite sound file (MP3/WAV/OGG) with custom volume. |
| ⚡ **1-Click Windows Setup** | Generates a simple helper script (`.bat`) that configures Windows Task Scheduler for you with just one click—no complex technical steps! |
| 🌓 **Light & Dark Theme** | Easily switch between a crisp Light Mode and a calm Dark Mode that is soft and comfortable on your eyes. |
| 🛡️ **100% Private & Safe** | Runs entirely in your web browser and on your own computer. No accounts, no remote servers, and zero tracking. Your settings stay with you. |

---

## 📸 Screenshots

![Image 1](public/images/Screenshot-1.png) 
![Image 2](public/images/Screenshot-2.png)

---

## ⚙️ How Does It Work?

The app works in two helpful layers:

### 1. Web Dashboard Mode (Live Helper)
- Keeps track of time with a big, clear digital countdown on your screen.
- Plays your chosen sound alarm and shows desktop reminder pop-ups as bedtime approaches.

### 2. Windows System Mode (Works Even When Browser Is Closed)
- The app creates a small, safe `.bat` file that tells Windows: *"Please turn off at my bedtime, and keep my account locked until morning."*
- **The best part:** Once installed, it continues to protect your schedule even if your browser is closed or if you restart your computer!

---

## 🚀 How to Use (Simple 3 Steps)

### Step 1: Set Your Schedule
Open the dashboard and configure:
1. Your **Mandatory Off Time** (for example: `23:05` / 11:05 PM)
2. Your **Allowed Login Time** (for example: `06:00` / 6:00 AM)
3. Your preferred power action (**Shutdown**, **Hibernate**, or **Logout**)

### Step 2: Download the Helper Script
Click the blue button **"Apply to Windows (1-Click)"**, then click **"Download Setup Script (.bat)"**.

### Step 3: Run the Script
Find the downloaded `setup-windows-timer.bat` file in your Downloads folder, **right-click it**, and choose **"Run as administrator"**. That's all! 🎉

> 💡 **Want to turn it off or change your mind?**
> You can easily reset everything! Just open the modal again, click **"Download Disable Script (.bat)"**, and run that file as Administrator. Your computer will immediately return to normal 24/7 access.

---

## 🛠️ Built With

- **Web Framework:** React 19 & TypeScript (fast, reliable, and modern)
- **Design & UI:** Material UI (MUI v9) (clean and friendly buttons and cards)
- **Audio Engine:** Web Audio API (smooth sound synthesizer and custom audio player)
- **System Integration:** Windows Task Scheduler & Native Batch Commands (`schtasks`, `net user`)

---

## 📄 License & Usage Rules

This project is licensed under the **Creative Commons Attribution-NonCommercial 4.0 International (CC BY-NC 4.0)** and **PolyForm Noncommercial 1.0.0** terms.

### What You Can and Cannot Do (In Plain English):

- ✅ **Free to use for yourself and your daily work:** You are welcome to use this app freely for personal tasks, office work, or at your company to help yourself and your team stay well-rested.
- ✅ **Free to change and improve the code:** You can freely modify the code, add new features, or customize it to fit your needs.
- ❌ **No selling the code:** You **cannot sell, resell, or charge money** for this software or its source code. Please keep it free and accessible for everyone!
