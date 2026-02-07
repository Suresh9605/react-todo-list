import "./EV.css";

export const EventHandling = () => {
    // function handleButtonClick() {
    //     alert("Hey i am on click event");
    // }

    const handleButtonClick = (event) => {
        console.log(event);
        console.log(event.target);
        console.log(event.type);  // "click"
        alert("Hey i am on click event");
    };

    const handleWelcomeUser = (user) => {
        console.log(`Hey ${user}, Welcome`);
        
    };

    return(
    <>
    {/* function components with named function */}
    {/* Remember how we haven't called this function , if you call this 
    function here then it will run without even clicking , you just need to pass 
    reference and not call here */}
    <button onClick={handleButtonClick}>click me </button>
    <br /> 

    {/* In react, event handlers recieve the event object as an argument by default,
    However, when you use an arrow function directly in the onClick attribute without passing the event explicitly,
    React doesn't pass the event object to your handler function. this is because the arrow function creates a new function 
    and call your handler without passing any arguments. */}
    <button onClick={(event) => handleButtonClick(event)}> click me 2 </button>
    <br />

    {/* Inline Event Handler   */}
    <button onClick={(event) => console.log(event)}>Inline function</button>
    <br />

    {/* Function Components with Inline arrow function  */}
    <button onClick={() => alert("Hey i am inline arrow function")}> Inline Arrow Function  </button>
    <br />

    {/* Passing Arguments to event handlers */}
    {/* <button onClick={handleWelcomeUser("Suresh")}> click me </button> */}
    <button onClick={() => handleWelcomeUser("Suresh")}> click me </button>
    <br />
    <button onClick={() => handleWelcomeUser("Gagan")}> click me </button>
    </>
    );
};