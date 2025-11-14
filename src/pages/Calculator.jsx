import { useState, useEffect } from 'react'
import './Calculator.css'

const Calculator = () => {
    const [screen, setScreen] = useState('0')
    const [operator, setOperator] = useState('')
    const [state, setState] = useState('S0')
    const [one, setOne] = useState('')
    const [two, setTwo] = useState('')
    const [display, setDisplay] = useState('0')
    const [one1, setOne1] = useState('')

    // CE Button Handler
    const ceClicked = () => {
        console.log("CE")
        setScreen('0')
        setOperator('')
        setState('S0')
        setOne('')
        setTwo('')
        setDisplay('0')
        setOne1('')
    }

    // Equal Button Handler
    const equalClicked = () => {
        console.log("=")
        let result

        if (state === 'S2') {
            if (operator === '+') {
                result = Number(one) + Number(one1)
            } else if (operator === '-') {
                result = Number(one) - Number(one1)
            }
            setScreen(result.toString())
            setOne(result.toString())
            setState('S2')
            setDisplay('=')
        } else if (state === 'S3') {
            if (operator === '+') {
                result = Number(one) + Number(two)
            } else if (operator === '-') {
                result = Number(one) - Number(two)
            }
            setScreen(result.toString())
            setState('S1')
            setOperator('')
            setOne(result.toString())
            setDisplay('0')
        }
        console.log(result)
    }

    // Operator Button Handler
    const operatorClicked = (_operator) => {
        console.log(_operator)
        if (state === 'S1') {
            setOperator(_operator)
            setState('S2')
        } else if (state === 'S2') {
            setOperator(_operator)
        }
        setDisplay('0')
    }

    // Number Button Handler
    const numberClick = (number) => {
        console.log(number)
        if (state === 'S0') {
            setScreen(number.toString())
            setState('S1')
            setOne(number.toString())
            setOne1(number.toString())
        } else if (state === 'S1') {
            if (screen.length < 9) {
                const newScreen = screen + number.toString()
                setScreen(newScreen)
                setOne(newScreen)
            }
        } else if (state === 'S2') {
            setScreen(number.toString())
            setState('S3')
            setTwo(number.toString())
        } else if (state === 'S3') {
            if (screen.length < 9) {
                const newScreen = screen + number.toString()
                setScreen(newScreen)
                setTwo(newScreen)
            }
        }
        setDisplay('0')
    }

    // Keyboard Event Handler
    useEffect(() => {
        const checkKeyboard = (event) => {
            if (event.key >= '0' && event.key <= '9') {
                numberClick(Number(event.key))
            } else if (event.key === '+') {
                operatorClicked('+')
            } else if (event.key === '-') {
                operatorClicked('-')
            } else if (event.key === 'Enter' || event.key === '=') {
                equalClicked()
            } else if (event.key === 'Escape') {
                ceClicked()
            }
        }

        document.addEventListener('keydown', checkKeyboard)
        return () => {
            document.removeEventListener('keydown', checkKeyboard)
        }
    })

    return (
        <div className="calculator-page">
            <div className="cal-container">
                <div className="cal-screen">{screen}</div>
                
                <div>
                    <button className="cal-btn cal-btn-green" disabled>MC</button>
                    <button className="cal-btn cal-btn-green" disabled>MR</button>
                    <button className="cal-btn cal-btn-green" disabled>M+</button>
                    <button className="cal-btn cal-btn-green" disabled>M-</button>
                    <button className="cal-btn cal-btn-red" onClick={ceClicked}>CE</button>
                </div>
                
                <div>
                    <button className="cal-btn cal-btn-blue" onClick={() => numberClick(7)}>7</button>
                    <button className="cal-btn cal-btn-blue" onClick={() => numberClick(8)}>8</button>
                    <button className="cal-btn cal-btn-blue" onClick={() => numberClick(9)}>9</button>
                    <button className="cal-btn cal-btn-green" disabled>÷</button>
                    <button className="cal-btn cal-btn-green" disabled>√</button>
                </div>
                
                <div>
                    <button className="cal-btn cal-btn-blue" onClick={() => numberClick(4)}>4</button>
                    <button className="cal-btn cal-btn-blue" onClick={() => numberClick(5)}>5</button>
                    <button className="cal-btn cal-btn-blue" onClick={() => numberClick(6)}>6</button>
                    <button className="cal-btn cal-btn-green" disabled>×</button>
                    <button className="cal-btn cal-btn-green" disabled>%</button>
                </div>
                
                <div>
                    <button className="cal-btn cal-btn-blue" onClick={() => numberClick(1)}>1</button>
                    <button className="cal-btn cal-btn-blue" onClick={() => numberClick(2)}>2</button>
                    <button className="cal-btn cal-btn-blue" onClick={() => numberClick(3)}>3</button>
                    <button 
                        className={`cal-btn ${operator === '-' ? 'cal-btn-orange' : 'cal-btn-green'}`}
                        onClick={() => operatorClicked('-')}
                    >
                        −
                    </button>
                    <button className="cal-btn cal-btn-green" disabled>1/x</button>
                </div>
                
                <div>
                    <button className="cal-btn cal-btn-blue" onClick={() => numberClick(0)}>0</button>
                    <button className="cal-btn cal-btn-blue" disabled>.</button>
                    <button className="cal-btn cal-btn-blue" disabled>+/−</button>
                    <button 
                        className={`cal-btn ${operator === '+' ? 'cal-btn-orange' : 'cal-btn-green'}`}
                        onClick={() => operatorClicked('+')}
                    >
                        +
                    </button>
                    <button 
                        className={`cal-btn ${display === '=' ? 'cal-btn-orange' : 'cal-btn-green'}`}
                        onClick={equalClicked}
                    >
                        =
                    </button>
                </div>
            </div>
            <h1 className='text-center mt-3'>67161002 ภานุกร แสงมณี</h1>
        </div>
    )
}

export default Calculator