const parent = React.createElement(
    "div", 
    {id: "parent"},
    [
        React.createElement(
        "div", 
        {id: "child1"},
        [
            React.createElement(
                "h1", 
                {id: "heading"}, 
                "I am a heading of React Child Element1"
            ),
            React.createElement(
                "h2", 
                {id: "heading"}, 
                "I am a heading H2 of React Child Element1"
            )
        ]
        ),
        React.createElement(
            "div", 
            {id: "child2"},
            [
                React.createElement(
                    "h1", 
                    {id: "heading"}, 
                    "I am a heading of React Child Element 2"
                ),
                React.createElement(
                    "h2", 
                    {id: "heading"}, 
                    "I am a heading H2 of React Child Element 2"
                )
            ]
        )
    ]
);

console.log(parent);

const heading = React.createElement(
    "h1",
    {id:"heading"},
    "This is a React Heading!"
);
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(parent);