
# 📱 React Native Calculator App

A mobile calculator application developed using **React Native, JavaScript, and Expo** as part of a university Mobile Development module.

The application provides essential arithmetic functions, an interactive calculator interface, and a calculation history feature. It uses React Hooks for state management and gradient styling for a modern mobile interface.

## 📸 App Screenshots


<table>
  <tr>
    <td align="center" width="33%">
      <img src="screenshots/calculator-home.png" height="360" alt="Calculator Home" />
    </td>
    <td align="center" width="33%">
      <img src="screenshots/calculator-result.png" height="360" alt="Calculation Result" />
    </td>
    <td align="center" width="33%">
      <img src="screenshots/calculator-history.png" height="360" alt="Calculation History" />
    </td>
  </tr>
  <tr>
    <td align="center"><b>Calculator Home</b></td>
    <td align="center"><b>Calculation Result</b></td>
    <td align="center"><b>Calculation History</b></td>
  </tr>
</table>
  

| Screen | Description |
|---|---|
| Calculator Home | Main interface with numerical buttons, arithmetic operators, percentage, clear, and backspace controls. |
| Calculation Result | Displays the completed arithmetic expression and its calculated result. |
| Calculation History | Displays previously completed calculations, with the most recent result appearing first. |

> Screenshots are stored in the screenshots folder.

---

## ✨ Features

### Basic Arithmetic Operations
- Addition (+)
- Subtraction (-)
- Multiplication (×)
- Division (÷)

### Additional Calculator Functions
- Percentage conversion
- Decimal number input
- All Clear (AC) to reset the current calculation
- Backspace (C) to remove the last entered character
- Prevention of duplicate decimal points in a number
- Error display when attempting to divide by zero

### Calculation History
- Stores completed calculations in a history list
- Displays the most recent calculation first
- Allows switching between the calculator and history screens
- Displays an informative message when no calculations have been performed

### User Interface
- Blue-to-teal gradient background
- Gradient-styled arithmetic operator buttons
- Rounded calculator buttons
- Dedicated calculation display
- Scrollable calculation history
- Touch-responsive controls

---

## 🛠️ Technologies Used

| Technology | Purpose |
|---|---|
| JavaScript | Calculator functionality and event handling |
| React Native | Mobile UI development |
| React Hooks (useState) | Managing input, operators, results, and history |
| Expo | React Native development environment |
| expo-linear-gradient | Gradient backgrounds and operator buttons |
| React Native StyleSheet | Component styling and layout |

---

## 📁 Project Structure

~~~text
react-native-calculator-app/
├── App.js
├── README.md
├── screenshots/
│   ├── calculator-home.png
│   ├── calculator-result.png
│   └── calculator-history.png
├── package.json       # Add from the original Expo project
└── app.json           # Add if present in the original project
~~~

---

## ⚙️ How It Works

### 1. Number Input

The calculator uses state variables to store numerical input and track whether the user is entering a new number or continuing an existing calculation.

### 2. Arithmetic Operations

When the user selects an operator, the current number and selected operator are stored. After the second number is entered, pressing the equals button calculates and displays the result.

### 3. Error Handling

The application displays "Error" when the user attempts to divide by zero. It also prevents multiple decimal points in the same number.

### 4. Calculation History

Completed arithmetic operations are stored in an array using React's useState Hook. New calculations are added to the beginning of the array so the newest result appears first.

The user can toggle between the calculator and a scrollable calculation history screen.

### 5. State Management

The app uses useState to manage:
- Current display value
- First operand
- Selected arithmetic operator
- Input transition state
- Current calculation expression
- Completed calculation history
- Calculation completion state
- History screen visibility

---

## 🚀 Running the Application

This project was developed using React Native and Expo.

To run the application, you will need the original Expo project configuration, including its package.json file.

After obtaining the complete project:

~~~bash
npm install
npx expo start
~~~

Follow the Expo instructions to open the application in a compatible simulator or on a mobile device.

> Note: App.js alone demonstrates the application implementation, but the complete Expo project dependencies and configuration are required to run it.

---

## 🧠 Learning Outcomes

This project provided practical experience in:

- Developing mobile applications using React Native
- Implementing interactive user interfaces
- Managing component state with React Hooks
- Handling touch events and user input
- Designing reusable button components
- Implementing arithmetic logic and input validation
- Maintaining and rendering dynamic calculation history
- Styling mobile applications using gradients and Flexbox

---

## 🔮 Future Improvements

Potential enhancements include:

- Adding scientific calculator functions
- Introducing light and dark themes
- Saving calculation history across application restarts
- Improving accessibility and responsive layouts
- Adding automated tests for arithmetic functions
- Implementing more advanced calculation workflows

---

## 📚 References

The following educational resources were referenced during development:

- [GeeksforGeeks — Build a Calculator Using React Native](https://www.geeksforgeeks.org/react-native/build-a-calculator-using-react-native/)
- [freeCodeCamp — React Native Calculator Tutorial](https://www.freecodecamp.org/news/how-to-build-a-calculator-app-using-react-native-a-step-by-step-tutorial/)
  
