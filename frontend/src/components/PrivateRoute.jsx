import React from 'react';
import {Navigate} from 'react-router-dom';
export default function PrivateRouter({children}){
    const token=localStorage.getItem('token')

    return token? children : <Navigate to="/"/>
}