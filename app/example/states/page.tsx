"use client";

import { useState, useEffect } from 'react';
export default function Page() {
    const [email, setEmail] = useState(''); // [variable, function]
    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        console.log(email);
    }
    useEffect(
        ()=>{
            if(email=="admin@gmail.com") alert("Welcome Admin");
        },
        [email]//everytime email change, this effect/function will run
    )
    return (
        <div>
            <form onSubmit={handleSubmit}>
                <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="m-2 border"/>
                <button type="submit" className="m-2 border">Submit</button>
            </form>
        </div>
    );
}