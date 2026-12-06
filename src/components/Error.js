import {useRouteError} from "react-router-dom";

const Error = () => {
    const error = useRouteError();
    return (
        <div>
            <h1>Oops!</h1>
            <p>An error occurred.</p>
            <p>{error.statusText || error.message}</p>
        </div>
    );
};

export default Error;