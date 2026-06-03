# Screenshot
<img width="1912" height="912" alt="Screenshot 2026-05-07 132416" src="https://github.com/user-attachments/assets/dafd1864-7cb6-470d-b2d5-bddbe652b306" />
<img width="1919" height="945" alt="Screenshot 2026-05-07 132442" src="https://github.com/user-attachments/assets/1e01940e-9de5-4ac2-ad28-36756ad3e15d" />
<img width="1918" height="955" alt="Screenshot 2026-05-07 132507" src="https://github.com/user-attachments/assets/54dafa6b-a144-4309-8cfb-0ce7b7b3345c" />
<img width="1918" height="955" alt="Screenshot 2026-05-07 132543" src="https://github.com/user-attachments/assets/70f1e776-60e3-4d44-8a9f-f3f230ead3ec" />
<img width="1919" height="952" alt="Screenshot 2026-05-07 132609" src="https://github.com/user-attachments/assets/9bd1fb0b-f863-4795-bee2-f711958d8d19" />

# 🚀 Custom Node.js HTTP Server

This project is a simple custom HTTP server built using Node.js core modules without using Express.js.  
It serves multiple HTML pages based on different routes and also handles invalid routes with a custom 404 page.

---

# ✨ Features

- 🌐 Create server using Node.js
- 🛣️ Routing without Express.js
- 📄 Serve multiple HTML pages
- ❌ Custom 404 error page
- ⚡ Uses Node.js core modules only
- 🎯 Beginner friendly project

---

# 🛠️ Technologies Used

- 🟢 Node.js
- 📜 JavaScript
- 🌍 HTML

---

# 📦 Modules Used

## 🌐 HTTP Module

Used to create the server.

```js
const http = require("http");
```

## 📂 File System Module

Used to read HTML files.

```js
const fs = require("fs");
```

## 🛤️ Path Module

Used to handle file paths.

```js
const path = require("path");
```

---

# 📁 Project Structure

```bash
project-folder/
│
├── server.js
│
├── pages/
│   ├── index.html
│   ├── about.html
│   ├── service.html
│   ├── contact.html
│   └── 404.html
│
└── README.md
```

---

# ⚙️ How It Works

The server checks the requested URL using `req.url`.

According to the route, it loads the correct HTML page.

## 🔗 Example Routes

| Route | Page |
|------|------|
| / | index.html |
| /about | about.html |
| /service | service.html |
| /contact | contact.html |
| Invalid Route | 404.html |

---

# 📥 Installation

## 1️⃣ Install Node.js

Download Node.js from the official website:

https://nodejs.org

---

## 2️⃣ Open Project Folder

Open terminal inside the project folder.

---

## 3️⃣ Run Server

```bash
node server.js
```

---

# ▶️ Server Output

After running the server:

```bash
Server running on 8000
```

---

# 🌍 Open In Browser

## 🏠 Home Page

```txt
http://localhost:8000/
```

## ℹ️ About Page

```txt
http://localhost:8000/about
```

## 🛠️ Service Page

```txt
http://localhost:8000/service
```

## 📞 Contact Page

```txt
http://localhost:8000/contact
```

---

# ❗ Error Handling

- 🚫 If page is not found, `404.html` is displayed.
- ⚠️ If server cannot read the file, it returns:

```txt
Internal Server Error
```

---

# 📚 Concepts Learned

This project helps in understanding:

- 🟢 Node.js basics
- 🌐 Creating HTTP server
- 🛣️ Routing
- 📂 File handling
- 🔄 Request and response cycle
- 📡 Status codes
- 💻 Backend fundamentals

---

# 👨‍💻 Author

Saiyam Doshi
