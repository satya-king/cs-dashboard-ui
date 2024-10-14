import { useEffect } from 'react';
import Spinner from 'react-bootstrap/Spinner';
import { useSelector } from 'react-redux';
import '../Assets/Styles/csdash.css';

const Loader = () => {

    const loaderState = useSelector(state => state?.spinner);
    return (
        <div>
            {loaderState?.showSpinner &&
                <div className="fp-container">
                    <Spinner animation="border" size="500" variant="info" className="fp-loader" />
                </div>
            }
        </div>
    )
}

export default Loader;