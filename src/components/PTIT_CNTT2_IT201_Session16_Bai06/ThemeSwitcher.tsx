import { Component } from 'react';

interface State {
    isDarkMode: boolean;
}

class ThemeSwitcher extends Component<object, State> {
    constructor(props: object) {
        super(props);
        this.state = {
            isDarkMode: true
        }
    }

    handleClick = () => {
        this.setState (prevState => ({
            isDarkMode: !prevState.isDarkMode
        }))
    }
    render() {
        const { isDarkMode } = this.state;

        const themeStyle: React.CSSProperties = {
            backgroundColor: isDarkMode ? "#222" : "#f8f9fa",
            color: isDarkMode ? "white" : "black",
            height: "100vh",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            flexDirection: "column",
            transition: "0.3s ease-in-out"
        };
        return (
            <div style={themeStyle}>
                <h2>{isDarkMode ? "🌙 Chế độ tối đang bật" : "☀️ Chế độ sáng đang bật"}</h2>
                <button className='btn btn-primary' onClick={this.handleClick}>Chuyển Theme</button>
            </div>
        );
    }
}

export default ThemeSwitcher;
