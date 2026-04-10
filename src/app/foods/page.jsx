import React from 'react';
import Food from './[foodId]/page';
import FoodDetails from '../components/FoodDetails';

const Foods = async() => {
const res = await fetch('https://phi-lab-server.vercel.app/api/v1/lab/foods')
const promise = await res.json()
const foods = promise.data;
    return (
        <div>
            <h2 className='text-center text-4xl my-3'>All foods ar here...</h2>
            <div className='grid grid-cols-3 w-11/12 gap-3 mx-auto my-4'>
            
            {
                foods.map(food => <FoodDetails key={food.id} food={food}></FoodDetails>)
            }
        </div>
        </div>
    );
};

export default Foods;