# Concert Booking App

A mobile application built with **React Native** and **Expo** that allows users to search for live music events via the Ticketmaster API, save their favorite concerts, and simulate a seat reservation system using custom allocation algorithms.

-----

## 📺 Project Demo

Click the video below to watch the application in action:

[Video](https://www.youtube.com/watch?v=gjG5YHrm2WI)

-----

## 🚀 Features

  * **Live Event Search:** Fetches real-time music event data using the **Ticketmaster Discovery API**.
  * **Event Details:** View comprehensive information, including venue name, date, address, ticket price ranges, and available seating capacity.
  * **"My Events" List:** Save specific events to a local list to manage your upcoming concerts.
  * **Smart Seat Reservation:** A specialized booking engine that offers two modes:
      * **Gather (Sit Together):** Logic to find and reserve a specific number of adjacent seats in a single row.
      * **Scatter (Sit Anywhere):** Logic to reserve the required number of seats across different rows if adjacent seating is unavailable.
  * **Dynamic UI:** Smooth navigation between Search, Artist Details, and Personal Event pages.

-----

## 🛠️ Technologies Used

  * **Framework:** [React Native](https://reactnative.dev/) (Class Components)
  * **Environment:** [Expo](https://expo.dev/)
  * **API:** [Ticketmaster Discovery API](https://developer.ticketmaster.com/products-and-docs/apis/discovery-api/v2/)
  * **UI Components:** \* React Native Paper
      * Custom StyleSheets for responsive layout
      * `ScrollView` for event listing

-----

## 🧬 Technical Highlight: Seating Logic

The app uses a 2D array to represent a venue's seating chart. When a user requests $k$ seats, the following algorithms are triggered:

### 1\. Gather Algorithm

Iterates through each row to find a contiguous block of `false` (empty) values equal to the requested amount. If found, it updates the state to `true` (reserved).

### 2\. Scatter Algorithm

If the user doesn't mind sitting apart, this algorithm fills any available empty seats across the entire venue until the requirement is met.

-----

## 📦 Installation & Setup

1.  **Clone the repository:**

    ```bash
    git clone https://github.com/AndreBui1/ConcertBookingApp.git
    ```

2.  **Install dependencies:**

    ```bash
    npm install
    # or
    yarn install
    ```

3.  **API Key:**
    The app currently uses a hardcoded Ticketmaster API key. For production, ensure you replace the `apikey` in the `fetch` call within `App.js` with your own from the [Ticketmaster Developer Portal](https://developer.ticketmaster.com/).

4.  **Run the app:**

    ```bash
    expo start
    ```

-----

## 📂 Project Structure

  * `App.js`: Main logic, state management, and seating algorithms.
  * `components/AssetExample.js`: Modular UI components.
  * `Constants`: Expo constants for status bar handling and device dimensions.

-----

## 🤝 Contributing

Contributions, issues, and feature requests are welcome\! 
-----

**Developed by Andre Bui**
