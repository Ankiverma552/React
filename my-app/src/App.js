import logo from './logo.svg';
import './App.css';
import GreetFuncComp from './components/GreetFuncComp';
import WelcomeClassComp from './components/WelcomeClassComp';
import HelloJSX from './components/HelloJSX';
import MessageState from './components/MessageState';
import Counter from './components/Counter';
import ClassClick from './components/ClassClick';
import FunctionClick from './components/FunctionClick';
import EventBind from './components/EventBind';
import ParentComponent from './components/ParentComponent';
import ConditionalRendering from './components/ConditionalRendering';
import List from './components/List';
import Form from './components/Form';
import  LifecycleA  from './components/LifecycleA';
import ParentPureRegComp from './components/ParentPureRegComp';
import RefDemo from './components/RefDemo';
import FocusInput from './components/FocusInput';
import FRParentInput from './components/FRParentInput';
import PortalsDemo from './components/PortalsDemo';
import HeroError from './components/HeroError';
import ErrorBoundary from './components/ErrorBoundary';
import ClickCounter from './components/ClickCounter';
import HoveredCounter from './components/HoveredCounter';
import UserRenderProp from './components/UserRenderProp';
import CounterRenderProp from './components/CounterRenderProp';
import ComponentC from './components/ComponentC';
import { UserProvider } from './components/UserContext';

function App() {
  return (
    <div className="App">
   {/* <GreetFuncComp name ='Ankita' skill='React'><p1>this is para</p1></GreetFuncComp>
   <GreetFuncComp name='Nikita' skill='Js'/>
   <WelcomeClassComp name ='Ankita' skill='React'/>
   <WelcomeClassComp name='Nikita' skill='Js'/>   
   <HelloJSX /> */}
   {/* <MessageState />
   <Counter/>
   <ClassClick />
   <FunctionClick />
   <EventBind /> */}

   {/* <ParentComponent/>
   <ConditionalRendering/>
   <List /> */}
   {/* <Form/>
   <LifecycleA/> */}
   {/* <ParentPureRegComp/> */}

   {/* <RefDemo /> */}
   {/* <FocusInput/> */}
   {/* <FRParentInput/> */}

   {/* <PortalsDemo /> */}
{/* <ErrorBoundary>
   <HeroError heroname='Batman'/>
   </ErrorBoundary>
   <ErrorBoundary>
   <HeroError heroname='Spiderman'/>
   </ErrorBoundary>
   <ErrorBoundary>
   <HeroError heroname='Joker'/>
   </ErrorBoundary> */}

   {/* <ClickCounter name='Ankita'/>
   <HoveredCounter name='Ankita'/> */}
   {/* <UserRenderProp render={(isLoggedIn)=>isLoggedIn?'Ankita':'Guest'}/> */}
   
   {/* <CounterRenderProp render={(count,incrementvalue)=>(<ClickCounter count={count} increamentHandler={incrementvalue}/>)}/> */}
      {/* <CounterRenderProp>
        {(count, incrementvalue) => (
          <ClickCounter count={count} increamentHandler={incrementvalue} />
        )}
      </CounterRenderProp>  */}

   {/* <CounterRenderProp render={(count,incrementvalue)=>(<HoveredCounter count={count} increamentHandler={incrementvalue}/>)}/> */}
   {/* <CounterRenderProp>
   {(count,incrementvalue)=>(
   <HoveredCounter count={count} increamentHandler={incrementvalue}/>
   )}
   </CounterRenderProp>  */}
<UserProvider value='Ankita'> 
   <ComponentC />
   </UserProvider>




    </div>
  );
}

export default App;
