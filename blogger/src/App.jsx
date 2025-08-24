import React from 'react'
import Login from './Components/Login';
import 'bootstrap/dist/css/bootstrap.min.css';
import { Routes, Route } from 'react-router-dom';
import Signup from './Components/Signup';
import Main from './Components/Main';
import Home from './Components/Home';
import CreatePost from './Components/CreatePost';
import MyPosts from './Components/MyPosts';
import EditPost from './Components/EditPost';
import './App.css';

function App() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/sign" element={<Signup />} /> 
      <Route path="/main" element={<Main />} /> 
      <Route path="/create" element={<CreatePost />} />
      <Route path="/myposts" element={<MyPosts />} />
      <Route path="/login" element={<Login />} />
      <Route path="/myposts" element={<MyPosts />} />
      <Route path="/edit/:id" element={<EditPost />} />
    </Routes>
  );
}


export default App
