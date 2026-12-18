import React from 'react';

class UserClass extends React.Component {

    constructor(props) {
        super(props);
       // console.log(props);
    //way to create multiple state variables in class component
        this.state = {
            count: 0,
            count1: 1,
            userData: null,
        };

        console.log('Constructor called');
      
    }

   async componentDidMount() {
        console.log('Component mounted');

        
            try {
                const response = await fetch('https://api.github.com/users/aspiringkumar');
                const data = await response.json();
                this.setState({ userData: data });
                console.log('Fetched user data:', data);
            } catch (error) {
                console.error('Error fetching user data:', error);
            }
        };

        componentDidUpdate(prevProps, prevState) {
        console.log('Component updated');
        console.log('Previous state:', prevState);
        console.log('Current state:', this.state);
    };

    componentWillUnmount() {
        console.log('Component will unmount');
    };

    render() {

        console.log('Rendering UserClass component');
        // Destructuring props to extract name and email
        const { name, email } = this.props; 

        return (
            <div className="userClass">
                <h1>Count: {this.state.count}</h1>
                <button onClick={() => this.setState({ count: this.state.count + 1 })}>Increment</button>
                <button onClick={() => this.setState({ count: this.state.count - 1 })}>Decrement</button>
                <button onClick={() => this.setState({ count: 0 })}>Reset</button>
                <h2>Name: {name}</h2>
                <p>Email: {email}</p>
                {this.state.userData ? (
                    <div>
                        <h3>GitHub User Data:</h3>
                        <p>Username: {this.state.userData.login}</p>
                        <p>Profile URL: <a href={this.state.userData.html_url} target="_blank" rel="noopener noreferrer">{this.state.userData.html_url}</a></p>
                    </div>
                ) : (
                    <p>Loading user data...</p>
                )}
            </div>
        );
    }
}

export default UserClass;