# WhatTheDUK

WhatTheDUK is a Reddit-like web application designed exclusively for the Digital University of Kerala (DUK). This platform allows students to engage in discussions, create communities, and share posts in a trendy and minimalist interface.

## Features

- **Login Authentication**: Students can log in using their duk.ac.in email addresses. Only users with this domain are allowed access.
- **User Profiles**: Each student has a profile that includes a nickname and photo.
- **Anonymous Discussions**: Students can start or engage in discussion threads anonymously.
- **Community Creation**: Users can create and join communities based on their interests, allowing for tailored discussions.
- **Search Functionality**: Users can search for communities and posts, with options for private or public visibility of posts.
- **Trendy Interface**: The application features a dark mode design to create a comfortable and informal environment for students.

## Project Structure

```
TEST_DUK
├── public
│   └── index.html
├── src
│   ├── assets
│   ├── components
│   │   ├── Auth
│   │   │   └── Login.tsx
│   │   ├── Profile
│   │   │   └── Profile.tsx
│   │   ├── Threads
│   │   │   └── ThreadList.tsx
│   │   ├── Communities
│   │   │   └── CommunityList.tsx
│   │   ├── Search
│   │   │   └── SearchBar.tsx
│   │   └── Layout
│   │       └── Navbar.tsx
│   ├── pages
│   │   ├── Home.tsx
│   │   ├── Login.tsx
│   │   ├── Profile.tsx
│   │   └── Community.tsx
│   ├── styles
│   │   └── darkmode.css
│   ├── App.tsx
│   ├── index.tsx
│   └── react-app-env.d.ts
├── package.json
├── tsconfig.json
└── README.md
```

## Getting Started

1. **Clone the Repository**: 
   ```
   git clone <repository-url>
   cd TEST_DUK
   ```

2. **Install Dependencies**: 
   ```
   npm install
   ```

3. **Run the Application**: 
   ```
   npm start
   ```

4. **Access the App**: Open your browser and navigate to `http://localhost:3000`.

## Contributing

Contributions are welcome! Please feel free to submit a pull request or open an issue for any suggestions or improvements.

## License

This project is licensed under the MIT License.