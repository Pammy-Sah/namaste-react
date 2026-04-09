
/* <div id="parent">
    <div id="child">
        <h1>I am h1</h1>
        <h2> i am h2 tag
    </div>

<div id="child2">
        <h1>I am h1</h1>
        <h2> i am h2 tag
    </div>
</div> */

const parent=React.createElement("div",{id:"parent"},
   [ React.createElement("div",{id:"child"},
        [React.createElement("h1",{},"I'm h1 tag"),React.createElement("h2",{},"I am h2 tag")]
    ), React.createElement("div",{id:"child2"},
        [React.createElement("h1",{},"I'm h1 tag"),React.createElement("h2",{},"I am h2 tag")]
    )]
);




















// const heading = React.createElement("h1", {id:"heading"}, "welcome to react world");

    const root = ReactDOM.createRoot(document.getElementById("root"));
    root.render(parent);
    console.log(parent);
