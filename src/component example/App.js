import { Component } from "react";
class App extends Component {

  constructor() {
    super();
    // initial state
    this.state = { count: 0 }
  }

  // method to increment the cart
  cartIncrement = () => {
    this.setState({
      count: this.state.count + 1
    })
  }

  render() {
    return (
      <>
        Cart is: {this.state.count}
        <button onClick={this.cartIncrement}>Item</button>
      </>
    )
  }
}

export default App




