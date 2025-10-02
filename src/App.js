import {Component} from 'react'

import Welcome from './components/Welcome'

import './App.css'

class App extends Component {
  state = {
    // isLoggedIn: true,
    isLoggedIn: true,
  }

  // renderAuthButton = () => {
  //   const {isLoggedIn} = this.state
  //   if (isLoggedIn === true) {
  //     return <button>Logout</button>
  //   }
  //   return <button>Login</button>
  // }

  render() {
    const {isLoggedIn} = this.state
    // let authButton
    // if (isLoggedIn === true) {
    //   authButton = <button>Logout</button>
    // } else {
    //   authButton = <button>Login</button>
    // }
    // inside return we write this for other conditional rendering - <Welcome  greeting="user" name="Revanth"/>
    return (
      <div className="container">
        <Welcome name="Revanth" greeting="Hello"/>
        {isLoggedIn && <button>Logout</button>}
        {!isLoggedIn && <button>Login</button>}
      </div>
    )
  }
}

export default App
