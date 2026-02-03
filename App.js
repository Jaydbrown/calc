import { useState, useEffect } from 'react';
import { SafeAreaView, StyleSheet, Text, View, TouchableOpacity } from 'react-native';

const buttons = [
  ['AC', '+/-', '%', '/'],
  ['7', '8', '9', 'x'],
  ['4', '5', '6', '-'],
  ['1', '2', '3', '+'],
  ['0', '.', '='],
]

const App = () => {
  const [input, setInput]  = useState('');
  const [ result, setResult] = useState('')

  useEffect(() => {
    try {
      if (input) {
        let finalInput = input.replace(/x/g, '*').replace(/÷/g, '/');
        const evalResult = eval(finalInput);
        setResult(evalResult.toString())
      }
      else {
        setResult('');
      }
    }
    catch (e) {
      setResult('');
    }
  }, [input])


const handlePress = (btn) => {
  if (btn ==='AC'){
    setInput('');
    setResult('');
  } else if  (btn === '=') {
    setInput(result);
  } else if (btn === '+/-') {
    if (input.startsWith('-')) setInput(input.substring(1));
    else setInput('-' + input);
  } else if (btn === '%') {
    setInput((prev) => prev + '/100');
  } else {
    setInput((prev) => prev + btn);
  }
};

 return (
  <SafeAreaView style={styles.container}>
    <View style={styles.display}>
      <Text style={styles.inputText}>
        {input || '0'}
      </Text>
      <Text style={styles.resultText}>
        {result ? '= ' + result : ' '}
      </Text>
    </View>
    <View style={styles.grid}>
      {buttons.map((row, rowIndex) => (
        <View key={rowIndex} style={styles.row}>
        {row.map((btn, colIndex)=> (
          <TouchableOpacity
          key={colIndex}
          style={[styles.btn, btn === '=' && styles.btnEquals, btn === '0' && styles.btnWide]}
          onPress={() => handlePress(btn)}>
            <Text style={[styles.btnText, btn === '=' && styles.btnTextEquals]}>{btn}</Text>
          </TouchableOpacity>
        ))}
        </View>
      ))}
    </View>
  </SafeAreaView>
 );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1a1a2e',
    justifyContent: 'flex-end',
    paddingBottom: 40,
  },
  display: {
    padding: 24,
    alignItems: 'flex-end',
    marginBottom: 20,
  },
  inputText: {
    fontSize: 48,
    color: '#ffffff',
    fontWeight: '300',
  },
  resultText: {
    fontSize: 22,
    color: '#e94560',
  },
  grid: {
    paddingHorizontal: 20,
    gap: 12,
  },
  row: {
    flexDirection: 'row',
    gap: 12,
  },
  btn: {
    flex: 1,
    height: 68,
    borderRadius: 16,
    backgroundColor: '#22223a',
    alignItems: 'center',
    justifyContent: 'center',
  },
  btnText: {
    fontSize: 24,
    color: '#e0e0f0',
  },
  btnEquals: {
    backgroundColor: '#e94560',
  },
  btnTextEquals: {
    color: '#ffffff',
    fontWeight: '700',
  },
  btnWide: {
    flex: 2,
  },
});

export default App;