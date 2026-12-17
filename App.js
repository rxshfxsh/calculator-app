import { useState } from 'react';
import { StyleSheet, View, Text, TouchableOpacity, ScrollView } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
// start of code///////
// here are the references that helped me with this assignment: 
// https://www.geeksforgeeks.org/react-native/build-a-calculator-using-react-native/
// https://www.freecodecamp.org/news/how-to-build-a-calculator-app-using-react-native-a-step-by-step-tutorial/

export default function App() {
  // the values of the calculator and the behaviour on the screen is stored in these variables
  const [displayResultValue, setResultValue] = useState('');
  const [storedFirstNumber, setFirstNumber] = useState('');
  const [chosenOperator, setOperator] = useState('');
  const [secondNumberWaiting, setSecondNumberWaiting] = useState(false);
  const [historyCalculation, setHistoryCalculation] = useState('');
  const [calculationHistoryList, setCalculationHistoryList] = useState([]);
  const [wasJustCalc, setWasJustCalc] = useState(false);
  const [calcHistoryShow, setcalcHistoryShow] = useState(false);

  //in this function, the basic artihmetic calculations are done where it will first check which operator has been selected and then based on the 2 chosen numbers, it wil perform the calculations.
  const calculateAnswer = (numberChosenOne, numberChosenTwo, pickedCalcOperator) => {
    let finalAnswer;

    if (pickedCalcOperator === '+') {
      finalAnswer = numberChosenOne + numberChosenTwo;
    } 
    else if (pickedCalcOperator === '-') {
      finalAnswer = numberChosenOne - numberChosenTwo;
    } 
    else if (pickedCalcOperator === 'x') {
      finalAnswer = numberChosenOne * numberChosenTwo;
    } 

    // when it comes to performing division between 2 numbers, a number cannot be divided by 0 as it will result in division by 0 error, hence, when a user tries to divide a number by 0, the calculator will display 'Error'
    else if (pickedCalcOperator === '÷') {
      if (numberChosenTwo === 0) {
        finalAnswer = 'Error';
      } 
      // if the user is not trying to divide a number by 0, then the division calculation will carry out normally where the first chosen number will be divided by the second chosen number
      else {
        finalAnswer = numberChosenOne / numberChosenTwo;
      }
    }

    // then the final answer will be returned
    return finalAnswer;
  };

  // for this function, it handles how the numbers display on the calculator. for instance, if a user is trying to enter many decimal points for the same number, it will stop the user from doing so. also, after the operator symbol has been added or if the calculation is complete, it will start with a new number
  const numHandling = (num) => {
    if (num === '.' && displayResultValue.includes('.') && !wasJustCalc) {
      return;
    }

    if (secondNumberWaiting || wasJustCalc) {
      setResultValue(num);
      setSecondNumberWaiting(false);
      setWasJustCalc(false);
    } 
    else {
      setResultValue(displayResultValue + num);
    }
  };

  // this is for the clear button where it will clear the display, selected operator, the stored number & calculation that are currently shown on the screen. so it will reset the display of the calculator to its starting state
  const clearHandling = () => {
    setResultValue('');
    setFirstNumber('');
    setOperator('');
    setSecondNumberWaiting(false);
    setHistoryCalculation('');
    setWasJustCalc(false);
  };

  //when a calculation has been completed, it will clear the display. however, if the calculation is not complete yet, only the last character will be removed.
  const bckSpcHandling = () => {
    if (wasJustCalc) {
      setResultValue('');
      setWasJustCalc(false);
    } 
    else {
      setResultValue(displayResultValue.slice(0, -1));
    }
  };

  // this will convert the current value that is displayed in the calculator into a percentage
  const percHandling = () => {
    if (displayResultValue === '') {
      return;
    }

    const percentageValue = parseFloat(displayResultValue) / 100;

    setHistoryCalculation(displayResultValue + '%');
    setResultValue(percentageValue.toString());
    setWasJustCalc(true);
  };

  // this will store the first number and the selected operator, then it will prepare to get the second number so that the calculation can take place later on when the user presses the equal button
  const operatorHandling = (pickedCalcOperator) => {
    // this will prevent the user from entering an operator before entering an number
    if (displayResultValue === '') {
      return;
    }

    setFirstNumber(displayResultValue);
    setOperator(pickedCalcOperator);
    setHistoryCalculation(displayResultValue + ' ' + pickedCalcOperator);
    setSecondNumberWaiting(true);
    setWasJustCalc(false);
  };

  // when the user presses the = symbol, the calculation will be finalised. the values that has been stored will first be converted into number, then the calculation will be carried out. after that, the display will be updated with the result and this calculation will be stored inside the calculation history tab
  const handleEqual = () => {

    // if the user happens to miss out on the required values, then the calculation will not take place
    if (storedFirstNumber === '' || chosenOperator === '' || displayResultValue === '') {
      return;
    }

    // the numbers that the user has chosen will be in the strings data type. hence, it will be converted into number before the artithmetic operations can be carried out
    const numberChosenOne = parseFloat(storedFirstNumber);
    const numberChosenTwo = parseFloat(displayResultValue);

    // this will obtain the final answer for the calculation between the user's chosen numbers and the operator.
    const answer = calculateAnswer(numberChosenOne, numberChosenTwo, chosenOperator);
    const fullCalculation =
      storedFirstNumber + ' ' + chosenOperator + ' ' + displayResultValue + ' =';

    const newItemInHist = fullCalculation + ' ' + answer;

    setHistoryCalculation(fullCalculation);
    setResultValue(answer.toString());

    // the calculation that has been recently done will be stored at the top of the list
    setCalculationHistoryList([
      newItemInHist,
      ...calculationHistoryList,
    ]);

    // here, the state of the calculator will be reset so that when the user enters a new number, a new calculation can begin
    setFirstNumber('');
    setOperator('');
    setSecondNumberWaiting(false);
    setWasJustCalc(true);
  };

  // this is the helper function that will be used to create calcualtor buttons
  const drawCalcButton = (text, styleOfButton, styleOfText, actionOfButton) => {
    return (
      <TouchableOpacity
        activeOpacity={0.6}
        style={styleOfButton}
        onPress={actionOfButton}
      >
        <Text style={styleOfText}>{text}</Text>
      </TouchableOpacity>
    );
  };
  
  // this is the next helper function that will be used to create the operator buttons with the gradient style
  const drawCalcOperatorButton = (text, styleOfButton, actionOfButton) => {
    return (
      <TouchableOpacity
        activeOpacity={0.6}
        style={[styleOfButton, styles.stylForOperBt]}
        onPress={actionOfButton}
      >
        <LinearGradient
          colors={['#60A5FA', '#2563EB', '#1E40AF']}
          style={styles.styForGradBt}
        >
          <Text style={[styles.stylingForButtonText, 
                        styles.stylingForWhiteTextButton]}>
            {text}
          </Text>
        </LinearGradient>
      </TouchableOpacity>
    );
  };

  return (
    // this creates the gradient background for the calculator
    <LinearGradient
      colors={['#001F54', '#034078', '#1282A2', '#0A9396']}
      style={styles.styForContainer}
    >
    {/* this button is used to view the history tab of previous calculations and then go back to the main calculator page*/}
      <View style={styles.stylForBarTop}>
        <TouchableOpacity onPress={() => setcalcHistoryShow(!calcHistoryShow)}>
          <Text style={styles.stylForHistBt}>
            {calcHistoryShow ? 'Calculator' : 'History'}
          </Text>
        </TouchableOpacity>
      </View>

      {/* here, the history of previous calculations will be displayed when the history tab is selected*/}
      {calcHistoryShow ? (
        <View style={styles.stylForHistTab}>
          <Text style={styles.stylForHisTitle}>Calculation History</Text>

          <ScrollView>
            {calculationHistoryList.length === 0 ? (
              <Text style={styles.stylForEmpHistTxt}>No calculations yet</Text>
            ) : (
              calculationHistoryList.map((item, index) => (
                <View key={index} style={styles.stylForHistItm}>
                  <Text style={styles.stylForHistItmText}>{item}</Text>
                </View>
              ))
            )}
          </ScrollView>
        </View>
      ) : (
        <>

        {/* here, the current calcualtion and the result is displayed.*/}
          <View style={styles.stylForDispCtn}>
            <Text style={styles.stylForHistTxt}>{historyCalculation}</Text>
            <Text style={styles.stylForDispTxt}>{displayResultValue || '0'}</Text>
          </View>

          {/* these are the buttons of the calculator for the first row*/}
          <View style={styles.stylForRow}>
            {drawCalcButton('AC', styles.stylForBtRw1, styles.stylingForButtonText, clearHandling)}
            {drawCalcButton('C', styles.stylForBtRw1, styles.stylingForButtonText, bckSpcHandling)}
            {drawCalcButton('%', styles.stylForBtRw1, styles.stylingForButtonText, percHandling)}
            {drawCalcOperatorButton('÷', styles.stylForBtRw1, () => operatorHandling('÷'))}
          </View>

          {/* these are the buttons of the calculator for the row containing 7, 8, 9 and X for multiplication symbol*/}
          <View style={styles.stylForRow}>
            {drawCalcButton('7', styles.stylForBt, [styles.stylingForButtonText, 
                                             styles.stylingForWhiteTextButton], () => numHandling('7'))}
            {drawCalcButton('8', styles.stylForBt, [styles.stylingForButtonText, 
                                             styles.stylingForWhiteTextButton], () => numHandling('8'))}
            {drawCalcButton('9', styles.stylForBt, [styles.stylingForButtonText, 
                                             styles.stylingForWhiteTextButton], () => numHandling('9'))}
            {drawCalcOperatorButton('x', styles.stylForBt, () => operatorHandling('x'))}
          </View>

          {/* these are the buttons of the calculator for the row containing 4, 5, 6 and - for subtraction symbol*/}
          <View style={styles.stylForRow}>
            {drawCalcButton('4', styles.stylForBt, [styles.stylingForButtonText, 
                                             styles.stylingForWhiteTextButton], () => numHandling('4'))}
            {drawCalcButton('5', styles.stylForBt, [styles.stylingForButtonText, 
                                             styles.stylingForWhiteTextButton], () => numHandling('5'))}
            {drawCalcButton('6', styles.stylForBt, [styles.stylingForButtonText, 
                                             styles.stylingForWhiteTextButton], () => numHandling('6'))}
            {drawCalcOperatorButton('-', styles.stylForBt, () => operatorHandling('-'))}
          </View>

          {/* these are the buttons of the calculator for the row containing 1, 2, 3 and + for addition symbol*/}
          <View style={styles.stylForRow}>
            {drawCalcButton('1', styles.stylForBt, [styles.stylingForButtonText, 
                                             styles.stylingForWhiteTextButton], () => numHandling('1'))}
            {drawCalcButton('2', styles.stylForBt, [styles.stylingForButtonText, 
                                             styles.stylingForWhiteTextButton], () => numHandling('2'))}
            {drawCalcButton('3', styles.stylForBt, [styles.stylingForButtonText, 
                                             styles.stylingForWhiteTextButton], () => numHandling('3'))}
            {drawCalcOperatorButton('+', styles.stylForBt, () => operatorHandling('+'))}
          </View>

          {/* these are the buttons of the calculator for the row containing 0, decimal point and the equal button, =*/}
          <View style={styles.stylForRow}>
            {drawCalcButton('0', [styles.stylForBt, 
                              styles.posBtZero], [styles.stylingForButtonText, 
                                                   styles.stylingForZeroButton], () => numHandling('0'))}
            {drawCalcButton('.', styles.stylForBt, [styles.stylingForButtonText, 
                                             styles.stylingForWhiteTextButton], () => numHandling('.'))}
            {drawCalcOperatorButton('=', styles.stylForBt, handleEqual)}
          </View>
        </>
      )}
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  // this is the styling for the main container of the screen
  styForContainer: {
    flex: 1,
    paddingHorizontal: 8,
    paddingBottom: 8,
  },

// this is the styling for the top bar of the history tab button
  stylForBarTop: {
    marginTop: 50,
    alignItems: 'flex-end',
    paddingHorizontal: 12,
  },

// this is the styling for the history tab button
  stylForHistBt: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
    backgroundColor: 'rgba(255,255,255,0.15)',
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 20,
  },

// this is the styling for the display container that shows the current result
  stylForDispCtn: {
    flex: 1,
    justifyContent: 'flex-end',
    alignItems: 'flex-end',
    marginBottom: 16,
    marginTop: 16,
    padding: 20,
    borderRadius: 25,
    backgroundColor: 'rgba(255,255,255,0.08)',
  },

// this is the styling for the smaller text showing the calculation history
  stylForHistTxt: {
    fontSize: 24,
    color: '#BFD7EA',
    marginBottom: 10,
  },
  // this is the styling for the main display text for the calculation in the screen
  stylForDispTxt: {
    fontSize: 64,
    color: '#fff',
  },

  // this is the styling for the calculation history screen
  stylForHistTab: {
    flex: 1,
    marginTop: 16,
    marginBottom: 16,
    padding: 20,
    borderRadius: 25,
    backgroundColor: 'rgba(255,255,255,0.08)',
  },

  // this is the styling for title of the history screen
  stylForHisTitle: {
    fontSize: 28,
    color: '#fff',
    fontWeight: '700',
    marginBottom: 20,
  },

// this is the styling for the text when there is no history of previous calculations
  stylForEmpHistTxt: {
    fontSize: 18,
    color: '#BFD7EA',
  },

  // this is the styling for the container for each previous calculation item
  stylForHistItm: {
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255,255,255,0.2)',
    paddingVertical: 16,
  },

// this is the text styling for the saved calculation items
  stylForHistItmText: {
    fontSize: 22,
    color: '#fff',
  },

  // this is the styling for each row of the calculator buttons
  stylForRow: {
    flexDirection: 'row',
    marginBottom: 8,
  },

// this is the styling for main buttons (number)
  stylForBt: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(31,41,55,0.85)',
    marginHorizontal: 4,
    height: 80,
    borderRadius: 160,

    shadowColor: '#ffffff',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.18,
    shadowRadius: 4,
    elevation: 8,
  },

// this is the styling for the buttons at the top row
  stylForBtRw1: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(209,213,219,0.9)',
    marginHorizontal: 4,
    height: 80,
    borderRadius: 160,

    shadowColor: '#ffffff',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 8,
  },

  // this is the styling to make the background transparent for the operator buttons
  stylForOperBt: {
    backgroundColor: 'transparent',
    shadowColor: '#60A5FA',
  },

  // this is the styling to add the gradient background for the operator buttons
  styForGradBt: {
    width: '100%',
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 160,
    
  },

  // this is the styling for the button text
  stylingForButtonText: {
    fontWeight: '600',
    fontSize: 32,
    color: '#000',
    
  },

// this is the styling to change the text colour of button to white
  stylingForWhiteTextButton: {
    color: '#fff',
  },

  // this is the styling to make the zero button wider
  posBtZero: {
    flex: 2,
    justifyContent: 'center',
    alignItems: 'flex-start',
  },

// this is the styling for the zero button
  stylingForZeroButton: {
    color: '#fff',
    paddingLeft: 40,
  },
});
// end of code