# RedPulse

RedPulse is a web application designed to connect individuals who need blood donations with volunteers willing to donate. The platform allows users to register as either requestors, volunteers, or both, facilitating a seamless matching process based on locality and blood group.

## Features

- **User Registration and Login**: Users can create accounts by providing their name, contact number, email, blood group, sex, and locality. They can log in as requestors, volunteers, or both.
  
- **Matching Process**: Requestors can submit their information, and the system will analyze it to suggest matching volunteers based on locality and blood group.

- **Notification System**: Once a match is found, requestors receive an email notification, allowing volunteers to privately message them.

- **Volunteer Reward System**: Volunteers earn rewards based on the number of donations they complete:
  - Less than 5 donations: 1 Star
  - 5 to 10 donations: 2 Stars
  - More than 10 donations: 3 Stars
  This reward level is displayed on the volunteer's profile.

## Technologies Used

- **Frontend**: HTML, CSS, JavaScript
- **Backend**: MySQL for database management
- **Color Scheme**: Red, Blue, White, and Black

## Project Structure

```
redpulse
├── src
│   ├── index.html
│   ├── login.html
│   ├── register.html
│   ├── dashboard.html
│   ├── match.html
│   ├── profile.html
│   ├── css
│   │   └── styles.css
│   ├── js
│   │   ├── main.js
│   │   ├── auth.js
│   │   ├── match.js
│   │   └── rewards.js
│   └── assets
│       └── logo.svg
├── db
│   └── schema.sql
├── package.json
└── README.md
```

## Setup Instructions

1. Clone the repository to your local machine.
2. Navigate to the `db` directory and run the `schema.sql` file to set up the MySQL database.
3. Open the `src/index.html` file in your web browser to view the application.
4. Follow the prompts to register or log in.

## Contribution

Contributions are welcome! Please feel free to submit a pull request or open an issue for any enhancements or bug fixes.

## License

This project is licensed under the MIT License.