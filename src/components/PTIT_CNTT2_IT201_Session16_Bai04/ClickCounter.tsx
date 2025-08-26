import { Component } from 'react';

interface Counter {
    count: number;
}

class ClickCounter extends Component<object, Counter> {
    constructor(props: object) {
        super(props);
        this.state = {
            count: 0
        }
    }

    handleClick = () => {
        this.setState (prevState => ({
            count: prevState.count + 1
        }))
    }
    render() {
        return (
            <div className="d-flex justify-content-center align-items-center vh-100 flex-wrap gap-2 flex-column">
                <p>So lan click {this.state.count}</p>
                <button className='btn btn-primary' onClick={this.handleClick}>Click me</button>
            </div>
        );
    }
}

export default ClickCounter;
