import { Text, View, StyleSheet, TouchableOpacity } from 'react-native';
import Button from './button'
import { useState } from 'react';

export default function Calculator() {

    const [displayValue, setDisplayValue] = useState('0')
    const [operator, setOperator] = useState('')
    const [firstValue, setFirstValue] = useState('')

    function handleNumber(num: string) {
        if (displayValue == "0") {
            setDisplayValue(num)
        } else {
            setDisplayValue(displayValue + num)
        }
    }

    function handleOperator(operator: string) {
        if (displayValue != "0"){
            setFirstValue(displayValue)
            setDisplayValue('0')
            setOperator(operator)
        }
    }

    function handleAC() {
        setDisplayValue('0')
        setFirstValue('')
        setOperator('')
    }

    function calculation() {
        const num1 = parseFloat(firstValue)
        const num2 = parseFloat(displayValue)

        if (operator == "+"){
            setDisplayValue((num1 + num2).toString())
        } else if (operator == "-") {
            setDisplayValue((num1 - num2).toString())
        } else if (operator == "*") {
            setDisplayValue((num1 * num2).toString())
        } else if (operator == "%") {
            setDisplayValue((num1 % num2).toString())
        } else if (operator == "/") {
            setDisplayValue((num1 / num2).toString())
        }


        setFirstValue('')
        setOperator('')
    }

    return(
        <View style={styles.container}>
            <View style={styles.display}>
                <Text>{firstValue + operator}</Text>
                <Text style={styles.text}>{displayValue}</Text>
            </View>
            <View style={styles.buttons}>
                <View style={styles.row}>
                    <Button text="⌫" onPress={() => setDisplayValue(displayValue.slice(0, -1) || '0')}/>
                    <Button text="AC" onPress={() => handleAC()}/>
                    <Button text="%" onPress={() => handleOperator('%')}/>
                    <Button text="/" onPress={() => handleOperator('/')}/>
                </View>
                <View style={styles.row}>
                    <Button text="7" onPress={() => handleNumber('7')}/>
                    <Button text="8" onPress={() => handleNumber('8')}/>
                    <Button text="9" onPress={() => handleNumber('9')}/>
                    <Button text="X" onPress={() => handleOperator('*')}/>
                </View>
                <View style={styles.row}>
                    <Button text="4" onPress={() => handleNumber('4')}/>
                    <Button text="5" onPress={() => handleNumber('5')}/>
                    <Button text="6" onPress={() => handleNumber('6')}/>
                    <Button text="-" onPress={() => handleOperator('-')}/>
                </View>
                <View style={styles.row}>
                    <Button text="1" onPress={() => handleNumber('1')}/>
                    <Button text="2" onPress={() => handleNumber('2')}/>
                    <Button text="3" onPress={() => handleNumber('3')}/>
                    <Button text="+" onPress={() => handleOperator('+')}/>
                </View>
                <View style={styles.row}>
                    <Button text="0" onPress={() => handleNumber('0')} />
                    <Button text="00" onPress={() => handleNumber('00')} />
                    <Button text="," onPress={() => handleNumber(',')}/>
                    <Button text="=" onPress={() => calculation()}/>
                </View>
            </View>
        </View>
    )
}


const styles = StyleSheet.create({
    container: {
        flex: 1
    },

    display: {
        flex: 1,
        backgroundColor: "#FFF",
        borderBottomWidth: 2,
        justifyContent: "flex-end",
        alignItems: "flex-end",
        padding: 20
    },

    text: {
        fontSize: 40,
        fontWeight: 300,
    },

    buttons: {
        flex: 3,
        backgroundColor: "gray",
    },

    row: {
        flex: 1,
        paddingVertical: 10,
        flexDirection: "row",
        justifyContent: "space-around",
        padding: 10,
        backgroundColor: "gray"
    }
})
