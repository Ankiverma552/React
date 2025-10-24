import logo from './logo.svg';
import './App.css';
import React , {useReducer} from 'react'
import HookCounter from './components/HookCounter';
import HookCounterTwo from './components/HookCounterTwo';
import HookObject from './components/HookObject';
import HookArray from './components/HookArray';
import ClassCounterOne from './components/use-effect/ClassCounterOne';
import HookCounterOne from './components/use-effect/HookCounterOne';
import ClassMouse from './components/use-effect/ClassMouse';
import HookMouse from './components/use-effect/HookMouse';
import MouseContainer from './components/use-effect/MouseContainer';
import IntervalClassCounter from './components/use-effect/IntervalClassCounter';
import IntervalHookCounter from './components/use-effect/IntervalHookCounter';
import DataFetching from './components/use-effect/DataFetching';
// import ComponentC from './components/usecontext/ComponentC';
// import CounterOne from './components/usereducer/CounterOne';
// import CounterTwo from './components/usereducer/CounterTwo';
import CounterThree from './components/usereducer/CounterThree';
import ComponentA from './components/usereducer/ComponentA';
import ComponentB from './components/usereducer/ComponentB';
import ComponentC from './components/usereducer/ComponentC';
import DataFetchingOne from './components/usereducer/DataFetchingOne';
import DataFetchingTwo from './components/usereducer/DataFetchingTwo';
import ParentComponent from './components/callbackhook/ParentComponent';
import MemoCounter from './components/MemoCounter';
import FocusInput from './components/useRefHook/FocusInput';
import ClassTimer from './components/useRefHook/ClassTimer';
import HookTimer from './components/useRefHook/HookTimer';
import DocTitleOne from './components/customhooks/DocTitleOne'
import DocTitleTwo from './components/customhooks/DocTitleTwo'
import CounterOne from './components/customhooks/CounterOne'
import CounterTwo from './components/customhooks/CounterTwo'
import UserForm from './components/customhooks/UserForm'


 export const UserContext=React.createContext()
 export const ChannelContext=React.createContext()

 
const initialState = 0
const reducer = (state, action) => {
	switch (action) {
		case 'increment':
			return state + 1
		case 'decrement':
			return state - 1
		case 'reset':
			return initialState
		default:
			return state
	}
}

export const CountContext = React.createContext()

function App() {
  const [count, dispatch] = useReducer(reducer, initialState)
  return (
    <div className="App">
  {/* <HookCounter/>
  <HookCounterTwo/>
  <HookObject/>
  <HookArray/> */}
  {/* <ClassCounterOne/>
  <HookCounterOne/> */}
  {/* <ClassMouse/>
  <HookMouse/> */}
  {/* <MouseContainer/> */}
  {/* <IntervalClassCounter/>
  <IntervalHookCounter/> */}
  {/* <DataFetching/> */}
  {/* <UserContext.Provider value={'Ankita'}>
    <ChannelContext.Provider value={'codeEvolution'}>
    <ComponentC/>
    </ChannelContext.Provider> 
  </UserContext.Provider> */}
  {/* <CounterOne/>
  <CounterTwo/>
  <CounterThree/> */}


				{/* {count} */}
        {/* <CountContext.Provider
			value={{ countState: count, countDispatch: dispatch }}
		>
				<ComponentA />
				<ComponentB />
				<ComponentC />
				<DataFetchingOne />
				<DataFetchingTwo />
        </CountContext.Provider> */}
        {/* <ParentComponent/>
        <MemoCounter/> */}
        {/* <FocusInput/>
        <ClassTimer/>
        <HookTimer/> */}
        <DocTitleOne/>
        <DocTitleTwo/>
        <CounterOne/>
        <CounterTwo/>
        <UserForm/>
	
    </div>
  );
}

export default App;
