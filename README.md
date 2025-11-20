1---------What is JSX, and why is it used?

answer:JSX is a syntax that lets you write HTML-like code inside JavaScript.
It makes React UI code easier to read and write.

2------What is the difference between State and Props?

answer:State: Internal, changeable data of a component.
Props: Read-only data passed from parent to child.

3------What is the useState hook, and how does it work?

answer:useState is a React hook to create and manage state in a component.
const [count, setCount] = useState(0);
Calling setCount updates the state and re-renders the component.

4----How can you share state between components in React?

Ways to share state:
*Lift state up to a common parent
*Context API
*Props drilling
*State management libraries (Redux, Zustand, etc.)

5-----------How is event handling done in React?

*React events use camelCase and pass functions:
<button onClick={handleClick}>Click Me</button>