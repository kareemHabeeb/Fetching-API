import React, {useEffect, useState} from 'react'
import "./Card.css"

const Cards = () => {
    const [clothearr, setClotharr] = useState([]);
    useEffect (() =>{
            const fetchData =async () =>{
                try{
                    const response = await fetch('https://fakestoreapi.com/products');
                    const result = await response.json();
                    setClotharr(result);
                }
                catch (error) {
                    console.log ("Error fetching Data:", error);
                }
            };
            fetchData();
        }, []);
        
  return (
    <main className='cardwhole'>
        {clothearr.map((item)=>(
      <div className='cards' key={item.id}>
        <section className='cardleft'>
            <h4>{item.category}</h4>
            <img src={item.image} alt="Laptop Bag" />
            <h6>{item.title}</h6>
            <p>price: {item.price}</p>
        </section>
        <section className='cardright'>
            <li>{item.description}</li>
            <p>Rate: 3.9</p>
            <p>Available left: 120</p>
        </section>
      </div>
      ))}
    </main>
  );
}

export default Cards