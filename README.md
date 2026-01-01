# React Admin Dashboard

A modern and responsive admin dashboard built with React, featuring a beautiful UI with Tailwind CSS and advanced features for product management.

## 🚀 Features

- 🎨 Modern UI with glassmorphism design
- 📱 Fully responsive layout
- 🎯 Complete product management (CRUD operations)
- 📊 Analytics dashboard
- 👤 Profile management
- ⚙️ Settings panel
- 🔔 Real-time notifications
- 🌙 Collapsible sidebar navigation

## 🛠️ Tech Stack

- React 19
- React Router DOM 7
- Tailwind CSS
- Lucide React Icons
- JSON Server
- Framer Motion

## 🚦 Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Clone the repository:

```bash
git clone <your-repository-url>
cd react3
```

2. Install dependencies:

```bash
npm install
```

3. Start the JSON Server (for API):

```bash
npx json-server --watch DB/db.json --port 3000
```

4. Start the development server:

```bash
npm start
```

Your app will be available at `http://localhost:3001`.

## 📁 Project Structure

```
├── DB/
│   └── db.json              # JSON Server database
├── public/                  # Static files
└── src/
    ├── components/          # React components
    │   ├── AddProduct.js
    │   ├── Analytics.js
    │   ├── Edit.js
    │   ├── Home.js
    │   ├── Layout.js
    │   ├── Notifications.js
    │   ├── Products.js
    │   ├── Profile.js
    │   ├── Settings.js
    │   ├── SideBar.js
    │   └── View.js
    ├── App.js               # Main app component
    └── index.js             # Entry point
```

## 🎯 Features in Detail

### Product Management

- View products in grid/list layout
- Add new products
- Edit existing products
- Delete products
- Detailed product views

### Dashboard

- Overview statistics
- Recent activity tracking
- Top products display
- Quick actions menu

### User Profile

- View/edit profile information
- Profile picture management
- Security settings
- Activity history

### Settings Panel

- Application preferences
- Theme customization
- Notification settings
- Security options

### Notifications

- Real-time notifications
- Filter by type
- Mark as read/unread
- Notification history

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🙏 Acknowledgments

- Tailwind CSS for the utility-first CSS framework
- Lucide Icons for beautiful icons
- JSON Server for the mock backend
- Create React App for the initial project setup

## 📸 Screenshots

![Profile Page](<Screenshot from 2025-08-23 23-36-43.png>)
![Products Page](<Screenshot from 2025-08-23 23-37-05.png>)

![Products Details](<Screenshot from 2025-08-23 23-37-35.png>)

![Editing Page](<Screenshot from 2025-08-23 23-37-50.png>)
![Add New Product](<Screenshot from 2025-08-23 23-38-11.png>)

## 📞 Contact

Alaa Abdullah -
Email : alaaabdullah173@gmail.com
Project Link:(https://github.com/AlaaAbdullah244/PanelX)

---

Made with ❤️ using React and Tailwind CSS
