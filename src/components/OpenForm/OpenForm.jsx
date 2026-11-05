import { Component } from "react";

class OpenForm extends Component {
    render(){
        return(
            <button onClick={this.props.openModal} type="button">Заповнити контак</button>
        )
    }
}

export default OpenForm