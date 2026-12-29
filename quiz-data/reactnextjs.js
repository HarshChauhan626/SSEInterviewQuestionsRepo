window.QUIZ_DATA = [
  // ────────── REACT CORE (Q1–50) ──────────
  {
    topic: "React",
    q: "What is the output of <code>useState</code>'s updater function when called with a function instead of a value?",
    opts: ["It receives the previous state and returns the new state", "It resets the state to its initial value on the next render", "It merges the object like setState in class components", "It schedules an async update outside React's queue"],
    ans: 0,
    exp: "When you pass a function to the state updater (functional update form), React passes the previous state as the argument to that function and uses the return value as the new state. This is especially useful when the new state depends on the old state."
  },
  {
    topic: "React",
    q: "Which hook should you use to run a side effect only once when the component mounts?",
    opts: ["useEffect(() => {})","useEffect(() => {}, [undefined])","useLayoutEffect(() => {}, null)","useEffect(() => {}, [])"],
    ans: 3,
    exp: "useEffect with an empty dependency array [] runs once after the initial render (mount) and never again. An empty deps array tells React there are no reactive values to watch."
  },
  {
    topic: "React",
    q: "What does React's reconciliation algorithm use to decide whether to reuse or replace a DOM element?",
    opts: ["Object identity","The element's props","The element's type and key","The component display name"],
    ans: 2,
    exp: "React's diffing algorithm first compares element types. If types differ it tears down the old tree. For elements of the same type it updates props. The key prop helps React identify which items have changed, been added, or been removed in lists."
  },
  {
    topic: "React",
    q: "In React 18, what does <code>startTransition</code> do?",
    opts: ["Suspends a component until a Promise resolves", "Marks the updates inside it as non-urgent", "Batches all setState calls synchronously", "Turns on concurrent rendering for one component"],
    ans: 1,
    exp: "startTransition marks state updates inside it as non-urgent (transitions). React can interrupt these updates to handle more urgent ones like user input, improving perceived responsiveness."
  },
  {
    topic: "React",
    q: "What is the correct way to update a nested object in state without mutation?",
    opts: ["setState(state.nested = {val: x})","setState(state.nested.val = x)","setState({...state, nested: {...state.nested, val: x}})","setState(Object.assign(state, {nested: {val: x}}))"],
    ans: 2,
    exp: "React requires state updates to be immutable. You must create a new object using spread syntax to avoid mutating the existing state, including nested properties."
  },
  {
    topic: "React",
    q: "When using React.memo, a component re-renders when:",
    opts: ["Any state in the app changes", "Its props change by shallow comparison", "Its props change by deep comparison", "Its parent re-renders, whatever its props are"],
    ans: 1,
    exp: "React.memo is a higher-order component that memoizes the rendered output. It re-renders only when props change via a shallow comparison. You can provide a custom comparison function as the second argument."
  },
  {
    topic: "React",
    q: "What is the purpose of the <code>key</code> prop in React lists?",
    opts: ["It links a form input to the label that is shown next to it", "It names the item for screen readers", "It passes data down without prop drilling", "It tells React which item is which between renders"],
    ans: 3,
    exp: "The key prop gives React a way to identify which items in a list have changed, been added, or removed. Keys should be stable, unique sibling identifiers — ideally from your data, not array indices."
  },
  {
    topic: "React",
    q: "What does <code>useCallback</code> return?",
    opts: ["A memoized function reference","A memoized value of any type","A ref object","A cloned component"],
    ans: 0,
    exp: "useCallback returns a memoized version of the callback function that only changes when one of the dependencies changes. It's useful for passing stable callbacks to child components that rely on reference equality to prevent re-renders."
  },
  {
    topic: "React",
    q: "What is the difference between <code>useMemo</code> and <code>useCallback</code>?",
    opts: ["useMemo is for async; useCallback is for sync","There is no difference","useMemo accepts no deps; useCallback does","useMemo memoizes a value; useCallback memoizes a function"],
    ans: 3,
    exp: "useMemo caches the result of a computation (any value). useCallback caches a function definition itself. useCallback(fn, deps) is equivalent to useMemo(() => fn, deps)."
  },
  {
    topic: "React",
    q: "What happens when you call <code>setState</code> inside a <code>useEffect</code> without proper dependency management?",
    opts: ["Nothing — it's safe by default","It batches all the updates into a single one","It causes an infinite re-render loop","It throws a React error"],
    ans: 2,
    exp: "If you setState inside useEffect and that state is part of or triggers the effect's dependencies without proper guard conditions, it will cause an infinite loop: state change → effect runs → setState → state change → …"
  },
  {
    topic: "React",
    q: "What is the role of <code>React.StrictMode</code>?",
    opts: ["It stops development builds from being used in production", "It runs some functions twice in development to expose side effects", "It turns off concurrent features so that bugs are easier to find", "It enforces TypeScript types on all component props"],
    ans: 1,
    exp: "StrictMode is a development-only tool that helps identify potential problems. It intentionally double-invokes render functions, state initializers, and certain hooks (like useEffect cleanup/setup in React 18) to surface impure code and side effects."
  },
  {
    topic: "React",
    q: "Which of the following is true about React Context?",
    opts: ["Consumers skip the render when their part did not change", "Consumers re-render only for a slice they subscribe to", "Every consumer re-renders when the context value changes", "It replaces Redux for every kind of shared state"],
    ans: 2,
    exp: "When the Context value changes, all components that consume that context (via useContext or Consumer) will re-render, even if only a portion of the value they care about changed. This is a common performance pitfall."
  },
  {
    topic: "React",
    q: "What does the <code>useRef</code> hook return?",
    opts: ["A mutable object whose .current survives re-renders", "An immutable reference to the first value", "A reactive variable that triggers a re-render when it changes", "A copy of the DOM node taken at mount time"],
    ans: 0,
    exp: "useRef returns a mutable ref object { current: initialValue }. The .current property can be mutated without causing a re-render, making it useful for storing DOM references or any mutable value that should persist across renders."
  },
  {
    topic: "React",
    q: "What is a 'controlled component' in React?",
    opts: ["One that is wrapped in React.memo by its parent", "One whose input value is driven by React state", "One that sits inside a Context.Provider", "One that controls its own mounting and unmounting"],
    ans: 1,
    exp: "A controlled component has its value derived from React state and updates via event handlers. The React state is the single source of truth, giving full control over the form data."
  },
  {
    topic: "React",
    q: "What problem does <code>useReducer</code> solve compared to multiple <code>useState</code> calls?",
    opts: ["It makes every state update faster to process", "It saves the state to localStorage automatically", "It avoids prop drilling without using Context", "It puts related state transitions in one place"],
    ans: 3,
    exp: "useReducer is preferable when state logic is complex, involves multiple sub-values, or when the next state depends on the previous one in non-trivial ways. It centralizes state transitions in a reducer function, making logic easier to test and understand."
  },
  {
    topic: "React",
    q: "In React's Fiber architecture, what is a 'fiber'?",
    opts: ["A unit of work for one component or element", "An operating system thread for rendering", "A memoized selector that reads from state", "A type of hook that runs in the background of the page"],
    ans: 0,
    exp: "A fiber is an internal data structure (essentially a plain object) that represents a unit of work. Each React element has a corresponding fiber. Fiber enables React to break rendering work into chunks, pause, and resume it — the foundation for Concurrent Mode."
  },
  {
    topic: "React",
    q: "What is the purpose of <code>React.lazy</code>?",
    opts: ["Loading a component's code only when it renders", "Waiting to compute a context value until it is read", "Delaying the first value of a piece of state", "Skipping renders of expensive components"],
    ans: 0,
    exp: "React.lazy lets you render a dynamically imported component as a regular component. It must be used with React.Suspense and enables code splitting at the component level."
  },
  {
    topic: "React",
    q: "What does the <code>flushSync</code> API do in React 18?",
    opts: ["Clears the render queue without updating the DOM", "Streams the server HTML to the browser early", "Applies state updates to the DOM synchronously", "Cancels every pending transition at once"],
    ans: 2,
    exp: "flushSync forces React to synchronously flush state updates and DOM mutations within its callback, bypassing the normal batching behavior introduced in React 18. Useful for third-party integrations that need immediate DOM measurements."
  },
  {
    topic: "React",
    q: "Which phase of the React lifecycle runs after the DOM has been updated?",
    opts: ["getDerivedStateFromProps","componentDidMount / useEffect","componentWillMount","render"],
    ans: 1,
    exp: "componentDidMount (class) and useEffect (hooks) run after React has committed the changes to the DOM. This is where you can safely access the DOM, trigger network requests, or set up subscriptions."
  },
  {
    topic: "React",
    q: "What does <code>React.forwardRef</code> enable?",
    opts: ["Preventing a child from re-rendering with its parent", "Forwarding all unknown props from parent to child", "Creating one ref that all components can share", "Passing a ref through a component to a child element"],
    ans: 3,
    exp: "React.forwardRef creates a component that forwards its ref to a child DOM element or another component. This is used to give parent components access to the DOM nodes of child components, useful for focus management, animations, and measurements."
  },
  {
    topic: "React",
    q: "What is the virtual DOM?",
    opts: ["An API that browsers provide as a faster form of the real DOM", "A hidden DOM node where React draws before it shows the result", "A second copy of the page that the browser keeps for the back button", "An in-memory picture of the UI that React compares to find changes"],
    ans: 3,
    exp: "The virtual DOM is a JavaScript object tree that mirrors the real DOM structure. React updates the virtual DOM first, diffs it with the previous snapshot, and applies only the necessary changes (patches) to the real DOM — minimizing expensive DOM operations."
  },
  {
    topic: "React",
    q: "In React 18, what is automatic batching?",
    opts: ["All effect cleanup functions are run together at the end of a render", "Updates in timeouts and promises are grouped too, not only in events", "All state variables of a component are merged into one object", "Redux actions from different components are combined into one"],
    ans: 1,
    exp: "Before React 18, batching only occurred inside React event handlers. React 18 extends batching to all contexts including async operations like Promise callbacks, setTimeout, and native event handlers, reducing unnecessary re-renders."
  },
  {
    topic: "React",
    q: "What is the correct type for an event handler prop in TypeScript React for a button click?",
    opts: ["React.MouseEventHandler<HTMLButtonElement>","React.MouseEvent","React.EventHandler<HTMLButtonElement>","() => void"],
    ans: 0,
    exp: "React.MouseEventHandler<HTMLButtonElement> is the correct type for a click handler on a button element. It is equivalent to (event: React.MouseEvent<HTMLButtonElement>) => void."
  },
  {
    topic: "React",
    q: "What does <code>useImperativeHandle</code> do?",
    opts: ["Creates an imperative API for updating the global state of the app", "Gives a child access to all refs of its parent", "Chooses what a parent sees through a ref to this component", "Changes the props of a child without a new render"],
    ans: 2,
    exp: "useImperativeHandle is used with forwardRef to customize the value that is exposed to the parent component through a ref. This lets you expose only specific methods or values instead of the entire DOM node."
  },
  {
    topic: "React",
    q: "When does <code>useLayoutEffect</code> run compared to <code>useEffect</code>?",
    opts: ["After the browser has painted the new screen", "After the DOM changes, but before the browser paints", "Only on the server, before the HTML is sent", "At the same moment, so you can use either of them everywhere"],
    ans: 1,
    exp: "useLayoutEffect fires synchronously after all DOM mutations but before the browser paints. It's the hook equivalent of componentDidMount/componentDidUpdate. Use it when you need to read layout from the DOM and synchronously re-render before paint."
  },
  {
    topic: "React",
    q: "What is the purpose of the <code>Suspense</code> component?",
    opts: ["It stops error boundaries from catching errors inside it", "It shows a fallback while its children are still loading", "It pauses all re-renders in the subtree until idle time", "It delays the first render to avoid a flash of content"],
    ans: 1,
    exp: "React.Suspense lets you display a fallback (like a loading spinner) while waiting for a child component to finish loading — whether that's a lazy-loaded component or, in newer React, data fetching via use()."
  },
  {
    topic: "React",
    q: "What is an Error Boundary in React?",
    opts: ["A root option that restarts the app after a crash", "A hook that wraps async calls and reports their errors", "A try/catch block that you place inside the render function", "A class component that catches render errors in its children"],
    ans: 3,
    exp: "Error Boundaries are class components (cannot be function components) that implement componentDidCatch and/or static getDerivedStateFromError. They catch JavaScript errors in the component tree below them and render a fallback UI instead of crashing."
  },
  {
    topic: "React",
    q: "What is the difference between <code>props.children</code> and using slots/named exports?",
    opts: ["children is one implicit slot; named slots are separate props", "children can hold text only; named slots can hold any JSX", "There is no difference, since React treats both the same", "children works only in class components; slots work in all components"],
    ans: 0,
    exp: "props.children is React's built-in slot pattern — everything between opening and closing tags. Named slots are implemented by passing JSX as regular named props (e.g. header={<Header/>}), allowing multiple distinct regions of content composition."
  },
  {
    topic: "React",
    q: "Which React 18 hook would you use to subscribe to an external store (like Redux) safely?",
    opts: ["useSyncExternalStore","useRef","useEffect","useState"],
    ans: 0,
    exp: "useSyncExternalStore was introduced in React 18 to safely subscribe to external data sources. It avoids tearing issues in concurrent mode and is the official hook for integrating external state management solutions."
  },
  {
    topic: "React",
    q: "What happens when you provide a stale closure in a <code>useEffect</code> dependency array?",
    opts: ["React throws an error and unmounts the component", "The effect never runs after the first render", "The effect keeps using old state or prop values", "React detects it and refreshes the values itself"],
    ans: 2,
    exp: "A stale closure occurs when useEffect captures values from a previous render because they weren't included in the dependency array. This results in the effect working with outdated data. The eslint-plugin-react-hooks exhaustive-deps rule helps catch this."
  },
  {
    topic: "React",
    q: "What is React Hydration?",
    opts: ["Rendering the whole page again from an empty root", "Turning JSX into JavaScript during the build", "Loading data in the browser after the first paint", "Attaching React to HTML that the server rendered"],
    ans: 3,
    exp: "Hydration is the process where React takes server-rendered HTML and attaches event listeners and React state to it on the client. It makes server-rendered pages interactive without having to re-create the DOM from scratch."
  },
  {
    topic: "React",
    q: "In React, what causes a component to re-render?",
    opts: ["Only its props change to a different value", "Only its own state changes, never the state of its parent", "Its state, its parent or a context it uses changes", "Any component anywhere in the app changes"],
    ans: 2,
    exp: "A React component re-renders when: (1) its own state changes, (2) its parent re-renders (causing new props), or (3) any Context it consumes changes. React.memo and PureComponent can prevent unnecessary re-renders from parent re-renders."
  },
  {
    topic: "React",
    q: "What is the purpose of the <code>act()</code> utility in React testing?",
    opts: ["It simulates real clicks and key presses of a user", "It renders a component without any of its children", "It makes React finish all updates before you check the result", "It replaces fetch with a version that returns fake data"],
    ans: 2,
    exp: "act() ensures that all updates related to state changes, effects, and re-renders are processed and applied to the DOM before you make assertions in tests. React Testing Library's utilities are already wrapped in act() internally."
  },
  {
    topic: "React",
    q: "What is the <code>useId</code> hook used for?",
    opts: ["Making IDs that match on server and client", "Making user IDs for authentication", "Making random numbers that are new for each render", "Making keys for the items of a list"],
    ans: 0,
    exp: "useId (React 18+) generates a stable unique ID that is consistent between server and client rendering, making it safe for SSR. It's designed for accessibility attributes like aria-labelledby and htmlFor, not list keys."
  },
  {
    topic: "React",
    q: "What is the difference between React's synthetic events and native browser events?",
    opts: ["Synthetic events cannot be stopped with stopPropagation", "Synthetic events exist only for keyboard and form input, not the mouse", "Synthetic events are native events that React fires a second time", "Synthetic events wrap native ones so they behave the same in all browsers"],
    ans: 3,
    exp: "React's SyntheticEvent is a cross-browser wrapper around the browser's native event, normalizing behavior across browsers. In React 17+, event pooling was removed, so synthetic events persist past the handler. They still support the same interface as native events."
  },
  {
    topic: "React",
    q: "What does the <code>getDerivedStateFromProps</code> lifecycle method do?",
    opts: ["It runs after each render, to compare old and new props", "It lets props change the state just before each render", "It runs once after mounting, to load the first data", "It decides whether the component should render at all"],
    ans: 1,
    exp: "getDerivedStateFromProps is a static class lifecycle method that is called before every render. It allows components to update state in response to prop changes. Being static, it has no access to 'this', discouraging side effects."
  },
  {
    topic: "React",
    q: "In React portals, where does the component render in the DOM tree?",
    opts: ["In whichever DOM node you give to createPortal", "Inside the nearest Suspense boundary above the component", "In the place where it is written in the JSX", "Always as the last child of the body element"],
    ans: 0,
    exp: "React.createPortal(children, domNode) renders children into a different DOM node than where the React component tree is mounted. Despite the different DOM location, the portal still behaves like a React child — events bubble up through the React tree."
  },
  {
    topic: "React",
    q: "What is 'prop drilling' and what are common solutions?",
    opts: ["Passing props without types; generics help", "Passing too many props to one component; memo helps", "Passing props through layers that do not use them; Context helps", "Passing refs down to a DOM element; forwardRef helps"],
    ans: 2,
    exp: "Prop drilling occurs when you pass data through many layers of components that don't need it, just to reach a deep child. Solutions include React Context (for global/shared state), state management (Redux, Zustand), or component composition."
  },
  {
    topic: "React",
    q: "How does React's batching work in event handlers?",
    opts: ["Each setState call causes its own render, one after another", "Only calls inside a transition are batched together", "Calls inside a loop are never batched, other calls are", "Several setState calls in one handler cause one re-render"],
    ans: 3,
    exp: "Inside React event handlers, multiple setState calls are batched together, resulting in a single re-render. This was the only case for batching before React 18, which extended batching to all asynchronous operations."
  },
  {
    topic: "React",
    q: "What is the <code>children</code> prop's type in React TypeScript?",
    opts: ["string | null","React.ReactNode","React.FC","string | number | HTMLElement"],
    ans: 1,
    exp: "React.ReactNode is the broadest type for children — it accepts React elements, strings, numbers, arrays, fragments, portals, booleans, null, and undefined. For just JSX elements, use React.ReactElement."
  },
  {
    topic: "React",
    q: "What is concurrent rendering in React 18?",
    opts: ["React can pause a render, do urgent work, then continue", "React renders on several threads of the processor at the same time", "React renders several roots of a page in parallel", "React renders components in a random order"],
    ans: 0,
    exp: "Concurrent rendering allows React to work on multiple tasks simultaneously. It can pause an in-progress render, handle a more urgent update (like a keypress), then resume the original render — all without the user seeing an inconsistent UI."
  },
  {
    topic: "React",
    q: "What is the difference between a controlled and uncontrolled input in React?",
    opts: ["Controlled: class components. Uncontrolled: function components", "Controlled: React state holds the value. Uncontrolled: the DOM does", "Controlled: a ref holds the value. Uncontrolled: state does", "Controlled: the input is read-only. Uncontrolled: it can be edited"],
    ans: 1,
    exp: "A controlled input has its value set by React state and updates via onChange. An uncontrolled input stores its value in the DOM itself; you access it via ref.current.value when needed. Controlled inputs give you full control over the input's behavior."
  },
  {
    topic: "React",
    q: "What does <code>React.cloneElement</code> do?",
    opts: ["Copies a component together with its current state", "Duplicates a DOM node that is already on the page", "Makes a deep copy of an object used in state", "Copies an element and lets you add or change props"],
    ans: 3,
    exp: "React.cloneElement(element, [props], [...children]) clones and returns a new React element using the original as a starting point. The new props are shallowly merged. It's useful in compound component patterns to inject props into children."
  },
  {
    topic: "React",
    q: "What is the <code>useTransition</code> hook?",
    opts: ["A hook that marks updates as non-urgent and says if they are pending", "A hook that animates components when they appear on the page and leave it", "A hook that manages moving between pages in a router", "A hook that waits for a CSS transition to finish"],
    ans: 0,
    exp: "useTransition returns [isPending, startTransition]. Wrapping a state update in startTransition marks it as non-urgent. isPending is true while React is preparing the transition, allowing you to show loading indicators without hiding the current UI."
  },
  {
    topic: "React",
    q: "Why should you avoid using array indices as <code>key</code> props?",
    opts: ["React does not accept numbers as the value of a key", "After a reorder, state can end up on the wrong item", "Looking up a numeric key is slower than a string", "Two items of the same list can get equal indices"],
    ans: 1,
    exp: "Using array indices as keys is problematic when the list can reorder, filter, or have items prepended. React uses keys to match components between renders — if the order changes, a key that was index 0 now refers to a different item, causing incorrect state reuse."
  },
  {
    topic: "React",
    q: "What is the purpose of the <code>displayName</code> property on a React component?",
    opts: ["Setting the text in the title bar of the browser", "Making a higher-order component work at all", "Naming the component in DevTools and error messages", "Setting the name that screen readers announce"],
    ans: 2,
    exp: "Setting displayName on a component (e.g. wrapping function or class) provides a human-readable name used in React DevTools and error messages. Helpful when component names are mangled in production or when using HOCs."
  },
  {
    topic: "React",
    q: "What is <code>React.Fragment</code> used for?",
    opts: ["Creating a container for a portal in the body", "Splitting one component into reusable parts", "Grouping elements without an extra DOM node", "Wrapping components that load asynchronously"],
    ans: 2,
    exp: "React.Fragment (or <>...</>) lets you group multiple children elements without adding an extra DOM wrapper element. This keeps the rendered HTML cleaner and avoids unnecessary div wrappers."
  },
  {
    topic: "React",
    q: "In React, what is 'lifting state up'?",
    opts: ["Moving all state of the app into a Redux store", "Moving state to the server and fetching it again", "Moving state into a ref, to avoid extra renders", "Moving shared state to the closest common parent"],
    ans: 3,
    exp: "Lifting state up means moving state from individual child components to their closest common ancestor when multiple siblings need to share or coordinate that state. The ancestor then passes the state and handlers as props."
  },
  {
    topic: "React",
    q: "What does the <code>use</code> hook (React 19+) do?",
    opts: ["Replaces all other hooks with a single one", "Reads a Promise or a Context during render", "Works as a shorter way to write useState", "Creates a new Context inside a component"],
    ans: 1,
    exp: "The use() hook (available in React 19) can read the value of a Promise or Context directly in a component body. When a Promise is passed, it suspends the component until the promise resolves — enabling async in render with Suspense boundaries."
  },
  {
    topic: "React",
    q: "What is the difference between <code>React.Component</code> and <code>React.PureComponent</code>?",
    opts: ["PureComponent is the version for function components, and it works with hooks", "PureComponent compares deeply and so never renders twice", "PureComponent has no state, so that it always renders the same", "PureComponent skips a render when props and state are shallowly equal"],
    ans: 3,
    exp: "React.PureComponent automatically implements shouldComponentUpdate with a shallow comparison of props and state. If neither has changed shallowly, it skips re-rendering. React.Component always re-renders when setState is called."
  },

  // ────────── NEXT.JS (Q51–90) ──────────
  {
    topic: "Next.js",
    q: "What is the difference between <code>getStaticProps</code> and <code>getServerSideProps</code> in Next.js Pages Router?",
    opts: ["The first needs a database, the second needs an API", "The first runs in the browser, the second on the server", "The first runs on each request, the second at build time", "The first runs at build time, the second on each request"],
    ans: 3,
    exp: "getStaticProps runs at build time (SSG) to fetch data and bake it into static HTML. getServerSideProps runs on every incoming request (SSR) to fetch fresh data per request. The choice depends on data freshness requirements."
  },
  {
    topic: "Next.js",
    q: "What is Incremental Static Regeneration (ISR) in Next.js?",
    opts: ["Building a different static page for each logged-in user", "Refreshing static pages after deployment, without a full rebuild", "Rebuilding the whole site each time one page changes", "Loading static pages only when the user scrolls to a link"],
    ans: 1,
    exp: "ISR allows you to update static pages after the initial build by specifying a revalidate interval in getStaticProps. After the interval, the next request triggers a background regeneration of the page while serving the cached version."
  },
  {
    topic: "Next.js",
    q: "In Next.js App Router, what is a Server Component?",
    opts: ["One that runs only on the server, so it has no hooks or event handlers", "One that is stored in the /api directory and returns JSON to pages", "One that renders on the server first and then hydrates in the browser of the user", "One that keeps an open connection to the server for live data"],
    ans: 0,
    exp: "Server Components (React Server Components) render exclusively on the server. They have zero client-side JS, can directly access databases/filesystems, but cannot use browser APIs, React hooks, or event handlers. In Next.js App Router, all components are Server Components by default."
  },
  {
    topic: "Next.js",
    q: "How do you make a component a Client Component in Next.js App Router?",
    opts: ["Put 'use client' at the top of the file", "Add client: true to the component's props", "Export it from a folder named /client", "Import it from a client-side route"],
    ans: 0,
    exp: "Adding 'use client' at the top of a file (before any imports) marks that file and all its descendants as a Client Component boundary. These components run on both server and client and can use hooks and browser APIs."
  },
  {
    topic: "Next.js",
    q: "What is the purpose of <code>next/image</code>?",
    opts: ["It builds image galleries with a slider and full-screen view", "It allows images from other domains, which HTML does not", "It serves images in the right size and format, and loads them lazily", "It stores all images of the project on a CDN that you pay for"],
    ans: 2,
    exp: "The Next.js Image component automatically optimizes images — it serves modern formats like WebP/AVIF, lazy loads by default, prevents Cumulative Layout Shift (CLS) by reserving space, and resizes images for each device."
  },
  {
    topic: "Next.js",
    q: "What is the App Router in Next.js 13+?",
    opts: ["The Pages Router under a new name, with the same features", "A router that runs only in the browser and replaces the server", "File-based routing in /app, with layouts and Server Components", "A routing file in which you list all paths by hand"],
    ans: 2,
    exp: "The App Router introduced in Next.js 13 is a new file-system based router using the /app directory. It enables React Server Components, nested layouts, server-side streaming, and improved data fetching patterns — a fundamental shift from Pages Router."
  },
  {
    topic: "Next.js",
    q: "What does the <code>loading.js</code> file do in Next.js App Router?",
    opts: ["Replaces the default page for unknown routes", "Handles the loading state of each fetch call", "Sets the webpack rules for loading other files", "Shows a loading UI while a route segment loads"],
    ans: 3,
    exp: "In App Router, creating a loading.js file in a route segment automatically wraps the page in a Suspense boundary. The loading UI is shown immediately while the page component loads, enabling streaming without manual Suspense setup."
  },
  {
    topic: "Next.js",
    q: "How does Next.js handle dynamic routes in the App Router?",
    opts: ["With <code>:id</code> segments in a route file, as in Express", "With query strings, like ?id=5", "With folder names in brackets, like [id]", "With a list in routes.config.js"],
    ans: 2,
    exp: "Dynamic routes use square bracket notation: [id] for a single dynamic segment, [slug] for named params, [...slug] for catch-all routes, and [[...slug]] for optional catch-all. These become params passed to page components."
  },
  {
    topic: "Next.js",
    q: "What is the purpose of <code>generateStaticParams</code> in App Router?",
    opts: ["It lists the dynamic paths to build in advance", "It gives each page a random parameter", "It checks that route parameters are valid", "It creates the metadata for each dynamic page"],
    ans: 0,
    exp: "generateStaticParams is the App Router equivalent of getStaticPaths. It returns an array of parameter objects used to pre-render dynamic route segments at build time, enabling fully static generation for dynamic routes."
  },
  {
    topic: "Next.js",
    q: "What are Route Handlers in Next.js App Router?",
    opts: ["Custom pages for 404 and 500 errors in a segment", "Functions that run in the browser when the user moves to another page", "Rules in next.config.js that map old URLs to new ones", "Request handlers in route.ts, for building API endpoints"],
    ans: 3,
    exp: "Route Handlers are defined in route.ts/route.js files within the /app directory. They let you create API endpoints using standard Web Request/Response APIs. They replace Next.js's old /pages/api/* pattern."
  },
  {
    topic: "Next.js",
    q: "What is Middleware in Next.js?",
    opts: ["Code that replaces getServerSideProps in the App Router", "Code that runs before a request and can redirect or rewrite it", "Code that runs after the response, for logging only", "Code that runs inside each component before it renders"],
    ans: 1,
    exp: "Next.js Middleware runs at the edge before a request is processed. It can rewrite, redirect, add headers, or modify requests. Defined in middleware.ts at the root, it's ideal for auth, A/B testing, and geo-routing."
  },
  {
    topic: "Next.js",
    q: "How does Next.js data caching work in App Router?",
    opts: ["fetch takes cache options, and tags let you refresh the data later", "There is no caching, so each render always asks the database", "All data is saved in the browser's localStorage and kept between two visits", "Everything is cached for ever, until the next deployment"],
    ans: 0,
    exp: "Next.js extends the native fetch() API with caching options. Since Next.js 15, fetch calls are not cached by default (before that, they were). Use force-cache to cache, revalidate for a time limit, and next.tags with revalidateTag() to refresh on demand."
  },
  {
    topic: "Next.js",
    q: "What is a Server Action in Next.js?",
    opts: ["A public REST endpoint that is created for each page", "A function that runs on the server before each request, like middleware", "A function that runs on the server and can be called from a form", "A scheduled job that the hosting platform runs at night"],
    ans: 2,
    exp: "Server Actions are async functions that run on the server. Marked with 'use server', they can be called from Client or Server Components. They're ideal for form submissions, database writes, and mutations — replacing the need for API routes in many cases."
  },
  {
    topic: "Next.js",
    q: "What does <code>next/link</code> do differently from a regular <code>&lt;a&gt;</code> tag?",
    opts: ["It adds tracking parameters to the address of each link", "It changes the page without a full reload, and prefetches it", "It checks that the target page exists before it navigates", "It opens the target page in a new tab by default"],
    ans: 1,
    exp: "next/link provides client-side navigation using the browser's History API, avoiding full page reloads. It also prefetches linked pages in the background when they enter the viewport, dramatically improving perceived navigation speed."
  },
  {
    topic: "Next.js",
    q: "What is the purpose of <code>layout.js</code> in Next.js App Router?",
    opts: ["A place to export the metadata of a single page", "A function that runs on the server before the route is matched", "A file with the global styles of one page only", "A shared frame around child routes that keeps its state"],
    ans: 3,
    exp: "layout.js defines UI that is shared across multiple pages. Unlike templates, layouts preserve their state and don't re-render when navigating between child routes. The root layout is required and replaces _app.js and _document.js."
  },
  {
    topic: "Next.js",
    q: "How do you generate dynamic <code>&lt;head&gt;</code> metadata in Next.js App Router?",
    opts: ["Add the tags to the _document.js file", "Render a MetaTags component in the layout", "Render next/head inside the page component", "Export metadata or generateMetadata from the page"],
    ans: 3,
    exp: "In App Router, you export a static metadata object or an async generateMetadata() function from page.tsx or layout.tsx. Next.js automatically handles deduplication and merging of metadata down the tree."
  },
  {
    topic: "Next.js",
    q: "What is the difference between <code>redirect()</code> and <code>permanentRedirect()</code> in Next.js?",
    opts: ["The first works in the browser, the second on the server", "The first keeps the query string, the second drops it", "The first sends status 307, the second sends 308", "The first replaces the URL, the second adds to history"],
    ans: 2,
    exp: "redirect() returns a 307 Temporary Redirect, telling browsers and search engines the move is temporary. permanentRedirect() returns 308, indicating the resource has permanently moved. SEO implications differ: 308 passes link equity."
  },
  {
    topic: "Next.js",
    q: "What is Parallel Routing in Next.js App Router?",
    opts: ["Showing several pages in one layout, using @slot folders", "Sending several API requests at once from a page", "Building several routes at the same time, so that the build is faster", "Showing two versions of a page for an A/B test"],
    ans: 0,
    exp: "Parallel Routes use named slots (@folderName) to simultaneously render multiple pages within the same layout. Useful for dashboards, modals, split views — each slot can have its own loading and error states."
  },
  {
    topic: "Next.js",
    q: "What is Intercepting Routes in Next.js App Router?",
    opts: ["Using middleware to stop requests from some countries", "Showing a route inside the current page, such as in a modal", "Blocking a route for users who are not logged in", "Catching the errors that a route throws while it renders its content"],
    ans: 1,
    exp: "Intercepting routes (using (.) or (..) conventions) allow you to load a route's content within a different layout context, like opening a photo in a modal overlay while keeping the background page active. Navigating directly to the URL shows the full page."
  },
  {
    topic: "Next.js",
    q: "What is <code>useRouter</code> used for in Next.js App Router?",
    opts: ["Reading data that was loaded on the server", "Navigating from code, with push, replace or refresh", "Reading the parameters of the current route", "Declaring new routes from inside a component"],
    ans: 1,
    exp: "In App Router, useRouter() from 'next/navigation' provides programmatic navigation methods. Note: it no longer provides query/params — use useSearchParams() and useParams() instead. useRouter in App Router is a client-side only hook."
  },
  {
    topic: "Next.js",
    q: "What is <code>getStaticPaths</code> (Pages Router) and what does <code>fallback: 'blocking'</code> mean?",
    opts: ["Other paths stop the build until you add all of them to the list", "Other paths show a loading state while they are built", "Other paths are rendered on the first request, then cached", "Other paths return a 404 page until the next build"],
    ans: 2,
    exp: "getStaticPaths specifies which dynamic paths to pre-render at build time. With fallback: 'blocking', paths not pre-rendered will be server-side rendered on first request and the result cached as a static page — no loading state shown to user."
  },
  {
    topic: "Next.js",
    q: "What does <code>next.config.js</code> configure?",
    opts: ["Next.js itself: redirects, headers, image domains, webpack", "The server: how much memory and CPU it may use", "React: which props each component accepts", "TypeScript: strictness, paths and the target version"],
    ans: 0,
    exp: "next.config.js is Next.js's configuration file. It configures environment variables, redirects, URL rewrites, custom HTTP headers, image optimization domains, webpack, experimental features, and much more."
  },
  {
    topic: "Next.js",
    q: "How does Next.js handle environment variables?",
    opts: ["All variables reach the browser unless you hide them", "Only names that start with NEXT_PUBLIC_ reach the browser", "Only names that are listed in next.config.js can be used at all", "Variables work in the browser, but not on the server"],
    ans: 1,
    exp: "Next.js reads .env files and exposes variables prefixed with NEXT_PUBLIC_ to the browser (inlined at build time). Variables without this prefix are only available in server-side code. .env.local is for local development overrides."
  },
  {
    topic: "Next.js",
    q: "What is the difference between <code>pages/_app.js</code> and <code>pages/_document.js</code>?",
    opts: ["_document wraps all pages; _app sets the html and body tags", "_app is for server rendering; _document is for static pages", "_app wraps all pages; _document sets the html and body tags", "They do the same, and _document is only the older name"],
    ans: 2,
    exp: "_app.js is the top-level React component that wraps all page components — used for persistent layouts, global CSS, and providers. _document.js runs only on the server and customizes the HTML structure (like adding fonts or lang attribute)."
  },
  {
    topic: "Next.js",
    q: "What is the <code>error.js</code> file in Next.js App Router?",
    opts: ["An error boundary for a route segment, with a recovery UI", "A settings file that maps status codes to pages", "A script that sends all errors of the server to a logging service", "A list of the error messages that the server may send"],
    ans: 0,
    exp: "error.js creates an Error Boundary for its route segment. It must be a Client Component (it receives the error object). When an error occurs in a segment, error.js shows a fallback UI with a reset() function to attempt recovery."
  },
  {
    topic: "Next.js",
    q: "What does <code>revalidatePath()</code> do in Next.js?",
    opts: ["Checks that the parameters of a route have the right type", "Checks the form fields on a path before they are sent", "Reloads the page that the user has open at the moment", "Marks the cached data of a path as old, so it is made again"],
    ans: 3,
    exp: "revalidatePath() allows on-demand invalidation of the Next.js cache for a specific URL path. When called (e.g., in a Server Action), the cache for that path is purged and the next request triggers a fresh render."
  },
  {
    topic: "Next.js",
    q: "How does <code>next/font</code> improve performance?",
    opts: ["It loads the fonts from Google's CDN as fast as possible", "It loads each font only when its text is scrolled into view", "It hosts the fonts with your site and avoids layout shift", "It turns each letter into an SVG, so no font is needed"],
    ans: 2,
    exp: "next/font automatically optimizes fonts by self-hosting them at build time. No external requests are made to Google Fonts at runtime, improving privacy and performance. It automatically applies font-display: swap and inlines font CSS to eliminate layout shift."
  },
  {
    topic: "Next.js",
    q: "What is Streaming in Next.js App Router?",
    opts: ["Sending the HTML in parts, as soon as each part is ready", "Sending the JavaScript first and the HTML at the end", "Keeping a WebSocket open for updates in real time", "Sending large video and audio files to the browser in small pieces"],
    ans: 0,
    exp: "Streaming lets Next.js break the server HTML into chunks and progressively send them. With Suspense boundaries, parts of the page can be shown immediately while slower data-fetching components load, dramatically improving Time to First Byte (TTFB)."
  },
  {
    topic: "Next.js",
    q: "What is <code>notFound()</code> in Next.js App Router?",
    opts: ["Returns null, so that nothing is rendered", "Shows the nearest not-found page with a 404 status", "Sends the browser to the address /404", "Writes a warning and renders the page as usual"],
    ans: 1,
    exp: "notFound() is a function from 'next/navigation' that throws a Not Found error. Next.js catches it and renders the nearest not-found.js file. It's used in Server Components when a resource doesn't exist (e.g., a blog post with a given ID wasn't found)."
  },
  {
    topic: "Next.js",
    q: "What are React Server Components' benefits over traditional SSR?",
    opts: ["They run in the browser as well, so that they can use both state and effects", "They remove the need for any state management in the app", "They are faster than Client Components in each situation", "Their code is not sent to the browser, and they can read data directly"],
    ans: 3,
    exp: "RSC advantages: zero JS bundle contribution from server components, direct access to databases/file system, no waterfall fetching with useEffect, granular component-level caching, and smaller client payloads. Hydration still happens for Client Components."
  },
  {
    topic: "Next.js",
    q: "What is <code>template.js</code> vs <code>layout.js</code> in App Router?",
    opts: ["A template is for single pages; a layout is for the whole site", "A template holds TypeScript types; a layout holds the markup", "A layout is created again on each navigation; a template is kept", "A template is created again on each navigation; a layout is kept"],
    ans: 3,
    exp: "Unlike layout.js which persists across navigations (preserving state), template.js creates a new instance for each child route. This means effects re-run and state resets on navigation — useful for page transition animations or logging page views."
  },
  {
    topic: "Next.js",
    q: "In Next.js, what is the purpose of <code>unstable_cache</code>?",
    opts: ["Caching results that do not come from fetch, such as a query", "Caching the state of Client Components between pages", "Caching pages for a short time while you develop", "Caching images and fonts in the browser of the user"],
    ans: 0,
    exp: "unstable_cache wraps any async server function (like a DB query) in Next.js's Data Cache. It supports tags for revalidateTag() invalidation and time-based revalidation — extending ISR-style caching beyond just fetch() calls."
  },
  {
    topic: "Next.js",
    q: "How do you share state between a Server Component and a Client Component in Next.js?",
    opts: ["The Server Component provides it to its children through a Context", "The two share one object through the window global", "The Server Component passes plain data to it as props", "The two subscribe to the same Redux store"],
    ans: 2,
    exp: "Server Components can pass serializable data (strings, numbers, objects) as props to Client Components. They cannot share React state or context directly — Server Components don't have access to these. The data flows one-way: server → client via props."
  },
  {
    topic: "Next.js",
    q: "What is the purpose of the <code>public</code> folder in Next.js?",
    opts: ["Files in it become public API endpoints", "Files in it are served as they are, from the root URL", "Files in it are compiled and added to the bundle of the page", "Files in it are settings that all users may read"],
    ans: 1,
    exp: "Files in the /public directory are served statically from the root URL. For example, /public/logo.png is accessible at /logo.png. These files are not processed by webpack and are ideal for favicons, robots.txt, and static images."
  },
  {
    topic: "Next.js",
    q: "What is Next.js's approach to CSS in App Router?",
    opts: ["Only inline styles work in Server Components", "Only CSS Modules work, other ways give an error", "CSS Modules, Tailwind, Sass and global CSS all work", "All CSS must be imported in the _app.js file"],
    ans: 2,
    exp: "Next.js App Router supports multiple styling approaches: CSS Modules (.module.css) for component-scoped styles, Global CSS imported in root layout, Tailwind CSS, Sass, and CSS-in-JS libraries (though many need client-side runtime and special setup for RSC compatibility)."
  },
  {
    topic: "Next.js",
    q: "What is the difference between <code>usePathname</code>, <code>useParams</code>, and <code>useSearchParams</code> in App Router?",
    opts: ["The path, the dynamic segments, and the query string", "The same value, in three different formats", "The query string, the path, and the dynamic segments", "The domain, the path, and the hash of the address"],
    ans: 0,
    exp: "In Next.js App Router: usePathname() returns the current URL pathname (e.g., '/blog/123'). useParams() returns dynamic route params (e.g., { id: '123' }). useSearchParams() returns URL query parameters as a URLSearchParams object. All are client-side hooks."
  },
  {
    topic: "Next.js",
    q: "What happens when you throw an error in a Next.js Server Action?",
    opts: ["It is ignored, and the action returns undefined", "It stops the server until somebody restarts it", "It is not allowed there, so the build of the project fails", "It reaches the client, but production hides the message"],
    ans: 3,
    exp: "Errors thrown in Server Actions are caught by the nearest error.js boundary on the client. The actual error object isn't sent to the client in production (for security). Instead, you should return error information explicitly or use error boundaries."
  },
  {
    topic: "Next.js",
    q: "What is <code>next/headers</code> used for?",
    opts: ["Changing the title and meta tags of a page", "Reading the cookies and headers of the request on the server", "Setting the cache headers of all static files", "Setting security headers for the whole site"],
    ans: 1,
    exp: "next/headers provides cookies() and headers() functions to read incoming request headers and cookies in Server Components, Server Actions, and Route Handlers. They're read-only in Server Components; you can set cookies in Server Actions."
  },
  {
    topic: "Next.js",
    q: "What does <code>draftMode()</code> do in Next.js?",
    opts: ["It skips the static cache, to preview unpublished content", "It turns on features that are still in beta", "It hides a page until its feature flag is on", "It switches the whole server from production to development mode"],
    ans: 0,
    exp: "Draft Mode (previously Preview Mode) allows content editors to see unpublished content from a CMS. When enabled, Next.js bypasses the static cache and renders pages with fresh data. You enable it via a Route Handler that sets a cookie."
  },

  // ────────── BROWSER DOM & WEB APIs (Q91–130) ──────────
  {
    topic: "DOM",
    q: "What is the difference between <code>event.target</code> and <code>event.currentTarget</code>?",
    opts: ["currentTarget started the event; target holds the listener", "target started the event; currentTarget holds the listener", "target is always the parent; currentTarget is always the child", "They are always the same element, under two names"],
    ans: 1,
    exp: "event.target is the element that originally triggered the event (where it happened). event.currentTarget is the element to which the event handler is attached. They can differ during event bubbling when a handler on an ancestor catches an event from a descendant."
  },
  {
    topic: "DOM",
    q: "What is event delegation?",
    opts: ["A component passes its events on to another component", "A service worker handles the events when the page is already closed", "Each child gets its own listener from the parent", "One listener on a parent handles the events of its children"],
    ans: 3,
    exp: "Event delegation leverages event bubbling to handle events at a higher level in the DOM tree. Instead of attaching listeners to many child elements, you attach one to a parent and check event.target to determine which child triggered it. Efficient for dynamic lists."
  },
  {
    topic: "DOM",
    q: "What is the difference between <code>stopPropagation</code> and <code>preventDefault</code>?",
    opts: ["The first works for mouse events; the second for keyboard events", "The first stops the default action; the second stops bubbling", "The first stops re-renders; the second stops async calls", "The first stops bubbling; the second stops the browser's default"],
    ans: 3,
    exp: "stopPropagation() prevents the event from bubbling up (or capturing down) the DOM tree. preventDefault() prevents the browser's default behavior for that event (e.g., preventing form submission, preventing a link from navigating). They're independent."
  },
  {
    topic: "DOM",
    q: "What is the DOM event lifecycle order?",
    opts: ["Bubbling → Capture → Target","Target → Capture → Bubbling","Capture (top-down) → Target → Bubbling (bottom-up)","Bubbling → Target → Capture"],
    ans: 2,
    exp: "DOM events follow three phases: Capture phase (event travels from window down to the target's parent), Target phase (event reaches the target element), Bubbling phase (event bubbles back up from target to window). addEventListener's third argument controls capture vs bubble listener."
  },
  {
    topic: "DOM",
    q: "What does <code>requestAnimationFrame</code> do?",
    opts: ["Runs a function when the page is idle", "Runs a function after a delay in milliseconds", "Runs a function just before the next repaint", "Runs a function on the graphics card"],
    ans: 2,
    exp: "requestAnimationFrame (rAF) tells the browser to call a function before the next repaint. It's synchronized with the display refresh rate (~60fps), providing smooth animations and avoiding unnecessary work when the page isn't visible. It's better than setTimeout for animations."
  },
  {
    topic: "DOM",
    q: "What is the difference between <code>localStorage</code>, <code>sessionStorage</code>, and cookies?",
    opts: ["Only cookies are sent to the server with each request", "All three are deleted when the browser tab is closed", "Only localStorage is sent to the server with each request", "sessionStorage is shared between all open tabs"],
    ans: 0,
    exp: "localStorage persists data with no expiry across sessions (~5-10MB). sessionStorage is cleared when the tab/window closes (~5MB). Cookies are sent with every HTTP request, have expiry dates, can be scoped to domains/paths, and are only ~4KB — used for auth tokens and server communication."
  },
  {
    topic: "DOM",
    q: "What is the Mutation Observer API used for?",
    opts: ["Watching how often a component renders", "Watching for changes in the DOM tree", "Watching for changes in a Redux store", "Watching for failed network requests"],
    ans: 1,
    exp: "MutationObserver provides an asynchronous callback when observed DOM nodes change — including added/removed children, attribute changes, and text content changes. It's more efficient than polling and replaced the deprecated Mutation Events."
  },
  {
    topic: "DOM",
    q: "What is the difference between <code>innerHTML</code>, <code>textContent</code>, and <code>innerText</code>?",
    opts: ["All three return the same string, but at different speeds", "innerHTML reads tags, textContent all text, innerText visible text", "innerHTML reads visible text, textContent tags, innerText all text", "innerHTML is for divs, textContent for spans, innerText for inputs"],
    ans: 1,
    exp: "innerHTML gets/sets HTML content (security risk: XSS if used with user input). textContent gets/sets raw text without HTML parsing (no XSS risk, faster, ignores styling). innerText returns only visible text (honors CSS display:none), triggers layout reflow."
  },
  {
    topic: "DOM",
    q: "What does <code>getBoundingClientRect()</code> return?",
    opts: ["The size, and the position relative to the viewport", "The size, and the position relative to the document", "The size only, without any position", "The size, and all computed styles of the element"],
    ans: 0,
    exp: "getBoundingClientRect() returns a DOMRect object with properties: top, left, bottom, right, width, height, x, y — all relative to the viewport. It forces a layout/reflow, so use sparingly. For absolute position, add window.scrollX/scrollY."
  },
  {
    topic: "DOM",
    q: "What is the Intersection Observer API?",
    opts: ["It reports when two elements lie on top of each other", "It reports when nodes are added to or removed from the DOM", "It reports when the user stops scrolling the page", "It reports when an element enters or leaves the viewport"],
    ans: 3,
    exp: "IntersectionObserver asynchronously detects when elements enter/exit the viewport or another specified root. It's ideal for lazy loading images, implementing infinite scroll, triggering animations on scroll, and tracking ad visibility — without causing scroll event performance issues."
  },
  {
    topic: "DOM",
    q: "What is the difference between <code>clientWidth</code>/<code>offsetWidth</code>/<code>scrollWidth</code>?",
    opts: ["offsetWidth adds the border; scrollWidth adds the hidden overflow", "offsetWidth adds the margin; scrollWidth adds the border and the margin", "All three are equal, unless the element is rotated", "clientWidth adds the margin; offsetWidth leaves it out"],
    ans: 0,
    exp: "clientWidth = content width + padding (no border, scrollbar). offsetWidth = content + padding + border + scrollbar width. scrollWidth = full width of content including parts hidden by overflow. Used for detecting scrollability: scrollWidth > clientWidth."
  },
  {
    topic: "DOM",
    q: "What is the Shadow DOM?",
    opts: ["The tree in memory that React compares with the page", "The HTML that the server had sent before any script of the page changed it", "A separate DOM tree inside an element, with its own styles", "A copy of the DOM that scripts can read but not change"],
    ans: 2,
    exp: "Shadow DOM provides encapsulation by attaching a hidden DOM subtree (shadow tree) to an element. Styles inside the shadow tree don't leak out, and external styles don't leak in (by default). It's the foundation for creating custom elements/web components."
  },
  {
    topic: "DOM",
    q: "What does <code>CustomEvent</code> allow you to do?",
    opts: ["Adding more than one listener to an element", "Adding new properties to native events", "Stopping native events before they are fired", "Creating your own event, with data in detail"],
    ans: 3,
    exp: "CustomEvent lets you create custom DOM events with a name and optional detail data payload (new CustomEvent('my-event', { detail: { data }, bubbles: true })). Dispatch with element.dispatchEvent(). Useful for component communication in vanilla JS."
  },
  {
    topic: "DOM",
    q: "What is the Web Workers API?",
    opts: ["It gives each component its own thread", "It runs JavaScript on the server of the site", "It runs JavaScript in a background thread", "It splits CSS work over several threads"],
    ans: 2,
    exp: "Web Workers run JS in a background thread with no access to DOM. They communicate with the main thread via postMessage()/onmessage. Ideal for heavy computation (parsing, encryption, image processing) that would otherwise freeze the UI."
  },
  {
    topic: "DOM",
    q: "What is a Service Worker?",
    opts: ["A component that collects all API calls of the app in one place", "A script between page and network that makes offline use possible", "A script on the server that answers the API calls of the page", "A script that speeds up the page by using several CPU cores"],
    ans: 1,
    exp: "Service Workers are a type of Web Worker that act as a proxy between the browser and network. They can intercept and cache requests (enabling offline PWAs), handle push notifications, and perform background sync. They run on HTTPS only (except localhost)."
  },
  {
    topic: "DOM",
    q: "What is the Fetch API and how does it differ from XMLHttpRequest?",
    opts: ["fetch is synchronous; XMLHttpRequest is asynchronous", "fetch can only read JSON; XMLHttpRequest can read all types of data", "fetch rejects on status 404; XMLHttpRequest does not", "fetch returns a Promise; XMLHttpRequest works with callbacks"],
    ans: 3,
    exp: "The Fetch API is a modern replacement for XHR. It uses Promises, has a cleaner API with separate Request/Response/Headers objects, supports ReadableStreams for streaming responses, and works with async/await. XHR uses callbacks and event listeners."
  },
  {
    topic: "DOM",
    q: "What is <code>AbortController</code> used for?",
    opts: ["Removing an installed service worker", "Stopping an event from bubbling up further", "Ending a script that takes too long", "Cancelling a request that is still running"],
    ans: 3,
    exp: "AbortController creates an AbortSignal that you pass to fetch() (and other async ops). Calling controller.abort() cancels the fetch, causing the promise to reject with an AbortError. Essential for cleanup in React useEffect to cancel stale requests."
  },
  {
    topic: "DOM",
    q: "What is the difference between <code>setTimeout</code> and <code>queueMicrotask</code>?",
    opts: ["The microtask runs at once, in the middle of the current code", "The microtask runs first, before the next timer or event", "They run in the order in which they were called", "The timer runs first, before all microtasks that are waiting"],
    ans: 1,
    exp: "Microtasks (queueMicrotask, Promise.then) run immediately after the current synchronous task completes, before the browser paints or processes other macro-tasks. setTimeout schedules a macro-task, running after all microtasks. Microtask queue is drained completely before any macro-task runs."
  },
  {
    topic: "DOM",
    q: "What is the Web Storage API's storage limit, and what happens when it's exceeded?",
    opts: ["No limit, as long as the disk has free space", "About 1 MB; going over it silently drops data", "About 5 to 10 MB; going over it throws an error", "About 50 MB; going over it deletes the oldest keys"],
    ans: 2,
    exp: "Web Storage (localStorage/sessionStorage) has a limit of approximately 5-10MB per origin, varying by browser. When the quota is exceeded, setting an item throws a QuotaExceededError. Always wrap writes in try-catch for resilience."
  },
  {
    topic: "DOM",
    q: "What is the History API?",
    opts: ["Changing the URL and history without loading a new page", "Saving old versions of the page for the user", "Reading the bookmarks that the user has saved", "Reading which other websites the user has visited before yours"],
    ans: 0,
    exp: "The History API (window.history) allows SPAs to manipulate the browser URL and history stack without page reloads. pushState() adds a new entry, replaceState() modifies the current entry, and the popstate event fires when navigating back/forward."
  },
  {
    topic: "DOM",
    q: "What is the difference between <code>document.querySelector</code> and <code>document.getElementById</code>?",
    opts: ["querySelector takes any CSS selector; getElementById only an ID", "querySelector returns a live list; getElementById a copy", "querySelector returns all matches; getElementById only the first", "querySelector works on IDs only; getElementById on any attribute"],
    ans: 0,
    exp: "getElementById accepts only an ID string and is optimized/fast. querySelector accepts any valid CSS selector (#id, .class, tag, [attr], and complex selectors) but is slightly slower. querySelectorAll returns all matching NodeList; getElementsByTagName/ClassName return live HTMLCollections."
  },
  {
    topic: "DOM",
    q: "What is the Resize Observer API?",
    opts: ["It resizes an element to fit its parent", "It reports when the user changes the font size", "It reports when the size of an element changes", "It reports only when the window changes its size"],
    ans: 2,
    exp: "ResizeObserver notifies when an element's content rect size changes. It's more efficient than listening to window resize events and polling element dimensions, and it works for element-level size changes regardless of cause (font change, CSS change, parent resize)."
  },
  {
    topic: "DOM",
    q: "What is a DocumentFragment?",
    opts: ["A copy of the document that cannot be changed", "A holder in memory for nodes that are added in one step", "A part of the page with its own styles, separate from the rest", "A second HTML document inside an iframe"],
    ans: 1,
    exp: "DocumentFragment is a minimal DOM node that exists in memory without being part of the main DOM. You can append many child nodes to it, then append the fragment to the DOM in one operation — triggering only one reflow/repaint instead of many."
  },
  {
    topic: "DOM",
    q: "What is the Page Visibility API used for?",
    opts: ["Showing and hiding single elements with CSS", "Hiding private parts of a page from other users", "Knowing whether the user can see the tab right now", "Knowing whether an element was scrolled into view"],
    ans: 2,
    exp: "The Page Visibility API provides document.visibilityState ('visible'/'hidden') and a visibilitychange event. It's used to pause videos, timers, polling, or animations when the user switches tabs, saving resources and improving performance."
  },
  {
    topic: "DOM",
    q: "What is the Broadcast Channel API?",
    opts: ["It sends messages between React components only", "It sends messages between the pages of two different websites", "It sends messages from the server to all users", "It sends messages between tabs of the same origin"],
    ans: 3,
    exp: "BroadcastChannel allows same-origin browsing contexts (tabs, iframes, workers) to send messages to each other. Unlike postMessage (which requires a reference), any context listening on the same channel name receives the message — useful for syncing auth state across tabs."
  },
  {
    topic: "DOM",
    q: "What is the <code>structuredClone</code> function?",
    opts: ["It makes a deep copy, including Map, Set and Date", "It turns an object into a JSON string and back", "It makes a shallow copy, like the spread operator", "It copies a component together with its state"],
    ans: 0,
    exp: "structuredClone() creates a deep clone using the structured clone algorithm, which handles circular references and complex types (Map, Set, Date, RegExp, ArrayBuffer) that JSON.parse/stringify cannot. Available in modern browsers and Node 17+."
  },
  {
    topic: "DOM",
    q: "What is the Clipboard API?",
    opts: ["It stops users from copying text off the page", "It reports each time another app copies something", "It reads and writes the clipboard, with permission", "It keeps a history of all things the user copied"],
    ans: 2,
    exp: "The Clipboard API (navigator.clipboard) provides promise-based async access to read and write text and other data. writeText()/write() require the page to be focused; readText()/read() may need explicit user permission. It replaces the older document.execCommand('copy')."
  },
  {
    topic: "DOM",
    q: "What is the Web Crypto API?",
    opts: ["A place in the browser in which it stores the passwords of a user", "A library you install to use RSA in the browser", "A protocol for logging in without any password", "Built-in functions for hashing, signing and encryption"],
    ans: 3,
    exp: "The Web Crypto API (window.crypto.subtle) provides low-level cryptographic operations in the browser: key generation, encryption (AES-GCM), digital signatures, hashing (SHA-256), and key derivation (PBKDF2). window.crypto.getRandomValues() generates cryptographically secure random numbers."
  },
  {
    topic: "DOM",
    q: "What does <code>navigator.onLine</code> and the <code>online</code>/<code>offline</code> events provide?",
    opts: ["A way to switch the browser to offline mode in code", "A rough sign of being online, not proof of internet access", "The speed and quality of the connection, in real time", "Proof that a certain server can be reached right now"],
    ans: 1,
    exp: "navigator.onLine returns true/false indicating whether the browser has a network connection. The online/offline events fire on window when the status changes. Important caveat: true means connected to a network, NOT necessarily to the internet."
  },
  {
    topic: "DOM",
    q: "What is <code>requestIdleCallback</code>?",
    opts: ["It runs less important work when the browser is free", "It logs the user out after some time without input", "It runs a function after a fixed delay in milliseconds", "It stops animations while the user does nothing"],
    ans: 0,
    exp: "requestIdleCallback fires a callback during browser idle periods. It's ideal for non-critical tasks like analytics, prefetching, or cleanup that shouldn't compete with user interactions. The callback receives a deadline object to check remaining idle time. Not available in Safari."
  },
  {
    topic: "DOM",
    q: "What is the difference between <code>load</code> and <code>DOMContentLoaded</code> events?",
    opts: ["They fire together, but on two different objects", "DOMContentLoaded comes first; load also waits for images", "load fires on each navigation, also in single-page apps", "load comes first; DOMContentLoaded also waits for images"],
    ans: 1,
    exp: "DOMContentLoaded fires when the HTML document has been fully parsed and the DOM is built (without waiting for images, stylesheets, or subframes). window.load fires when the entire page including all dependent resources (images, stylesheets) has fully loaded."
  },
  {
    topic: "DOM",
    q: "What is the Drag and Drop API?",
    opts: ["A CSS property that lets the user move any element of the page", "A library that must be installed before use", "Events and a data object for dragging things in a page", "An API for swipes on phones and tablets"],
    ans: 2,
    exp: "The HTML5 Drag and Drop API uses the draggable attribute on elements and events: dragstart (data set via dataTransfer.setData()), dragover (must call preventDefault() to allow drop), drop (read data via dataTransfer.getData()). The DataTransfer object carries data between source and target."
  },

  // ────────── BROWSER SECURITY (Q131–150) ──────────
  {
    topic: "Security",
    q: "What is Cross-Site Scripting (XSS) and how does React prevent it?",
    opts: ["Stealing cookies on the network; React encrypts them first", "Changing database queries; React checks each input field", "Sending requests in the user's name; React adds a token to forms", "Running foreign scripts in a page; JSX escapes values by default"],
    ans: 3,
    exp: "XSS allows attackers to inject scripts into pages viewed by other users. React's JSX automatically escapes all string values before rendering them as DOM text nodes, preventing injection. The only way to bypass this is dangerouslySetInnerHTML — which should be used with DOMPurify sanitization."
  },
  {
    topic: "Security",
    q: "What is the Same-Origin Policy (SOP)?",
    opts: ["A cookie may only be used by one browser tab", "A page may only link to pages of its own origin", "A page may only load images from its own origin", "A script may only read data from its own origin"],
    ans: 3,
    exp: "The Same-Origin Policy prevents malicious scripts from one origin from accessing sensitive data on another origin. Two URLs share an origin only if protocol, domain, and port all match. SOP blocks cross-origin DOM access, fetch requests, and cookie access."
  },
  {
    topic: "Security",
    q: "What is CORS and how does it work?",
    opts: ["Headers with which a server allows other origins to read it", "A tunnel that hides which site sends the request", "A setting in the page with which you can switch off all origin checks", "A cache that is shared between several websites"],
    ans: 0,
    exp: "CORS allows servers to specify who can access their resources. The server responds with Access-Control-Allow-Origin headers. For non-simple requests, browsers send a preflight OPTIONS request first. Without proper CORS headers, the browser blocks the response despite the server sending it."
  },
  {
    topic: "Security",
    q: "What is the difference between CORS preflight and simple requests?",
    opts: ["Requests with a body are always sent twice", "Unusual requests are first announced with OPTIONS", "Requests over HTTPS are first announced with OPTIONS", "Requests from logged-in users skip all checks"],
    ans: 1,
    exp: "Simple requests meet criteria: method is GET/HEAD/POST, only safe headers (Content-Type: application/x-www-form-urlencoded, multipart/form-data, text/plain). Non-simple requests (JSON body, custom headers, DELETE/PUT) trigger an OPTIONS preflight. The preflight checks CORS permission before the actual request."
  },
  {
    topic: "Security",
    q: "What is Cross-Site Request Forgery (CSRF) and how is it prevented?",
    opts: ["It runs a script in the page of a user; escaping stops it", "It sends too many requests to a server; rate limits stop it", "It uses the user's login to send unwanted requests; tokens stop it", "It changes the database query; parameters stop it"],
    ans: 2,
    exp: "CSRF tricks browsers into sending authenticated requests to a different site. Defenses: CSRF tokens (synchronized pattern), SameSite=Strict/Lax cookies (prevents cross-site sending), Origin/Referer header validation, and CORS. Modern SPAs using JSON APIs are less vulnerable since browsers don't auto-send JSON."
  },
  {
    topic: "Security",
    q: "What is Content Security Policy (CSP)?",
    opts: ["A header that forces the browser to use HTTPS only", "A header that lists where scripts and styles may come from", "A header that says which cookies a page may set", "A header that allows pages of other origins to read the response"],
    ans: 1,
    exp: "CSP is an HTTP response header that tells browsers which content sources are trusted. By disallowing inline scripts and restricting script sources (e.g., Content-Security-Policy: script-src 'self'), you dramatically reduce XSS attack surfaces. Violations can be reported via report-uri."
  },
  {
    topic: "Security",
    q: "What is the <code>HttpOnly</code> cookie attribute?",
    opts: ["JavaScript in the page cannot read the cookie", "The cookie is sent only with GET requests", "The cookie is deleted when the browser is closed", "The cookie is sent only over plain HTTP, not HTTPS"],
    ans: 0,
    exp: "The HttpOnly attribute prevents JavaScript (document.cookie) from accessing the cookie. This is crucial for session tokens — even if an XSS attack occurs, the script cannot steal HttpOnly cookies. The cookie is still sent with HTTP requests automatically."
  },
  {
    topic: "Security",
    q: "What does the <code>SameSite</code> cookie attribute do?",
    opts: ["Whether the cookie is shared between all subdomains", "Whether the cookie is stored in encrypted form on disk", "Whether the cookie goes along with requests from other sites", "Whether the cookie can be read by the scripts that run on the same site"],
    ans: 2,
    exp: "SameSite mitigates CSRF. Strict: cookie never sent cross-site. Lax: cookie sent with top-level navigation GET requests (links) but not cross-site POST/AJAX — a reasonable default. None: cookie sent in all cross-site requests (requires Secure attribute). Modern browsers default to Lax."
  },
  {
    topic: "Security",
    q: "What is Clickjacking and how is it prevented?",
    opts: ["Many false clicks overload the server; limit the rate", "A hidden frame makes users click on something else; block framing", "A false mail makes users enter a password; use a second factor", "A foreign script clicks on buttons in the page; escape all input"],
    ans: 1,
    exp: "Clickjacking overlays your page invisibly over another, tricking users into clicking your UI when they think they're clicking something else. Defenses: X-Frame-Options: DENY/SAMEORIGIN (legacy) or CSP frame-ancestors directive (modern). frame-ancestors takes precedence over X-Frame-Options."
  },
  {
    topic: "Security",
    q: "What is Subresource Integrity (SRI)?",
    opts: ["A hash that shows whether a file from a CDN was changed", "A check that the certificate of a server is still valid", "A test that all scripts of a page have finished loading", "A signature that protects a cookie from being changed"],
    ans: 0,
    exp: "SRI uses a cryptographic hash (SHA-256/384/512) in the integrity attribute of <script> and <link> tags. The browser computes the hash of the downloaded resource and rejects it if it doesn't match — preventing compromised CDN attacks."
  },
  {
    topic: "Security",
    q: "What is the Secure cookie attribute?",
    opts: ["It cannot be read by scripts in the page", "It is sent only over HTTPS connections", "It is stored in encrypted form on disk", "It is sent only after the user has logged in"],
    ans: 1,
    exp: "The Secure attribute ensures the cookie is only sent in requests over HTTPS, never HTTP. This prevents the cookie from being exposed in transit via man-in-the-middle attacks. Always combine with HttpOnly for session cookies."
  },
  {
    topic: "Security",
    q: "What is an Open Redirect vulnerability?",
    opts: ["A redirect goes from HTTPS back to HTTP", "A redirect sends the user around in a circle for ever", "A redirect loses the login of the user", "A redirect address from the user is not checked"],
    ans: 3,
    exp: "Open redirects occur when a page redirects to a URL from an untrusted source (e.g., /redirect?url=evil.com). Attackers exploit them for phishing — users trust the legitimate domain in the URL. Prevent by validating redirect URLs against a whitelist."
  },
  {
    topic: "Security",
    q: "What is the X-Content-Type-Options header?",
    opts: ["Stops the browser from guessing another file type", "Stops the browser from caching the response", "Tells the browser how the content is compressed", "Tells the browser which language the page is in"],
    ans: 0,
    exp: "X-Content-Type-Options: nosniff instructs browsers not to perform MIME-type sniffing. Without it, browsers might interpret a text/plain response as JavaScript, enabling attacks where an attacker uploads a file that gets executed as a script."
  },
  {
    topic: "Security",
    q: "What is the Strict-Transport-Security (HSTS) header?",
    opts: ["Tells the browser to trust only one certificate", "Tells the browser to encrypt the cookies of the site", "Tells the browser to use only HTTPS for this site", "Tells the browser to load only scripts over HTTPS"],
    ans: 2,
    exp: "HSTS (Strict-Transport-Security: max-age=31536000; includeSubDomains) forces browsers to use HTTPS for all future connections to the domain for the specified duration. It prevents SSL stripping attacks where a MITM downgrades HTTPS to HTTP."
  },
  {
    topic: "Security",
    q: "What is a timing attack in web security?",
    opts: ["Using the moment between a check and its use", "Trying a login again when the session runs out", "Sending requests so fast that the server gives up", "Learning a secret from how long an answer takes"],
    ans: 3,
    exp: "Timing attacks exploit the fact that cryptographic and comparison operations take measurable different amounts of time depending on inputs. For string comparisons (passwords, tokens), use constant-time comparison functions to prevent leaking information about correct values."
  },
  {
    topic: "Security",
    q: "What does <code>rel='noopener noreferrer'</code> on links do?",
    opts: ["The new page gets no access to yours, and no referrer", "The new page opens in a private window", "Search engines do not follow the link and do not index its page", "The link cannot lead to a page on another domain"],
    ans: 0,
    exp: "Without noopener, a new tab opened via window.open or target=_blank can access the opener's window object and redirect it (tabnapping). noopener severs this connection. noreferrer additionally suppresses the Referer header and implies noopener. Both are best practice for external links."
  },
  {
    topic: "Security",
    q: "What is prototype pollution in JavaScript?",
    opts: ["Changing the code of a package before it is installed", "Overwriting a class with another of the same name", "Changing Object.prototype, which affects all objects", "Adding so many properties that memory runs out"],
    ans: 2,
    exp: "Prototype pollution occurs when an attacker modifies Object.prototype properties (e.g., via __proto__ in JSON). Since all JS objects inherit from Object.prototype, polluting it can affect application behavior globally. Prevent by validating input, using Object.create(null), or using Map instead of plain objects."
  },
  {
    topic: "Security",
    q: "What is the difference between authentication and authorization?",
    opts: ["Authentication: on the server. Authorization: in the browser", "Authentication: for users. Authorization: for machines", "Authentication: what you may do. Authorization: who you are", "Authentication: who you are. Authorization: what you may do"],
    ans: 3,
    exp: "Authentication (AuthN) establishes identity — who are you? (login, JWT, OAuth). Authorization (AuthZ) controls access — what can you do? (roles, permissions, scopes). You must authenticate before you can authorize. RBAC and ABAC are authorization models."
  },
  {
    topic: "Security",
    q: "What is a JWT (JSON Web Token) and what are its components?",
    opts: ["An encrypted cookie with an ID, a date and a key", "A signed token with a header, a payload and a signature", "A certificate with a public key, a private key and a name", "A random string that the server looks up in a table"],
    ans: 1,
    exp: "A JWT has three parts separated by dots: Header (token type and signing algorithm), Payload (claims: sub, iat, exp, custom data), Signature (HMAC-SHA256 or RSA signature). The signature verifies integrity. JWTs are not encrypted by default — don't put sensitive data in payload unless using JWE."
  },
  {
    topic: "Security",
    q: "What is OAuth 2.0's Authorization Code with PKCE flow used for?",
    opts: ["Storing passwords in the browser safely", "Letting two servers talk without any user", "Giving API keys to partners of a company", "Logging in from apps that cannot keep a secret"],
    ans: 3,
    exp: "PKCE (Proof Key for Code Exchange) was designed for public clients (SPAs, native apps) that can't store a client secret. The client generates a code_verifier, hashes it to code_challenge, and sends it with the auth request. When exchanging the code for tokens, the server verifies the original verifier — preventing auth code interception attacks."
  },

  // ────────── REDUX & STATE MANAGEMENT (Q151–170) ──────────
  {
    topic: "Redux",
    q: "What are the three core principles of Redux?",
    opts: ["One store, read-only state, changes by pure functions", "One store, encrypted state, changes by middleware", "One store for each page, mutable state, changes by events", "Many stores, shared state, changes by observers"],
    ans: 0,
    exp: "Redux is built on: (1) Single source of truth — the entire app state lives in one store. (2) State is read-only — the only way to change state is dispatching an action. (3) Changes are made with pure reducers — predictable, testable functions."
  },
  {
    topic: "Redux",
    q: "What is Redux Toolkit and why was it created?",
    opts: ["A middleware that is only for async actions", "A set of ready-made buttons and forms for Redux", "The official toolset that makes Redux shorter to write", "A new library that works without a Redux store"],
    ans: 2,
    exp: "Redux Toolkit (RTK) addresses Redux's verbosity. It includes configureStore (simple setup with DevTools), createSlice (combines actions + reducers), createAsyncThunk (async logic), and RTK Query (data fetching). It uses Immer internally to allow 'mutating' state syntax."
  },
  {
    topic: "Redux",
    q: "What does Redux Thunk middleware enable?",
    opts: ["Running all reducers in the background", "Dispatching functions, for async logic", "Combining many actions into a single one", "Sending the state to other browser tabs"],
    ans: 1,
    exp: "Redux Thunk intercepts dispatched functions. Instead of requiring plain objects, it calls the function with (dispatch, getState), allowing you to perform async operations and dispatch actions based on results. RTK's createAsyncThunk builds on this."
  },
  {
    topic: "Redux",
    q: "What is the purpose of Redux Saga?",
    opts: ["Handling routes and their history in a Redux app", "Handling complex async flows with generator functions", "Handling the state of the app without actions, reducers or a store", "Handling forms and their validation in a Redux app"],
    ans: 1,
    exp: "Redux Saga uses ES6 generators to write async side effects as synchronous-looking code. Effects (call, put, take, select) are plain objects, making sagas highly testable. It excels at complex flows: retry logic, parallel requests, cancellation, and race conditions."
  },
  {
    topic: "Redux",
    q: "What is a Redux selector and why use <code>createSelector</code> from Reselect?",
    opts: ["It creates a reducer with full type safety", "It chooses which middleware handles an action", "It dispatches an action when the state changes", "It computes again only when its inputs change"],
    ans: 3,
    exp: "Selectors extract derived data from the Redux store. createSelector (Reselect) creates memoized selectors — they return cached results if inputs haven't changed. This prevents expensive recalculations and unnecessary component re-renders when unrelated state changes."
  },
  {
    topic: "Redux",
    q: "What is the Redux <code>combineReducers</code> utility?",
    opts: ["It merges action types with the same name into one", "It joins several middlewares into one pipeline", "It joins reducers, each with its own part of the state", "It runs reducers one by one over the whole state"],
    ans: 2,
    exp: "combineReducers splits the root reducer into smaller functions, each responsible for a slice of state. The resulting reducer delegates state management for each key to the corresponding slice reducer. Each slice reducer receives only its own slice as state."
  },
  {
    topic: "Redux",
    q: "What does RTK Query provide?",
    opts: ["Sending each change to all users in real time", "Writing GraphQL schemas inside a slice", "Fetching and caching data, with generated hooks", "Building a REST API from a Redux store"],
    ans: 2,
    exp: "RTK Query is an advanced data fetching and caching solution. Define API endpoints once, get auto-generated React hooks (useGetPostQuery, useAddPostMutation), automatic loading/error states, caching, deduplication, polling, and tag-based invalidation — without manual state management."
  },
  {
    topic: "Redux",
    q: "What is Zustand compared to Redux?",
    opts: ["A small store that you read with a hook, without reducers", "A replacement for useState that works in one component", "A state library that only works in React Native", "A middleware that adds async actions to a Redux store"],
    ans: 0,
    exp: "Zustand is a lightweight state management solution. You create a store with a set function, read and write state directly without dispatch/action/reducer boilerplate. It's simpler than Redux for moderate complexity and doesn't require a Provider (uses module-level store)."
  },
  {
    topic: "Redux",
    q: "What is Jotai's approach to state management?",
    opts: ["State in classes; components inherit from them", "State in small atoms; components use only those they need", "State in one big tree; components read their part of it with selectors", "State on the server; components ask for it when needed"],
    ans: 1,
    exp: "Jotai uses atomic state: you define tiny state units (atoms), and components subscribe to individual atoms. Re-renders only happen when a specific atom changes, not the whole state tree. This is similar to Recoil but with a simpler API and less boilerplate."
  },
  {
    topic: "Redux",
    q: "What problem does React Query (TanStack Query) solve?",
    opts: ["Fetching, caching and refreshing data from a server", "Running animations when the state changes", "Sharing local state between distant components", "Keeping the values and errors of large forms"],
    ans: 0,
    exp: "React Query distinguishes server state (async, remotely owned) from client state (synchronous, locally owned). It handles fetching, caching (with stale-time and gc-time), background refetching, pagination, infinite queries, and mutations with optimistic updates — things that useState/useEffect does poorly."
  },
  {
    topic: "Redux",
    q: "In Redux, what makes a reducer a 'pure function'?",
    opts: ["It is declared with const and never changed again", "It handles each action type that exists in the app", "It changes the state directly instead of making a copy of it first", "Same inputs give the same output, without side effects"],
    ans: 3,
    exp: "Pure functions: (1) no side effects (no API calls, no mutations, no I/O), (2) deterministic — same (state, action) inputs always return the same new state. This makes reducers predictable, testable, and enables time-travel debugging in Redux DevTools."
  },
  {
    topic: "Redux",
    q: "What is the flux data flow pattern?",
    opts: ["Data moves only when a component asks for it", "Data moves in one direction: action, store, view", "Data moves from each view directly to other views", "Data moves in both directions between store and view"],
    ans: 1,
    exp: "Flux (and Redux) uses unidirectional data flow: UI dispatches an action → dispatcher routes it → store updates state → view re-renders. This predictable flow eliminates the complexity of two-way data binding and makes debugging easier."
  },
  {
    topic: "Redux",
    q: "What is Redux DevTools and what features does it provide?",
    opts: ["A log of all actions, and a way to go back in time", "A set of components for showing the store on a page", "A tool that writes slices and actions for you", "A tool that measures how fast each reducer runs"],
    ans: 0,
    exp: "Redux DevTools lets you inspect the entire history of dispatched actions and state changes, 'time-travel' to any point, and replay or skip actions. It integrates with RTK's configureStore automatically. Invaluable for debugging complex state interactions."
  },
  {
    topic: "Redux",
    q: "What is the purpose of Redux middleware?",
    opts: ["To replace the reducer when the state gets large", "To decide which components should render again", "To act on an action before it reaches the reducer", "To check that the state has the right types"],
    ans: 2,
    exp: "Redux middleware sits between action dispatch and the reducer. It's a higher-order function pattern: middleware(store)(next)(action). This allows you to intercept, transform, log, delay, or skip actions. Thunk, Saga, and Logger are all middleware."
  },
  {
    topic: "Redux",
    q: "When should you choose Redux over React Context?",
    opts: ["For a theme or a language that changes once in a while", "For any app, because it is always faster", "For data that lives only on the server", "For complex shared state that changes often"],
    ans: 3,
    exp: "Redux excels when: state update logic is complex (reducers/selectors), performance matters (granular subscriptions), you need dev tools, or team size requires conventions. Context is suitable for low-frequency global values (theme, locale, auth). Frequent Context updates can cause performance issues."
  },
  {
    topic: "Redux",
    q: "What is <code>createSlice</code> in Redux Toolkit?",
    opts: ["It creates the reducer and its actions in one place", "It cuts a large store into several smaller stores", "It creates a component that is linked to the store", "It creates a selector for one part of the state"],
    ans: 0,
    exp: "createSlice accepts a name, initial state, and reducers map. It auto-generates action creators (slice.actions.actionName), action type strings (name/actionName), and a reducer using Immer for immutable-seeming mutations. This eliminates the action type constant and action creator boilerplate."
  },
  {
    topic: "Redux",
    q: "What is MobX's approach to state management vs Redux?",
    opts: ["MobX uses pure functions, Redux uses classes", "MobX needs one single store, while Redux allows many of them", "MobX tracks who reads what and updates only those", "MobX updates by hand, Redux updates by itself"],
    ans: 2,
    exp: "MobX uses observable data structures and automatically tracks which components use which state, updating only those when state changes. Redux requires explicit actions/reducers/subscriptions. MobX is more flexible and less boilerplate-heavy but less predictable/debuggable than Redux."
  },
  {
    topic: "Redux",
    q: "What is <code>createAsyncThunk</code> in RTK?",
    opts: ["It writes a generator function for each request", "It dispatches pending, fulfilled and rejected for you", "It saves the answers of an API for the next visit", "It runs a reducer in the background until it is done"],
    ans: 1,
    exp: "createAsyncThunk accepts an action type string and an async payload creator. It dispatches actionType/pending before the async operation, actionType/fulfilled on success with the result, and actionType/rejected on failure. Use with extraReducers in createSlice to handle these states."
  },
  {
    topic: "Redux",
    q: "What is the purpose of the <code>extraReducers</code> field in <code>createSlice</code>?",
    opts: ["Adding a second store next to the main one", "Adding new action types while the app runs", "Running as a fallback when no other reducer fits the action", "Reacting to actions that were created elsewhere"],
    ans: 3,
    exp: "extraReducers allows a slice to respond to actions it didn't define. Using the builder callback (builder.addCase, builder.addMatcher), you can handle createAsyncThunk results, RTK Query endpoints, or other slice actions within this slice's reducer — enabling cross-slice state updates."
  },
  {
    topic: "Redux",
    q: "In RTK Query, what is cache invalidation via tags?",
    opts: ["The browser deletes old entries when space runs out", "Each entry gets a time, and is deleted when it is over", "A change marks tagged data as old, and it loads again", "A button lets the user clear the cache by hand"],
    ans: 2,
    exp: "RTK Query uses a tagging system: queries provide tags (providesTags), mutations invalidate tags (invalidatesTags). When a mutation invalidates a tag, all queries with that tag are re-fetched automatically. This keeps UI in sync without manual cache management."
  },

  // ────────── PERFORMANCE & BUNDLING (Q171–190) ──────────
  {
    topic: "Performance",
    q: "What is code splitting and how does it improve performance?",
    opts: ["Loading the CSS and JavaScript in separate files", "Running the code on several cores at once", "Removing code that nobody uses from the bundle", "Loading the code in parts, when they are needed"],
    ans: 3,
    exp: "Code splitting uses dynamic import() to split code into separate bundles loaded only when needed. Tools like webpack and Rollup support this natively. React.lazy/Suspense enable component-level splitting. Reduces initial JS payload, improving TTI and LCP."
  },
  {
    topic: "Performance",
    q: "What are Core Web Vitals?",
    opts: ["Loading, response and visual stability: LCP, INP, CLS", "Performance, SEO and accessibility scores from Lighthouse", "Memory, CPU and battery use of a page on phones", "Server time, database time and network time: TTFB, DB, RTT"],
    ans: 0,
    exp: "Core Web Vitals are: LCP (<2.5s) measures how quickly the main content loads. INP (replaced FID in 2024, <200ms) measures responsiveness to interactions. CLS (<0.1) measures unexpected layout shifts. These directly affect Google's search rankings and user experience."
  },
  {
    topic: "Performance",
    q: "What is tree shaking?",
    opts: ["Removing CSS classes that no page uses", "Removing empty nodes from the DOM", "Removing old versions of a package", "Removing exports that nobody imports"],
    ans: 3,
    exp: "Tree shaking analyzes ES module static imports/exports to determine which code is actually used and eliminates the rest from the bundle. Requires ES modules (not CommonJS), sideEffects: false in package.json, and is performed by webpack/Rollup during production builds."
  },
  {
    topic: "Performance",
    q: "What is lazy loading and how is it implemented in React?",
    opts: ["Loading parts of the page only when needed", "Loading all data after the user logs in", "Loading the page from a slower, cheaper server", "Loading files again when they have changed"],
    ans: 0,
    exp: "Lazy loading defers non-critical resources until needed. React.lazy(() => import('./Component')) creates a lazily-loaded component that only downloads its code when rendered. Combined with Suspense fallback, it shows a placeholder while loading. Images/iframes use the loading='lazy' HTML attribute."
  },
  {
    topic: "Performance",
    q: "What is memoization in the context of React performance?",
    opts: ["Keeping the answers of the server in the browser", "Keeping a result and using it while inputs stay the same", "Keeping the styles of a component in memory", "Keeping old versions of the state, so that the user can undo changes"],
    ans: 1,
    exp: "Memoization caches computed results. React.memo skips re-rendering a component if its props haven't changed. useMemo caches expensive computed values. useCallback caches function references. These prevent unnecessary work but add complexity — profile before memoizing."
  },
  {
    topic: "Performance",
    q: "What is virtualization (windowing) in lists?",
    opts: ["Rendering the list in a virtual DOM first", "Rendering only the rows that can be seen", "Rendering the list in a second window", "Loading the list from the server in pages"],
    ans: 1,
    exp: "Virtualization renders only the visible portion of a large list, recycling DOM nodes as the user scrolls. Instead of rendering 10,000 items (massive DOM, slow scroll), it renders ~20 visible items. Libraries: react-window (lightweight), TanStack Virtual (flexible), react-virtuoso."
  },
  {
    topic: "Performance",
    q: "What is the purpose of <code>webpack</code>'s <code>splitChunks</code> optimization?",
    opts: ["Building the project on several machines at once", "Putting the CSS of each component into its own file", "Putting shared libraries into files that can be cached", "Building the same code twice, for old and new browsers"],
    ans: 2,
    exp: "splitChunks (SplitChunksPlugin) extracts common/vendor code into separate chunks. This enables long-term browser caching — the vendor chunk (React, lodash) changes rarely, so returning users load it from cache even when your app code updates."
  },
  {
    topic: "Performance",
    q: "What is the difference between <code>defer</code> and <code>async</code> script loading?",
    opts: ["async is for modules only; defer is for normal scripts only", "async loads after the page; defer loads before the page", "defer runs when loaded; async waits for the HTML, in order", "async runs when loaded; defer waits for the HTML, in order"],
    ans: 3,
    exp: "Both attributes download scripts in parallel without blocking HTML parsing. async executes the script as soon as it downloads (unpredictable order, may pause parser). defer executes after the document is parsed, in order of appearance. defer is generally better for scripts that depend on the DOM or each other."
  },
  {
    topic: "Performance",
    q: "What is Critical Rendering Path optimization?",
    opts: ["Making the database answer the first query sooner", "Making all the images on the page as small as possible in bytes", "Showing the first screen sooner, by blocking it less", "Drawing the page on the graphics card only"],
    ans: 2,
    exp: "The Critical Rendering Path includes: HTML parsing → DOM construction, CSS parsing → CSSOM construction, render tree construction, layout, paint, and composite. Optimizations: inline critical CSS (avoid FOUC), defer non-critical JS, minimize render-blocking resources, use resource hints (preload, prefetch)."
  },
  {
    topic: "Performance",
    q: "What are resource hints and how are they used?",
    opts: ["Hints to load or connect early, such as preload", "Hints for the engine on how to compile code", "Hints for the browser about which CSS rules are the most important", "Hints on how long a file may be cached"],
    ans: 0,
    exp: "Resource hints optimize loading: <link rel='preload'> for critical resources needed soon (fonts, LCP image), <link rel='prefetch'> for next-page resources, <link rel='preconnect'> to establish connections early (CDNs, API hosts), <link rel='dns-prefetch'> for DNS resolution only (lower priority)."
  },
  {
    topic: "Performance",
    q: "What is Cumulative Layout Shift (CLS) and how do you fix it?",
    opts: ["Scripts that fail; add an error boundary", "Content that jumps; reserve space for it", "Content that loads slowly; use a CDN", "Animations that are not smooth; use transform"],
    ans: 1,
    exp: "CLS measures how much visible content unexpectedly shifts position during loading. Common causes: images without width/height attributes (browser can't reserve space), ads/embeds, web fonts causing FOUT. Fixes: always set image dimensions, use aspect-ratio boxes, specify font-display, avoid inserting content above existing content."
  },
  {
    topic: "Performance",
    q: "What is HTTP/2 and how does it improve web performance?",
    opts: ["All traffic is encrypted, so HTTPS is not needed", "The server keeps a socket open for messages", "Each request gets a connection of its own", "Many requests share one connection at once"],
    ans: 3,
    exp: "HTTP/2 addresses HTTP/1.1 limitations: multiplexing allows multiple requests/responses simultaneously over one TCP connection (no more 6 parallel connection limit). HPACK compresses headers. Binary framing is more efficient. This changes bundling strategy — HTTP/2 makes many small files less penalizing."
  },
  {
    topic: "Performance",
    q: "What is the purpose of <code>React.Profiler</code>?",
    opts: ["Measuring how long parts of the UI take to render", "Measuring how long each network request takes", "Measuring how large the bundle is after the build", "Measuring how long the server takes to answer"],
    ans: 0,
    exp: "React.Profiler wraps a component subtree and calls an onRender callback with timing info: which component, render phase (mount/update), actual and base duration. Use it to identify components that render too often or take too long to render."
  },
  {
    topic: "Performance",
    q: "What is the difference between <code>React.Profiler</code>, React DevTools Profiler, and the browser Performance tab?",
    opts: ["One each for memory, for the network, and for the CPU", "An API in code, a view of renders, and the full timeline", "A view of renders, the full timeline, and an API in code", "Three names for one tool, in three different places"],
    ans: 1,
    exp: "React.Profiler is a JSX component for programmatic measurements. React DevTools Profiler records and visualizes component render timing as flame graphs. Browser Performance tab records everything including paint, layout, network, and JS execution for full page analysis."
  },
  {
    topic: "Performance",
    q: "What is debouncing vs throttling?",
    opts: ["Throttle waits for a pause; debounce runs at a steady rate", "Debounce is for clicks; throttle is for key presses", "Debounce waits for a pause; throttle runs at a steady rate", "Debounce drops all calls; throttle keeps all of them"],
    ans: 2,
    exp: "Debouncing delays execution until a function hasn't been called for a set period — ideal for search inputs (wait until user stops typing). Throttling ensures a function executes at most once per interval — ideal for scroll handlers, resize, and mousemove where consistent rate matters."
  },
  {
    topic: "Performance",
    q: "What is the purpose of Service Worker caching strategies like Cache-First and Network-First?",
    opts: ["Choosing which files the server may delete first", "Choosing between localStorage and cookies", "Choosing which CDN location answers a request", "Choosing between speed from the cache and fresh data"],
    ans: 3,
    exp: "Service Worker caching strategies: Cache-First (fast, good for assets, may serve stale), Network-First (always fresh, degraded offline), Stale-While-Revalidate (return cached immediately, update in background — balance of speed and freshness), Cache-Only, Network-Only."
  },
  {
    topic: "Performance",
    q: "What is Content Delivery Network (CDN) and how does it improve performance?",
    opts: ["Servers that divide requests over several backends", "Servers near the users that keep copies of the content", "A service that checks new content for mistakes before it is published", "A faster cable between the browser and the origin"],
    ans: 1,
    exp: "CDNs distribute content across edge nodes worldwide. When a user requests a resource, the CDN serves it from the nearest PoP (Point of Presence), reducing round-trip time. Benefits: lower latency, reduced origin load, DDoS mitigation, and edge computing capabilities."
  },
  {
    topic: "Performance",
    q: "What is the <code>will-change</code> CSS property's effect on rendering performance?",
    opts: ["It switches off the graphics card for the element", "It has no effect, as it is only a comment for people", "It stops the element from being drawn again", "It prepares a layer in advance, at the cost of memory"],
    ans: 3,
    exp: "will-change: transform hints to the browser to promote an element to its own compositor layer before an animation starts, preventing repaint. This enables GPU-accelerated compositing. However, overuse wastes memory. Apply only to elements that genuinely need it, and remove after animation."
  },
  {
    topic: "Performance",
    q: "What is the difference between paint and composite operations in the browser rendering pipeline?",
    opts: ["Composite draws the pixels; paint puts layers together", "Paint is for text and composite is only for images", "Paint draws the pixels; composite puts layers together", "Paint happens once at the start; composite each time"],
    ans: 2,
    exp: "Browser rendering pipeline: Style → Layout → Paint → Composite. Paint rasterizes visual elements into pixels (expensive). Composite combines layers on the GPU (very cheap). Animations using only transform and opacity skip Layout and Paint, compositing directly on GPU — this is why you should animate these instead of top/left or background-color."
  },
  {
    topic: "Performance",
    q: "What is the purpose of the <code>loading='lazy'</code> attribute on images?",
    opts: ["Images load first in a blurred, small version", "Images load when the user scrolls near them", "Images load with an animation from CSS", "Images load after all JavaScript has run"],
    ans: 1,
    exp: "The native loading='lazy' attribute tells the browser to defer loading images and iframes until they near the viewport. This reduces initial page load time, bandwidth, and resource contention. Always set width/height attributes alongside lazy loading to prevent CLS."
  },

  // ────────── TYPESCRIPT, TESTING & TOOLING (Q191–200) ──────────
  {
    topic: "TypeScript",
    q: "What is the difference between <code>interface</code> and <code>type</code> in TypeScript?",
    opts: ["Interfaces exist at runtime; types do not", "Interfaces cannot be generic; types can be", "Interfaces can be merged; types can also be unions", "Types can be merged; interfaces can also be unions"],
    ans: 2,
    exp: "interfaces support declaration merging (multiple declarations of same name are merged) and are exclusively for object types. type aliases can represent any type (unions, intersections, primitives, tuples, template literals). For object shapes, both work — interfaces are often preferred for public APIs due to better error messages and declaration merging."
  },
  {
    topic: "TypeScript",
    q: "What is TypeScript's <code>as const</code> assertion?",
    opts: ["It makes values readonly and keeps the exact literals", "It changes the type of a value without any check, as a cast does", "It turns a value into a constant at runtime", "It checks the value again when the program runs"],
    ans: 0,
    exp: "as const tells TypeScript to infer the narrowest possible type for an expression. Strings become literal types ('hello' instead of string), numbers become literal types, arrays become readonly tuples. Essential for patterns like: const ROUTES = ['/home', '/about'] as const."
  },
  {
    topic: "TypeScript",
    q: "What are TypeScript generics and when would you use them?",
    opts: ["Types as parameters, for code that works with many types", "A base class from which other types inherit", "A way to switch off all type checks for one function or one file", "A check of the type while the program is running"],
    ans: 0,
    exp: "Generics add type parameters to functions, interfaces, and classes: function identity<T>(arg: T): T. They enable reusable, type-safe code that works across types without losing type information. Common examples: Array<T>, Promise<T>, useState<T>, custom hooks, and utility functions."
  },
  {
    topic: "TypeScript",
    q: "What is the purpose of utility types like <code>Partial</code>, <code>Required</code>, <code>Pick</code>, and <code>Omit</code>?",
    opts: ["They help to write tests for your types", "They build new types from existing ones", "They add ready-made CSS classes to a component", "They check the types of values at runtime"],
    ans: 1,
    exp: "TypeScript utility types transform existing types: Partial<T> (all optional), Required<T> (all required), Readonly<T> (all readonly), Pick<T, 'a'|'b'> (extract keys), Omit<T, 'a'|'b'> (exclude keys), Record<K,V> (object with typed keys/values), ReturnType<F>, Parameters<F>."
  },
  {
    topic: "Testing",
    q: "What is the testing philosophy behind React Testing Library?",
    opts: ["Test what users see and do, not the internals", "Test by comparing screenshots of the page", "Test each internal function and state variable", "Test only components that render on the server"],
    ans: 0,
    exp: "RTL's philosophy is 'the more your tests resemble the way your software is used, the more confidence they give you.' This means querying by role, label, or text (like a user/screen reader), not by class names or implementation details. Tests are more resilient to refactoring."
  },
  {
    topic: "Testing",
    q: "What is the difference between <code>getBy</code>, <code>queryBy</code>, and <code>findBy</code> in React Testing Library?",
    opts: ["getBy waits, queryBy throws, findBy returns null", "getBy throws, queryBy returns null, findBy waits", "getBy returns null, queryBy waits, findBy throws", "All of them wait, but for a different time"],
    ans: 1,
    exp: "RTL query variants: getBy*/getAllBy* throw errors when not found — for elements that should always be there. queryBy*/queryAllBy* return null/empty array — for asserting elements are absent. findBy*/findAllBy* return Promises and retry until element appears — for async content."
  },
  {
    topic: "Testing",
    q: "What is the purpose of <code>vi.mock()</code> (Vitest) or <code>jest.mock()</code>?",
    opts: ["Running the tests of a file in parallel", "Making random test data for a component", "Writing the test files for a module", "Replacing a module with a fake one in a test"],
    ans: 3,
    exp: "jest.mock()/vi.mock() replaces a module's actual implementation with mocks in the test environment. This lets you test components in isolation without real API calls, side effects, or complex dependencies. Mock function implementations can be configured per test."
  },
  {
    topic: "Testing",
    q: "What is the difference between unit, integration, and E2E tests?",
    opts: ["The whole app, one unit, several units together", "Before, during, and after the deployment", "One unit, several units together, the whole app", "The server, the network, and the browser"],
    ans: 2,
    exp: "Testing pyramid: Unit tests (fast, isolated, many), Integration tests (test unit interactions, moderate), E2E tests (test full flows in browser, slow, few). RTL sits between unit and integration. Playwright/Cypress are E2E. Each layer catches different categories of bugs."
  },
  {
    topic: "Testing",
    q: "What is MSW (Mock Service Worker) used for in testing?",
    opts: ["Replacing the Redux store with a fake one", "Running all tests in a real browser", "Answering network requests with fake data in tests", "Testing whether a service worker was installed correctly"],
    ans: 2,
    exp: "MSW intercepts HTTP requests in tests (and browser dev) using Service Workers or Node.js interceptors. Your app code makes real fetch/axios calls; MSW intercepts and returns mock responses. This is more robust than mocking fetch directly — it works regardless of how HTTP is called."
  },
  {
    topic: "TypeScript",
    q: "What is the TypeScript <code>satisfies</code> operator (TS 4.9+)?",
    opts: ["Checks a value against a type while the program runs", "Changes the type of a value without checking it", "Compares two values and their types for equality", "Checks a value against a type but keeps its exact type"],
    ans: 3,
    exp: "The satisfies operator (expr satisfies Type) checks that an expression is compatible with a type without changing the inferred type. Unlike type annotation (const x: Type = ...) which widens types, satisfies preserves literal inference. Useful for config objects where you want both type checking and autocomplete on values."
  },
  {
    topic: "DOM",
    q: "What is the <code>PerformanceObserver</code> API?",
    opts: ["Getting performance entries, such as LCP, as they happen", "Getting the render times of each React component", "Getting the content of all network requests", "Getting the memory use of each object that exists on the page"],
    ans: 0,
    exp: "PerformanceObserver observes and collects performance metrics in real-time using a callback. Observe types like 'largest-contentful-paint', 'layout-shift', 'first-input', 'longtask', and 'resource'. It's how analytics tools and the web-vitals library measure Core Web Vitals in production."
  },
  {
    topic: "React",
    q: "What is the difference between <code>React.createContext</code> default value and the Provider value?",
    opts: ["The default is used in tests, the Provider in production", "The default is used only when there is no Provider above", "The default wins when both of them have a value", "The default is used until the Provider has finished loading"],
    ans: 1,
    exp: "createContext(defaultValue) — the default value is only used by consumers that have no Provider ancestor in the tree. In practice, most apps always have a Provider, so the default is rarely hit. It's useful for testing components in isolation without wrapping in a Provider."
  },
  {
    topic: "Next.js",
    q: "What is <code>next build</code> output mode and what is the difference between <code>output: 'export'</code> and the default?",
    opts: ["It builds faster, but writes the same output", "It writes a Docker image with a small server", "It lets other projects import the pages", "It writes static files that need no Node.js server"],
    ans: 3,
    exp: "By default, next build produces an optimized Node.js application for hybrid rendering. With output: 'export' (next export), Next.js generates purely static HTML files for every page — no Node.js server required, deployable to any static CDN. Trade-off: no SSR, no API routes, no ISR, no middleware."
  },
  {
    topic: "Security",
    q: "What is a Content Security Policy nonce?",
    opts: ["A token that keeps the user logged in", "A user name for reading the reports of blocked scripts", "A hash of a script that never changes between requests", "A random value per request that allows certain scripts"],
    ans: 3,
    exp: "A CSP nonce (number used once) is a random value generated per request, included in the CSP header (script-src 'nonce-VALUE') and the nonce attribute of trusted inline scripts. Since attackers can't predict the nonce, their injected scripts won't have it and will be blocked — enabling inline scripts with CSP security."
  },
  {
    topic: "Redux",
    q: "What is the difference between <code>connect()</code> (react-redux) and <code>useSelector</code>/<code>useDispatch</code> hooks?",
    opts: ["connect is for async actions; the hooks for normal ones", "connect is the newer way; the hooks are deprecated", "connect wraps a component; the hooks are used inside it", "connect only reads state; the hooks can also dispatch"],
    ans: 2,
    exp: "connect() is React-Redux's original HOC that maps state/dispatch to props. useSelector() reads from store (re-renders when selected value changes) and useDispatch() returns the dispatch function. Hooks eliminate the boilerplate of mapStateToProps/mapDispatchToProps and are the recommended approach."
  },
  {
    topic: "Performance",
    q: "What is the purpose of <code>&lt;link rel='preload'&gt;</code> and when should it be used?",
    opts: ["Loading an important file earlier than usual", "Loading a page before the user clicks a link", "Loading a file after the page has been shown", "Loading all files again when they are old"],
    ans: 0,
    exp: "preload hints the browser to fetch a resource with high priority, immediately, even before it would normally be discovered. Use for: render-blocking fonts (prevent FOUT), hero/LCP images, and critical scripts. Avoid over-using — every preloaded resource competes for bandwidth. Use with as='font/image/script/style'."
  },
  {
    topic: "TypeScript",
    q: "What are TypeScript discriminated unions and what problem do they solve?",
    opts: ["A shared class makes two types into one", "A type that is checked only at runtime", "A shared field tells TypeScript which type it is", "A union that may only contain strings"],
    ans: 2,
    exp: "Discriminated unions use a shared literal field (e.g. type: 'circle' | 'square') to distinguish union members. TypeScript narrows the type in switch/if statements based on this discriminant, giving full type safety for each case. Ideal for state machines, action types, API response shapes."
  },
  {
    topic: "DOM",
    q: "What is the difference between <code>window.location.href</code>, <code>history.pushState</code>, and <code>location.replace</code>?",
    opts: ["No reload, reload, and reload with a history entry", "Reload, no reload, and reload without a history entry", "Reload in all cases, but with different caching", "No reload in all cases, but with different events"],
    ans: 1,
    exp: "window.location.href = url causes a full page reload and adds to history. history.pushState(state, '', url) changes URL and history without reload — used by SPAs. location.replace(url) navigates with full reload but replaces current history entry (back button skips it). history.replaceState() is the SPA equivalent of replace."
  },
  {
    topic: "Testing",
    q: "What is snapshot testing and what are its trade-offs?",
    opts: ["It compares output with a saved copy; it breaks easily", "It measures speed over time; it needs many runs", "It saves the answers of an API; it needs a server", "It compares images of the page; it needs a browser"],
    ans: 0,
    exp: "Snapshot tests capture a component's render output as a serialized string or image. They catch unexpected changes but have downsides: developers often update snapshots without reviewing them, they break on any change (even intentional), and large snapshots are hard to review. Best used for stable, simple components. Prefer RTL behavior tests for interactive components."
  }
]