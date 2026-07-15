# Native Device Features

A React Native application that allows users to save and manage their favorite places by capturing photos, selecting locations on a map, and storing the information locally. 
This project was built to explore React Native's native device capabilities and local data persistence.

# Overview

The Favorite Places App enables users to create a personal collection of memorable locations.
Each place can include a title, a photo taken with the device camera, and a geographic location selected through the device's GPS or an interactive map.
This project focuses on integrating native device features while building a scalable React Native application.

# Features

- Add new favorite places
- Capture photos using the device camera
- Select locations using GPS
- Choose locations from an interactive map
- View saved places
- View place details
- Store data locally using SQLite
- Responsive UI
- Cross-platform support (iOS & Android)

# Built With

- React Native
- Expo
- React Navigation
- JavaScript (ES6+)
- React Hooks
- Expo Camera
- Expo Location
- React Native Maps
- SQLite

# What I Learned

- Working with native device features
- Accessing the device camera
- Requesting and handling location permissions
- Retrieving the user's current location
- Displaying interactive maps
- Selecting locations on a map
- Local data persistence with SQLite
- File system management
- React Navigation
- Form handling
- Reusable component architecture
- Responsive mobile UI

# Project Structure

NativeDeviceFeatures/
│
├── components/
│   ├── Places/
│   │   ├── ImagePicker.js
│   │   ├── LocationPicker.js
│   │   ├── PlaceForm.js
│   │   ├── PlaceItem.js
│   │   └── PlacesList.js
│   │
│   └── ui/
│       ├── Button.js
│       ├── IconButton.js
│       └── OutlinedButton.js
│
├── constants/
│   └── colors.js
│
├── models/
│   └── place.js
│
├── screens/
│   ├── AddPlace.js
│   ├── AllPlaces.js
│   ├── Map.js
│   └── PlaceDetails.js
│
├── util/
│   ├── database.js
│   └── Location.js
│
├── App.js
├── app.json
├── index.js
├── package.json
├── package-lock.json
├── .gitignore
├── AGENTS.md
├── CLAUDE.md
└── README.md
