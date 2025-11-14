import { useState, useEffect, useRef } from 'react'
import './Animation.css'


import fieldBg from '../assets/field.jpg'
import basketballImg from '../assets/basketball.png'
import footballImg from '../assets/football.png'
import volleyballImg from '../assets/volleyball.png'
import humanImg from '../assets/human.jpg'
import cartoonImg from '../assets/cartoon.png'

const Animation = () => {
    
    // Field and ball dimensions
    const fieldWidth = 750
    const fieldHeight = 500
    const ballDiameter = 70

    // Constants
    const maxX = fieldWidth - ballDiameter - 4
    const maxY = fieldHeight - ballDiameter - 4
    const vx = 5
    const vy = 5

    // State variables
    const [x, setX] = useState(0)
    const [y, setY] = useState(0)
    const [goRight, setGoRight] = useState(true)
    const [goDown, setGoDown] = useState(true)
    const [running, setRunning] = useState(true)
    const [selectedBall, setSelectedBall] = useState('Basketball')

    const animationRef = useRef(null)

    // Ball images mapping
    const ballImages = {
        'None': 'none',
        'Basketball': basketballImg,
        'Football': footballImg,
        'Volleyball': volleyballImg,
        'Human': humanImg,
        'Cartoon': cartoonImg
    }

    // Calculate position
    const calculate = () => {
        setX(prevX => {
            let newX = prevX
            if (goRight) {
                newX = prevX + vx
                if (newX >= maxX) {
                    setGoRight(false)
                    return maxX
                }
            } else {
                newX = prevX - vx
                if (newX <= 0) {
                    setGoRight(true)
                    return 0
                }
            }
            return newX
        })

        setY(prevY => {
            let newY = prevY
            if (goDown) {
                newY = prevY + vy
                if (newY >= maxY) {
                    setGoDown(false)
                    return maxY
                }
            } else {
                newY = prevY - vy
                if (newY <= 0) {
                    setGoDown(true)
                    return 0
                }
            }
            return newY
        })
    }

    // Animation loop
    useEffect(() => {
        const process = () => {
            if (running) {
                calculate()
            }
        }

        const interval = setInterval(process, 25)
        animationRef.current = interval

        return () => clearInterval(interval)
    }, [running, goRight, goDown])

    // Handle run/pause toggle
    const toggleRunning = () => {
        setRunning(!running)
    }

    // Handle ball selection
    const selectBall = (ball) => {
        setSelectedBall(ball)
    }

    // Keyboard controls
    useEffect(() => {
        const handleKeyboard = (event) => {
            switch (event.key) {
                case '0':
                    selectBall('None')
                    break
                case '1':
                    selectBall('Basketball')
                    break
                case '2':
                    selectBall('Football')
                    break
                case '3':
                    selectBall('Volleyball')
                    break
                case '4':
                    selectBall('Human')
                    break
                case '5':
                    selectBall('Cartoon')
                    break
                case ' ':
                    event.preventDefault()
                    toggleRunning()
                    break
                default:
                    break
            }
        }

        document.addEventListener('keydown', handleKeyboard)
        return () => document.removeEventListener('keydown', handleKeyboard)
    }, [running])

    // Get ball style
    const getBallStyle = () => {
        const style = {
            left: `${x}px`,
            top: `${y}px`,
        }

        if (selectedBall !== 'None') {
            style.backgroundImage = `url(${ballImages[selectedBall]})`
        } else {
            style.backgroundImage = 'none'
        }

        return style
    }

    return (
        <div className="anim-container">
            <div 
                className="anim-field" 
                style={{ backgroundImage: `url(${fieldBg})` }}
            >
                <div 
                    className="anim-ball" 
                    style={getBallStyle()}
                />
            </div>

            <div className="anim-control">
                <button 
                    className={`btn ${running ? 'btn-warning' : 'btn-success'}`}
                    onClick={toggleRunning}
                >
                    <i className={`bi ${running ? 'bi-pause' : 'bi-play'}`}></i>
                    {running ? ' PAUSE' : ' RUN'}
                </button>

                <button 
                    className={`btn ${selectedBall === 'None' ? 'btn-secondary' : 'btn-outline-secondary'}`}
                    onClick={() => selectBall('None')}
                >
                    None
                </button>

                <button 
                    className={`btn ${selectedBall === 'Basketball' ? 'btn-primary' : 'btn-outline-primary'}`}
                    onClick={() => selectBall('Basketball')}
                >
                    Basketball
                </button>

                <button 
                    className={`btn ${selectedBall === 'Football' ? 'btn-primary' : 'btn-outline-primary'}`}
                    onClick={() => selectBall('Football')}
                >
                    Football
                </button>

                <button 
                    className={`btn ${selectedBall === 'Volleyball' ? 'btn-primary' : 'btn-outline-primary'}`}
                    onClick={() => selectBall('Volleyball')}
                >
                    Volleyball
                </button>

                <button 
                    className={`btn ${selectedBall === 'Human' ? 'btn-primary' : 'btn-outline-primary'}`}
                    onClick={() => selectBall('Human')}
                >
                    Human
                </button>

                <button 
                    className={`btn ${selectedBall === 'Cartoon' ? 'btn-primary' : 'btn-outline-primary'}`}
                    onClick={() => selectBall('Cartoon')}
                >
                    Cartoon
                </button>
            </div>
        <h1 className='text-center mt-3'>67161002 ภานุกร แสงมณี</h1>
        </div>

    )
}

export default Animation