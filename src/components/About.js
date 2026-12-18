import User from './User';
import UserClass from './UserClass';

const About = () => {
    return (
        <div>
            <h1>About Us</h1>
            <p>This is the About page.</p>
            <User name="Umesh functional" email="umesh@example.com" />
            <UserClass  name="Umesh class" email="umesh@example.com" />
        </div>
    );
};

export default About;