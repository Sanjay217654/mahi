import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import'./index.css'
import Content from './reducer/Content'
import { createStore } from 'redux'
import Navreducer from './reducer/Navreducer'
var store = createStore(Navreducer);

var customer=()=>createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Content store={store} />
  </StrictMode>
);
customer();
store.subscribe(customer);