import { Component, type FormEvent } from 'react'

interface State {
    name: string;
    email: string;
    age: string;
    error: string;
    submitted: boolean;
}

class UserForm extends Component<object, State> {
    constructor(props: object) {
        super(props)

        this.state = {
            name: "",
            email: "",
            age: "",
            error: "",
            submitted: false
        }
    }

    handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;

        this.setState ({ ...this.state, [name]: value });
    }

    handleSubmit = (e: FormEvent) => {
        e.preventDefault();
        const { name, email, age } = this.state;

        if (name === "") {
            this.setState ({ error: "Ten khong duoc de trong"});
            return;
        }

        if (!email.includes("@")) {
            this.setState ({error: "Email khong hop le"});
            return;
        }

        if (Number(age) < 0) {
            this.setState ({ error: "Tuoi khong duoc am"});
            return;
        }

        this.setState ({error: "", submitted: true});

    }

    handleReset = () => {
        this.setState ({
            name: "",
            email: "",
            age: "",
            error: "",
            submitted: false
        });
    }

    render() {
        return (
            <div style={{display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", marginTop: 200}}>
                <form 
                style={{padding: 20, width: 500, boxShadow: "rgba(0, 0, 0, 0.35) 0px 5px 15px", textAlign: "center", borderRadius: "5px"}} 
                onSubmit={this.handleSubmit}>
                    <h3>Nhập thông tin người dùng</h3>
                    <input 
                    type="text"
                    name='name'
                    value={this.state.name}
                    onChange={this.handleChange}
                    placeholder='Họ và tên'
                    style={{ marginBottom: "10px", padding: "8px", width: "90%", marginTop: "10px", background: "#00d8f4ff", borderRadius: "5px", border: "1px solid #cececeff" }}
                    />

                    <br />

                    <input 
                    type="text"
                    name='email'
                    value={this.state.email}
                    onChange={this.handleChange}
                    placeholder='Email'
                    style={{ marginBottom: "10px", padding: "8px", width: "90%", background: "#00d8f4ff", borderRadius: "5px", border: "1px solid #cececeff" }}
                    />

                    <br />

                    <input 
                    type="text"
                    name='age'
                    value={this.state.age}
                    onChange={this.handleChange}
                    placeholder='Tuổi'
                    style={{ marginBottom: "10px", padding: "8px", width: "90%", background: "#00d8f4ff", borderRadius: "5px", border: "1px solid #cececeff" }}
                    />

                    <br />
                    <div style={{display: 'flex', justifyContent: "space-between", padding: 20}}>
                    <button className='btn btn-primary' type='submit'>Gửi</button>
                    <button className='btn btn-primary' type='button' onClick={this.handleReset}>Xóa tất cả</button>
                    </div>

                    <p style={{color: "red"}}>{this.state.error}</p>

                    {!this.state.error && this.state.submitted && (
                        <div style={{ marginTop: 20, textAlign: "left", display: "inline-block", width: 300, background: "#c5ecfbff", textAlignLast: "center" }}>
                            <h3>Thông tin đã nhập:</h3>
                            <p><b>Họ tên:</b> {this.state.name}</p>
                            <p><b>Email:</b> {this.state.email}</p>
                            <p><b>Tuổi:</b> {this.state.age}</p>
                        </div>
                    )}
                </form>
            </div>
        )
    }
}

export default UserForm
