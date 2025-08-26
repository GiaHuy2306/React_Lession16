import { Component } from "react";

interface IsLogin {
    isLoggedIn: boolean;
}

export default class LoginStatus extends Component <object, IsLogin> {
    constructor (props: object) {
        super(props);
        this.state = {
            isLoggedIn: false
        }
    }
    handleClick = () => {
        this.setState (preState => ({
            isLoggedIn: !preState.isLoggedIn
        }))
    }
    render() {
        return (
            <div style={{textAlign: "center", marginTop: 100}}>
                {this.state.isLoggedIn ? "Xin chao, User!" : "Vui long dang nhap de tiep tuc"} <br />
                <button onClick={this.handleClick}>{this.state.isLoggedIn ? "Dang xuat" : "Dang nhap"}</button>
            </div>
        )
    } 
}
