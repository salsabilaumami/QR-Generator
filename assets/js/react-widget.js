const root = ReactDOM.createRoot(document.getElementById('react-root'));

function ReactWidget() {

    const [count, setCount] = React.useState(0);

    return (
        <div className="alert alert-primary mt-3">
            <h6>React Widget Active</h6>
            <p>Total Click: {count}</p>

            <button
                className="btn btn-primary btn-sm"
                onClick={() => setCount(count + 1)}
            >
                Click React
            </button>
        </div>
    );
}

root.render(<ReactWidget />);