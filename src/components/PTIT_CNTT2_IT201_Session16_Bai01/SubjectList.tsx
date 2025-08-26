import { Component } from 'react';

class SubjectList extends Component {
    subjects: string[] = ["Toan", "Van", "Anh", "Sinh", "Hoa"];
    render() {
        return (
            <div>
                <h3>Danh sach mon hoc</h3>
                {this.subjects.map((item)=> (
                    <p>{item}</p>
                ))}
            </div>
        );
    }
}

export default SubjectList;
